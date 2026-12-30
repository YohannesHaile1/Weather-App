const CACHE_MS = 10 * 60 * 1000;
const MAX_RECENT = 5;
const MIN_WET_CHANCE = 20; // hours below this don't show a rain chance
const MAX_NEWS = 6;
const MAX_SUGGESTIONS = 6;
const FORECAST_DAYS = 7;

const cityInput = document.getElementById('city-input');
const statusBox = document.getElementById('status');

let isFahrenheit = localStorage.getItem('unit') !== 'c';
let currentData = null; // last successful response, so units can switch without a new request
let selectedDay = 0; // which forecast day the hourly section shows
let latestRequest = 0; // lets us ignore a slow response if a newer search has started

document.getElementById('search-form').addEventListener('submit', event => {
  event.preventDefault();
  closeSuggestions();
  const city = cityInput.value.trim();
  if (!city) return showStatus('Please enter a city name.', true);
  fetchWeather(city);
});

document.getElementById('unit-toggle').addEventListener('click', () => {
  isFahrenheit = !isFahrenheit;
  localStorage.setItem('unit', isFahrenheit ? 'f' : 'c');
  updateToggleLabels();
  if (currentData) renderWeather(currentData);
});

document.getElementById('clear-history').addEventListener('click', () => {
  localStorage.removeItem('recentCities');
  pruneSavedPlaces();
  renderPlaces();
});

document.getElementById('pin-city').addEventListener('click', () => {
  const city = fullName(currentData.location);
  const pinned = getPinnedCities();
  const updated = pinned.includes(city) ? pinned.filter(c => c !== city) : [...pinned, city];
  localStorage.setItem('pinnedCities', JSON.stringify(updated));
  savePlace(currentData.location);
  renderPlaces();
  renderPinButton();
});

window.addEventListener('resize', () => {
  if (currentData) drawChart(visibleHours());
});

document.getElementById('geolocate').addEventListener('click', () => {
  if (!navigator.geolocation) return showStatus('Geolocation is not supported by this browser.', true);
  const request = ++latestRequest;
  showStatus('Finding your location…');
  navigator.geolocation.getCurrentPosition(pos => {
    if (request !== latestRequest) return;
    fetchWeather(`${pos.coords.latitude},${pos.coords.longitude}`);
  }, () => {
    if (request === latestRequest) showStatus('Could not get your location.', true);
  });
});

document.getElementById('toggle-motion').addEventListener('click', () => {
  skyArt.setPaused(!skyArt.isPaused());
  updateToggleLabels();
});

// Each toggle says what pressing it will do
function updateToggleLabels() {
  document.getElementById('unit-toggle').textContent = isFahrenheit ? 'Show °C' : 'Show °F';
  document.getElementById('toggle-motion').textContent = skyArt.isPaused() ? 'Play Animations' : 'Pause Animations';
}

function showStatus(message, isError = false) {
  statusBox.textContent = message;
  statusBox.classList.toggle('error', isError);
  statusBox.classList.toggle('hidden', !message);
}

// API times look like "2026-12-30 14:00", already in the city's local time.
function formatHour(timeStr) {
  const hour = Number(timeStr.split(' ')[1].split(':')[0]);
  return `${hour % 12 || 12} ${hour >= 12 ? 'PM' : 'AM'}`;
}

function formatDay(dateStr, index) {
  if (index === 0) return 'Today';
  // Adding a time makes this parse as local time; a bare date would be UTC and could shift a day.
  return new Date(`${dateStr}T00:00`).toLocaleDateString('en-US', { weekday: 'short' });
}

// e.g. "Paris, Texas, United States of America"
function fullName(location) {
  return [location.name, location.region, location.country]
    .filter((part, i, parts) => part && parts.indexOf(part) === i)
    .join(', ');
}

function readCache() {
  try {
    const entries = Object.entries(JSON.parse(sessionStorage.getItem('weatherCache')) || {});
    return Object.fromEntries(entries.filter(([, entry]) => Date.now() - entry.savedAt < CACHE_MS));
  } catch {
    return {};
  }
}

function saveToCache(query, data) {
  try {
    const cache = readCache();
    const entry = { savedAt: Date.now(), data };
    cache[query.toLowerCase()] = entry;
    cache[coordsOf(data.location)] = entry; // used by recent searches and reloads
    sessionStorage.setItem('weatherCache', JSON.stringify(cache));
  } catch {
    // Storage full or unavailable: the app still works, just without caching.
  }
}

async function requestWeather(query) {
  const cached = readCache()[query.toLowerCase()];
  if (cached) return cached.data;

  if (typeof apiKey === 'undefined') throw new Error('No API key found. Check config.js.');

  let res;
  try {
    res = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${encodeURIComponent(query)}&days=3&alerts=yes`);
  } catch {
    throw new Error('Could not reach the weather service. Check your connection.');
  }

  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(errorMessage(res.status, body?.error?.code));
  }

  const data = await res.json();
  saveToCache(query, data);
  return data;
}

// Codes are listed at https://www.weatherapi.com/docs/
function errorMessage(status, code) {
  if (code === 1006) return 'City not found. Check the spelling and try again.';
  if (code === 2007) return 'The monthly API limit has been reached.';
  if (status === 401 || status === 403) return 'The API key was rejected. Check config.js.';
  return 'The weather service had a problem. Please try again later.';
}

// Pass a place when the exact city is known; otherwise the weather service interprets the text.
async function fetchWeather(query, place = getSavedPlaces()[query]) {
  const request = ++latestRequest;
  showStatus('Loading…');
  try {
    const lookup = place ? coordsOf(place) : query;
    const response = await requestWeather(lookup);
    if (request !== latestRequest) return;
    let data = response;
    // Coordinates can come back named after a neighborhood, so keep the name that was chosen.
    if (place) data = { ...data, location: { ...data.location, ...place } };
    currentData = data;
    selectedDay = 0;
    renderWeather(data);
    document.getElementById('hours-scroll').scrollLeft = 0;
    updateRecentCities(data.location);
    cityInput.value = '';
    showStatus('');
    // The rest of the week arrives a moment later, so it never holds up the weather above.
    if (await addExtraDays(response, lookup) && request === latestRequest) renderDays();
  } catch (err) {
    if (request === latestRequest) showStatus(err.message, true);
  }
}

// WeatherAPI's free plan stops at 3 days, so the rest of the week comes from Open-Meteo,
// which is free and needs no key. Returns whether days were added.
async function addExtraDays(data, lookup) {
  const days = data.forecast.forecastday; // shared with currentData
  if (days.length >= FORECAST_DAYS) return false;
  try {
    const params = new URLSearchParams({
      latitude: data.location.lat.toFixed(2),
      longitude: data.location.lon.toFixed(2),
      daily: 'weather_code,temperature_2m_max,temperature_2m_min',
      hourly: 'temperature_2m,precipitation_probability,weather_code,is_day',
      forecast_days: FORECAST_DAYS + 1, // one spare, in case the two services disagree on today's date
      timezone: 'auto',
    });
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
    if (!res.ok) return false;
    const lastDate = days.at(-1).date;
    const extra = convertDays(await res.json()).filter(day => day.date > lastDate);
    if (days.length >= FORECAST_DAYS) return false; // the same search finished twice
    days.push(...extra.slice(0, FORECAST_DAYS - days.length));
    saveToCache(lookup, data);
    return true;
  } catch {
    return false; // the first 3 days still show
  }
}

// Reshapes Open-Meteo's answer to match WeatherAPI's days
function convertDays({ daily, hourly, utc_offset_seconds: offset }) {
  const toF = celsius => celsius * 9 / 5 + 32;
  const hours = hourly.time.map((time, i) => {
    const code = hourly.weather_code[i];
    const chance = hourly.precipitation_probability[i] ?? 0;
    const isSnow = (code >= 71 && code <= 77) || code === 85 || code === 86;
    return {
      time: time.replace('T', ' '),
      time_epoch: Date.parse(`${time}Z`) / 1000 - offset,
      temp_c: hourly.temperature_2m[i],
      temp_f: toF(hourly.temperature_2m[i]),
      condition: describeCode(code, hourly.is_day[i]),
      chance_of_rain: isSnow ? 0 : chance,
      chance_of_snow: isSnow ? chance : 0,
    };
  });
  return daily.time.map((date, i) => ({
    date,
    day: {
      maxtemp_c: daily.temperature_2m_max[i],
      maxtemp_f: toF(daily.temperature_2m_max[i]),
      mintemp_c: daily.temperature_2m_min[i],
      mintemp_f: toF(daily.temperature_2m_min[i]),
      condition: describeCode(daily.weather_code[i], true),
    },
    hour: hours.filter(hour => hour.time.startsWith(date)),
  }));
}

// Open-Meteo's weather codes, with the matching WeatherAPI icon number
const WEATHER_CODES = {
  0: ['Sunny', 113], 1: ['Mostly sunny', 116], 2: ['Partly cloudy', 116], 3: ['Overcast', 122],
  45: ['Fog', 248], 48: ['Freezing fog', 260],
  51: ['Light drizzle', 266], 53: ['Drizzle', 266], 55: ['Heavy drizzle', 296],
  56: ['Freezing drizzle', 281], 57: ['Freezing drizzle', 284],
  61: ['Light rain', 296], 63: ['Rain', 302], 65: ['Heavy rain', 308],
  66: ['Freezing rain', 311], 67: ['Freezing rain', 314],
  71: ['Light snow', 326], 73: ['Snow', 332], 75: ['Heavy snow', 338], 77: ['Snow grains', 326],
  80: ['Light showers', 353], 81: ['Showers', 356], 82: ['Heavy showers', 359],
  85: ['Snow showers', 368], 86: ['Heavy snow showers', 371],
  95: ['Thunderstorm', 389], 96: ['Thunderstorm, hail', 389], 99: ['Thunderstorm, hail', 389],
};

function describeCode(code, isDay) {
  const [text, icon] = WEATHER_CODES[code] ?? ['Cloudy', 119];
  return {
    text: isDay ? text : text.replace(/^Sunny$/, 'Clear').replace(/^Mostly sunny$/, 'Mostly clear'),
    icon: `//cdn.weatherapi.com/weather/64x64/${isDay ? 'day' : 'night'}/${icon}.png`,
  };
}

function renderWeather({ location, current, forecast, alerts }) {
  const unit = isFahrenheit ? 'f' : 'c';
  const speed = isFahrenheit ? 'mph' : 'kph';
  const depth = isFahrenheit ? 'in' : 'mm';

  document.getElementById('empty').classList.add('hidden');
  document.getElementById('city-name').textContent = location.name;
  document.getElementById('city-region').textContent = fullName(location).slice(location.name.length + 2);
  document.getElementById('temperature').textContent = `${Math.round(current[`temp_${unit}`])}°${unit.toUpperCase()}`;
  document.getElementById('feels-like').textContent = `feels like ${Math.round(current[`feelslike_${unit}`])}°${unit.toUpperCase()}`;
  document.getElementById('description').textContent = current.condition.text;
  document.getElementById('weather-icon').src = `https:${current.condition.icon.replace('64x64', '128x128')}`;
  document.getElementById('wind').textContent = `${Math.round(current[`wind_${speed}`])} ${speed}`;
  document.getElementById('precip').textContent = `${current[`precip_${depth}`]} ${depth}`;
  document.getElementById('precip-note').textContent = current[`precip_${depth}`] > 0 ? 'Falling now' : 'Dry now';
  document.getElementById('rain-chance').textContent = `${Math.max(...upcomingHours(forecast, 24).map(hour => hour.chance_of_rain))}%`;
  document.getElementById('wind-note').textContent = `From ${current.wind_dir}, gusts ${Math.round(current[`gust_${speed}`])}`;
  document.getElementById('humidity').textContent = `${current.humidity}%`;
  document.getElementById('humidity-note').textContent = current.humidity < 30 ? 'Dry' : current.humidity <= 60 ? 'Comfortable' : 'Humid';
  document.getElementById('visibility').textContent = isFahrenheit ? `${current.vis_miles} mi` : `${current.vis_km} km`;
  document.getElementById('cloud-note').textContent = `${current.cloud}% cloud cover`;
  document.getElementById('uv').textContent = Math.round(current.uv);
  document.getElementById('uv-note').textContent = uvLevel(Math.round(current.uv));
  document.getElementById('sunrise').textContent = forecast.forecastday[0].astro.sunrise.replace(/^0/, '');
  document.getElementById('sunset').textContent = forecast.forecastday[0].astro.sunset.replace(/^0/, '');

  renderDaylight(forecast.forecastday[0].astro, location.tz_id);

  // Alerts
  const alertItems = alerts?.alert ?? [];
  document.getElementById('alerts').classList.toggle('hidden', alertItems.length === 0);
  document.getElementById('alert-list').replaceChildren(...alertItems.map(a => {
    const li = document.createElement('li');
    li.textContent = a.headline;
    return li;
  }));

  document.getElementById('tip').textContent = buildTip(forecast);
  document.body.dataset.sky = skyFor(current);
  ['current', 'map', 'weather-info'].forEach(id => document.getElementById(id).classList.remove('hidden'));
  renderMap();
  renderPinButton();
  renderDays();
  renderHours();
  skyArt.show(current, fullName(location));
  snowTrim.update();
}

// A still map centered on the city, built from OpenStreetMap's free image tiles
const MAP_ZOOM = 11;
const TILE_SIZE = 256;
let drawnMap = ''; // what the map currently shows, to avoid redrawing it needlessly

function renderMap() {
  const container = document.getElementById('map-tiles');
  const { clientWidth: width, clientHeight: height } = container;
  if (!currentData || !width) return;
  const { name, lat, lon } = currentData.location;
  const view = [name, lat, lon, width, height].join();
  if (view === drawnMap) return;
  drawnMap = view;

  // Web Mercator: position of the city in tiles, counted from the map's top-left corner
  const count = 2 ** MAP_ZOOM;
  const radians = lat * Math.PI / 180;
  const centerX = (lon + 180) / 360 * count;
  const centerY = (1 - Math.asinh(Math.tan(radians)) / Math.PI) / 2 * count;
  const reachX = width / 2 / TILE_SIZE;
  const reachY = height / 2 / TILE_SIZE;

  const tiles = [];
  for (let x = Math.floor(centerX - reachX); x < centerX + reachX; x++) {
    for (let y = Math.max(0, Math.floor(centerY - reachY)); y < Math.min(count, centerY + reachY); y++) {
      const img = document.createElement('img');
      img.alt = '';
      img.src = `https://tile.openstreetmap.org/${MAP_ZOOM}/${(x + count) % count}/${y}.png`;
      img.style.left = `${Math.round(width / 2 + (x - centerX) * TILE_SIZE)}px`;
      img.style.top = `${Math.round(height / 2 + (y - centerY) * TILE_SIZE)}px`;
      img.addEventListener('error', () => {
        img.remove();
        if (view === drawnMap && !container.querySelector('img')) {
          const message = document.createElement('p');
          message.textContent = 'The map could not be loaded.';
          container.replaceChildren(message);
          drawnMap = ''; // try again next time
        }
      });
      tiles.push(img);
    }
  }
  const marker = document.createElement('div');
  marker.className = 'map-marker';
  container.setAttribute('aria-label', `Map of ${name} and the surrounding area`);
  container.replaceChildren(...tiles, marker);
}

new ResizeObserver(renderMap).observe(document.getElementById('map-tiles'));

function uvLevel(uv) {
  if (uv >= 11) return 'Extreme';
  if (uv >= 8) return 'Very high';
  if (uv >= 6) return 'High';
  if (uv >= 3) return 'Moderate';
  return 'Low';
}

// "08:06 AM" -> minutes since midnight, or NaN when the sun doesn't rise or set that day
function toMinutes(time) {
  const [, hour, minute, half] = time.match(/^(\d+):(\d+) (AM|PM)$/) ?? [];
  return (hour % 12) * 60 + Number(minute) + (half === 'PM' ? 720 : 0);
}

function renderDaylight({ sunrise, sunset }, timeZone) {
  const rise = toMinutes(sunrise);
  const length = toMinutes(sunset) - rise;
  const hasBoth = length > 0; // false near the poles
  document.getElementById('daylight-bar').classList.toggle('hidden', !hasBoth);
  document.getElementById('daylight-length').textContent = hasBoth
    ? `${Math.floor(length / 60)} hours ${length % 60} minutes of daylight`
    : '';
  if (!hasBoth) return;

  const cityTime = new Date().toLocaleTimeString('en-GB', { timeZone, hour: '2-digit', minute: '2-digit' });
  const [hour, minute] = cityTime.split(':').map(Number);
  const progress = (hour * 60 + minute - rise) / length;
  const sun = document.getElementById('daylight-sun');
  sun.classList.toggle('hidden', progress < 0 || progress > 1);
  sun.style.left = `${progress * 100}%`;
}

function renderDays() {
  const unit = isFahrenheit ? 'f' : 'c';
  document.getElementById('forecast').replaceChildren(...currentData.forecast.forecastday.map((day, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'day';
    button.setAttribute('aria-pressed', i === selectedDay);
    button.innerHTML = `
      <strong>${formatDay(day.date, i)}</strong>
      <img src="https:${day.day.condition.icon}" alt="" />
      <span class="day-condition">${day.day.condition.text}</span>
      <span class="day-range">${Math.round(day.day[`maxtemp_${unit}`])}° / ${Math.round(day.day[`mintemp_${unit}`])}°</span>
    `;
    button.addEventListener('click', () => {
      selectedDay = i;
      document.querySelectorAll('.day').forEach((el, n) => el.setAttribute('aria-pressed', n === i));
      renderHours();
      document.getElementById('hours-scroll').scrollLeft = 0;
    });
    return button;
  }));
  snowTrim.update();
}

// The current hour plus the following ones, continuing into tomorrow
function upcomingHours(forecast, count) {
  const oneHourAgo = Date.now() / 1000 - 3600;
  return forecast.forecastday
    .flatMap(day => day.hour)
    .filter(hour => hour.time_epoch > oneHourAgo)
    .slice(0, count);
}

// "Today" shows the next 24 hours; the other days show midnight to midnight.
function visibleHours() {
  const { forecast } = currentData;
  return selectedDay === 0 ? upcomingHours(forecast, 24) : forecast.forecastday[selectedDay].hour;
}

function renderHours() {
  const unit = isFahrenheit ? 'f' : 'c';
  const day = currentData.forecast.forecastday[selectedDay];
  const hours = visibleHours();

  const range = selectedDay === 0
    ? 'Next 24 hours'
    : `${new Date(`${day.date}T00:00`).toLocaleDateString('en-US', { weekday: 'long' })}, hour by hour`;
  document.getElementById('hourly-title').textContent = `${range}. Rain or snow is marked where the chance is ${MIN_WET_CHANCE}% or more.`;

  document.getElementById('hourly').replaceChildren(...hours.map((hour, i) => {
    const isNow = selectedDay === 0 && i === 0;
    const isMoon = hour.condition.icon.endsWith('/night/113.png');
    const icon = isMoon ? hour.condition.icon.replace('64x64', '128x128') : hour.condition.icon;
    const block = document.createElement('div');
    block.className = 'hour-block';
    block.classList.toggle('now', isNow);
    block.innerHTML = `
      <p>${isNow ? 'Now' : formatHour(hour.time)}</p>
      <img src="https:${icon}" alt="${hour.condition.text}" ${isMoon ? 'class="moon"' : ''} />
      <p class="hour-temp">${Math.round(hour[`temp_${unit}`])}°</p>
      <p class="hour-rain">${wetChance(hour) >= MIN_WET_CHANCE ? `💧${wetChance(hour)}%` : ''}</p>
    `;
    return block;
  }));

  drawChart(hours);
}

function wetChance(hour) {
  return Math.max(hour.chance_of_rain, hour.chance_of_snow);
}

// A curve through evenly spaced points that never rises or dips past the real values
function smoothPath(points) {
  const step = points[1][0] - points[0][0];
  const slopes = points.slice(1).map((point, i) => (point[1] - points[i][1]) / step);
  const tangent = i => {
    const before = slopes[i - 1], after = slopes[i];
    if (before === undefined || after === undefined || before * after <= 0) return 0;
    return 2 * before * after / (before + after);
  };
  return points.map(([px, py], i) => {
    if (i === 0) return `${px},${py}`;
    const [prevX, prevY] = points[i - 1];
    return `C${prevX + step / 3},${prevY + tangent(i - 1) * step / 3} ${px - step / 3},${py - tangent(i) * step / 3} ${px},${py}`;
  }).join(' ');
}

// The temperature line is the horizon: sky above, ground filled in below.
function drawChart(hours) {
  const chart = document.getElementById('chart');
  const width = chart.clientWidth;
  const height = chart.clientHeight;
  const top = 48, bottom = 44; // room for the high and low labels
  const unit = isFahrenheit ? 'f' : 'c';
  const temps = hours.map(hour => hour[`temp_${unit}`]);
  const high = Math.max(...temps);
  const low = Math.min(...temps);
  const highIndex = temps.indexOf(high);
  const lowIndex = temps.indexOf(low);
  const x = i => (i + 0.5) * width / hours.length; // the middle of each hour's column below
  const y = temp => top + (high - temp) / (high - low || 1) * (height - top - bottom);

  const line = `M0,${y(temps[0])} L${smoothPath(temps.map((temp, i) => [x(i), y(temp)]))} L${width},${y(temps.at(-1))}`;

  chart.innerHTML = `
    <svg width="${width}" height="${height}" role="img"
      aria-label="Temperature by hour: high ${Math.round(high)}°, low ${Math.round(low)}°">
      <path class="chart-ground" d="${line} V${height} H0 Z" />
      <path class="chart-snow" />
      <path class="chart-line" d="${line}" />
      ${selectedDay === 0 ? `<circle class="chart-sun" cx="${x(0)}" cy="${y(temps[0])}" r="11" />` : ''}
      <text x="${x(highIndex)}" y="${y(high) - 18}" text-anchor="middle">${Math.round(high)}°</text>
      ${high === low ? '' : `<text class="chart-low" x="${x(lowIndex)}" y="${y(low) + 30}" text-anchor="middle">${Math.round(low)}°</text>`}
      <g class="chart-hover hidden">
        <line y1="0" y2="${height}" />
        <circle r="6" />
      </g>
    </svg>
    <div class="chart-tip hidden"></div>
  `;

  skyArt.lineChanged();

  const hover = chart.querySelector('.chart-hover');
  const tip = chart.querySelector('.chart-tip');
  const svg = chart.querySelector('svg');
  const showHour = event => {
    const position = event.clientX - svg.getBoundingClientRect().left;
    const nearest = Math.floor(position / width * hours.length);
    const i = Math.min(hours.length - 1, Math.max(0, nearest));
    hover.classList.remove('hidden');
    tip.classList.remove('hidden');
    hover.querySelector('line').setAttribute('x1', x(i));
    hover.querySelector('line').setAttribute('x2', x(i));
    hover.querySelector('circle').setAttribute('cx', x(i));
    hover.querySelector('circle').setAttribute('cy', y(temps[i]));
    tip.textContent = `${Math.round(temps[i])}°, ${wetChance(hours[i])}% rain/snow`;
    tip.style.left = `${Math.min(Math.max(0, x(i) - tip.offsetWidth / 2), width - tip.offsetWidth)}px`;
  };
  svg.addEventListener('pointermove', showHour);
  svg.addEventListener('pointerdown', showHour);
  svg.addEventListener('pointerleave', () => {
    hover.classList.add('hidden');
    tip.classList.add('hidden');
  });
}

// One or two plain sentences about the next 12 hours
function buildTip(forecast) {
  const hours = upcomingHours(forecast, 12);
  const unit = isFahrenheit ? 'f' : 'c';
  const when = hour => (hour === hours[0] ? 'this hour' : `around ${formatHour(hour.time)}`);
  const feels = hour => `${Math.round(hour[`feelslike_${unit}`])}°`;
  const tips = [];

  const snow = hours.find(hour => hour.chance_of_snow >= 50);
  const rain = hours.find(hour => hour.chance_of_rain >= 50);
  if (snow) tips.push(`Snow is likely ${when(snow)}, so allow extra travel time.`);
  if (rain) tips.push(`Rain is likely ${when(rain)}, so take an umbrella.`);

  const coldest = hours.reduce((a, b) => (b.feelslike_f < a.feelslike_f ? b : a));
  const hottest = hours.reduce((a, b) => (b.feelslike_f > a.feelslike_f ? b : a));
  if (coldest.feelslike_f <= 32) tips.push(`Dress warmly: it will feel like ${feels(coldest)} ${when(coldest)}.`);
  if (hottest.feelslike_f >= 90) tips.push(`Drink plenty of water: it will feel like ${feels(hottest)} ${when(hottest)}.`);

  const sunny = hours.find(hour => hour.uv >= 6);
  if (sunny) tips.push(`UV is high ${when(sunny)}, so wear sunscreen.`);
  if (hours.some(hour => hour.wind_mph >= 25)) tips.push('Expect strong winds.');

  return tips.slice(0, 2).join(' ') || 'Nothing to prepare for in the next 12 hours.';
}

// Picks the page background. Codes: https://www.weatherapi.com/docs/weather_conditions.json
function skyFor({ condition: { code }, is_day: isDay }) {
  if ([1087, 1273, 1276, 1279, 1282].includes(code)) return 'storm';
  if ([1066, 1069, 1114, 1117].includes(code) || (code >= 1204 && code <= 1237) || (code >= 1249 && code <= 1264)) return 'snow';
  const isDry = [1000, 1003, 1006, 1009, 1030, 1135, 1147].includes(code);
  if (!isDry) return 'rain';
  if (!isDay) return 'night';
  return code === 1000 || code === 1003 ? 'clear' : 'cloudy';
}

// Coordinates for recent and pinned cities, by full name. The weather service often picks
// the wrong place when given only a name.
function getSavedPlaces() {
  return JSON.parse(localStorage.getItem('savedPlaces')) || {};
}

function savePlace({ name, region, country, lat, lon }) {
  const places = getSavedPlaces();
  places[fullName({ name, region, country })] = { name, region, country, lat, lon };
  localStorage.setItem('savedPlaces', JSON.stringify(places));
  pruneSavedPlaces();
}

function pruneSavedPlaces() {
  const inUse = [...getRecentCities(), ...getPinnedCities()];
  const kept = Object.entries(getSavedPlaces()).filter(([city]) => inUse.includes(city));
  localStorage.setItem('savedPlaces', JSON.stringify(Object.fromEntries(kept)));
}

function coordsOf({ lat, lon }) {
  return `${lat},${lon}`;
}

// Recent searches are stored as full names, so Paris, Texas doesn't reopen as Paris, France.
function getRecentCities() {
  return JSON.parse(localStorage.getItem('recentCities')) || [];
}

function updateRecentCities(location) {
  const city = fullName(location);
  const others = getRecentCities().filter(c => c.toLowerCase() !== city.toLowerCase());
  localStorage.setItem('recentCities', JSON.stringify([city, ...others].slice(0, MAX_RECENT)));
  savePlace(location);
  renderPlaces();
}

function getPinnedCities() {
  return JSON.parse(localStorage.getItem('pinnedCities')) || [];
}

function renderPlaces() {
  const pinned = getPinnedCities();
  renderCityList('pinned', pinned);
  renderCityList('recent', getRecentCities().filter(city => !pinned.includes(city)));
}

function renderPinButton() {
  const isPinned = getPinnedCities().includes(fullName(currentData.location));
  document.getElementById('pin-city').textContent = isPinned ? '★ Unpin' : '☆ Pin';
}

function renderCityList(group, cities) {
  document.getElementById(group).classList.toggle('hidden', cities.length === 0);
  document.getElementById(`${group}-cities`).replaceChildren(...cities.map(city => {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = city.split(', ').slice(0, 2).join(', ');
    button.title = city;
    button.addEventListener('click', () => fetchWeather(city));
    li.append(button);
    return li;
  }));
}

// City suggestions, from the list in cities.js (no API calls)
const suggestionList = document.getElementById('suggestions');
let cityIndex = null; // promise for the searchable list, loaded the first time it's needed
let suggested = [];
let activeSuggestion = -1;

// "São Paulo" and "sao paulo" should match
function simplify(text) {
  return text.normalize('NFD').toLowerCase()
    .replace(/[\u0300-\u036f'’‘ʻʼ`.]/g, '')
    .replace(/ı/g, 'i').replace(/ø/g, 'o').replace(/ł/g, 'l').replace(/đ/g, 'd').replace(/ß/g, 'ss').replace(/æ/g, 'ae')
    .replace(/[\s,()/-]+/g, ' ');
}

function loadCities() {
  cityIndex ??= new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'cities.js';
    script.onload = () => {
      const regions = cityRegions.map(([region, country]) => ({
        region, country, search: simplify(`${region} ${country}`), countrySearch: simplify(country),
      }));
      resolve(cityLines.split('\n').map(line => {
        const [name, regionIndex, coords] = line.split('|');
        return { name, search: simplify(name), place: regions[regionIndex], coords };
      }));
    };
    script.onerror = reject;
    document.head.append(script);
  });
  return cityIndex;
}

// Cities are listed largest first, so the first matches are the likeliest ones.
function findCities(cities, text) {
  const query = simplify(text).trimStart();
  const starts = [];
  const contains = []; // a later word matches, like "york" in "New York City"
  for (const city of cities) {
    if (city.search.startsWith(query)
      || (query.startsWith(city.search) && (`${city.search} ${city.place.search}`.startsWith(query)
        || `${city.search} ${city.place.countrySearch}`.startsWith(query)))) {
      starts.push(city);
      if (starts.length === MAX_SUGGESTIONS) break;
    } else if (contains.length < MAX_SUGGESTIONS && city.search.includes(` ${query}`)) {
      contains.push(city);
    }
  }
  return [...starts, ...contains].slice(0, MAX_SUGGESTIONS);
}

async function updateSuggestions() {
  const text = cityInput.value;
  if (text.trim().length < 2) return closeSuggestions();
  let cities;
  try {
    cities = await loadCities();
  } catch {
    return; // searching by typing a full name still works
  }
  if (text !== cityInput.value || document.activeElement !== cityInput) return;

  suggested = findCities(cities, text);
  if (!suggested.length) return closeSuggestions();
  suggestionList.replaceChildren(...suggested.map((city, i) => {
    const li = document.createElement('li');
    li.id = `suggestion-${i}`;
    li.setAttribute('role', 'option');
    const where = document.createElement('span');
    where.textContent = fullName({ ...city.place, name: city.name }).slice(city.name.length);
    li.append(city.name, where);
    li.addEventListener('click', () => chooseCity(city));
    return li;
  }));
  suggestionList.classList.remove('hidden');
  cityInput.setAttribute('aria-expanded', 'true');
  highlightSuggestion(-1);
}

function highlightSuggestion(index) {
  activeSuggestion = index;
  [...suggestionList.children].forEach((li, i) => li.setAttribute('aria-selected', i === index));
  if (index >= 0) cityInput.setAttribute('aria-activedescendant', `suggestion-${index}`);
  else cityInput.removeAttribute('aria-activedescendant');
}

function closeSuggestions() {
  suggested = [];
  suggestionList.classList.add('hidden');
  suggestionList.replaceChildren();
  cityInput.setAttribute('aria-expanded', 'false');
  highlightSuggestion(-1);
}

function chooseCity({ name, place: { region, country }, coords }) {
  const [lat, lon] = coords.split(',').map(Number);
  const place = { name, region, country, lat, lon };
  cityInput.value = fullName(place);
  closeSuggestions();
  fetchWeather(fullName(place), place);
}

cityInput.addEventListener('focus', () => loadCities().catch(() => {}));
cityInput.addEventListener('input', updateSuggestions);
cityInput.addEventListener('blur', closeSuggestions);
suggestionList.addEventListener('pointerdown', event => event.preventDefault()); // keep focus so the click lands
suggestionList.addEventListener('mousedown', event => event.preventDefault());
cityInput.addEventListener('keydown', event => {
  if (!suggested.length || event.isComposing) return;
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    const slots = suggested.length + 1; // the extra slot is "nothing highlighted"
    const step = event.key === 'ArrowDown' ? 1 : -1;
    highlightSuggestion((activeSuggestion + 1 + step + slots) % slots - 1);
  } else if (event.key === 'Enter' && activeSuggestion >= 0) {
    event.preventDefault();
    chooseCity(suggested[activeSuggestion]);
  } else if (event.key === 'Escape') {
    closeSuggestions();
  }
});

// News: free public RSS feeds, no key needed
const newsStories = {}; // topic -> stories already loaded
let newsTopic = localStorage.getItem('newsTopic') === 'Climate' ? 'Climate' : 'World';

async function loadStories(topic) {
  const res = await fetch(`https://rss.nytimes.com/services/xml/rss/nyt/${topic}.xml`);
  if (!res.ok) throw new Error('News feed unavailable');
  const xml = new DOMParser().parseFromString(await res.text(), 'text/xml');
  const stories = [...xml.querySelectorAll('item')].map(item => ({
    title: item.querySelector('title')?.textContent,
    link: item.querySelector('link')?.textContent ?? '',
    summary: item.querySelector('description')?.textContent ?? '',
    date: new Date(item.querySelector('pubDate')?.textContent),
    image: item.getElementsByTagNameNS('http://search.yahoo.com/mrss/', 'content')[0]?.getAttribute('url') ?? '',
  })).filter(story => story.title && story.link.startsWith('https://'));
  if (!stories.length) throw new Error('News feed was empty');
  return stories.slice(0, MAX_NEWS);
}

async function showNews(topic) {
  newsTopic = topic;
  document.querySelectorAll('[data-topic]').forEach(button => {
    button.setAttribute('aria-pressed', button.dataset.topic === topic);
  });
  const status = document.getElementById('news-status');
  const list = document.getElementById('news-list');
  if (!newsStories[topic]) {
    status.textContent = 'Loading headlines…';
    list.replaceChildren();
  }
  try {
    newsStories[topic] ??= await loadStories(topic);
    if (topic !== newsTopic) return;
    status.textContent = '';
    list.replaceChildren(...newsStories[topic].map(storyElement));
  } catch {
    if (topic === newsTopic) status.textContent = `Headlines could not be loaded. Select ${topic} to try again.`;
  }
}

function storyElement({ title, link, summary, date, image }) {
  const li = document.createElement('li');
  const a = document.createElement('a');
  a.href = link;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  if (image.startsWith('https://')) {
    const img = document.createElement('img');
    img.src = image;
    img.alt = '';
    img.loading = 'lazy';
    a.append(img);
  }
  const text = document.createElement('div');
  const heading = document.createElement('h3');
  heading.textContent = title;
  const description = document.createElement('p');
  description.className = 'summary';
  description.textContent = summary;
  const when = document.createElement('p');
  when.textContent = timeAgo(date);
  text.append(heading, description, when);
  a.append(text);
  li.append(a);
  return li;
}

function timeAgo(date) {
  if (Number.isNaN(date.getTime())) return '';
  const hours = Math.floor((Date.now() - date) / 3600000);
  if (hours < 1) return 'Less than an hour ago';
  if (hours < 24) return hours === 1 ? '1 hour ago' : `${hours} hours ago`;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

document.querySelectorAll('[data-topic]').forEach(button => {
  button.addEventListener('click', () => {
    localStorage.setItem('newsTopic', button.dataset.topic);
    showNews(button.dataset.topic);
  });
});

// Initial load
showNews(newsTopic);
updateToggleLabels();
renderPlaces();
const [lastCity] = [...getRecentCities(), ...getPinnedCities()];
if (lastCity) fetchWeather(lastCity);
