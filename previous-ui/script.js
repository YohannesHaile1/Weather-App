const CACHE_MS = 10 * 60 * 1000;
const MAX_RECENT = 5;

const cityInput = document.getElementById('city-input');
const statusBox = document.getElementById('status');

let isFahrenheit = localStorage.getItem('unit') !== 'c';
let currentData = null; // last successful response, so units can switch without a new request
let selectedDay = 0; // which forecast day the hourly section shows
let latestRequest = 0; // lets us ignore a slow response if a newer search has started

document.getElementById('search-form').addEventListener('submit', event => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return showStatus('Please enter a city name.', true);
  fetchWeather(city);
});

document.getElementById('unit-toggle').addEventListener('click', () => {
  isFahrenheit = !isFahrenheit;
  localStorage.setItem('unit', isFahrenheit ? 'f' : 'c');
  if (currentData) renderWeather(currentData);
});

document.getElementById('clear-history').addEventListener('click', () => {
  localStorage.removeItem('recentCities');
  renderRecentCities();
});

document.getElementById('pin-city').addEventListener('click', () => {
  const city = fullName(currentData.location);
  const pinned = getPinnedCities();
  const updated = pinned.includes(city) ? pinned.filter(c => c !== city) : [...pinned, city];
  localStorage.setItem('pinnedCities', JSON.stringify(updated));
  renderPinnedCities();
  renderPinButton();
});

window.addEventListener('resize', () => {
  if (currentData) renderHours();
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

document.getElementById('toggle-theme').addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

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
    cache[fullName(data.location).toLowerCase()] = entry; // used by recent searches and reloads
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

async function fetchWeather(query) {
  const request = ++latestRequest;
  showStatus('Loading…');
  try {
    const data = await requestWeather(query);
    if (request !== latestRequest) return;
    currentData = data;
    selectedDay = 0;
    renderWeather(data);
    document.getElementById('hourly').scrollLeft = 0;
    updateRecentCities(data.location);
    cityInput.value = fullName(data.location);
    showStatus('');
  } catch (err) {
    if (request === latestRequest) showStatus(err.message, true);
  }
}

function renderWeather({ location, current, forecast, alerts }) {
  const unit = isFahrenheit ? 'f' : 'c';
  const speed = isFahrenheit ? 'mph' : 'kph';
  const depth = isFahrenheit ? 'in' : 'mm';

  document.getElementById('city-name').textContent = fullName(location);
  document.getElementById('temperature').textContent = `Temperature: ${Math.round(current[`temp_${unit}`])}°${unit.toUpperCase()}`;
  document.getElementById('feels-like').textContent = `Feels like ${Math.round(current[`feelslike_${unit}`])}°${unit.toUpperCase()}`;
  document.getElementById('description').textContent = `Condition: ${current.condition.text}`;
  document.getElementById('weather-icon').src = `https:${current.condition.icon}`;
  document.getElementById('wind').textContent = `${current[`wind_${speed}`]} ${speed}`;
  document.getElementById('precip').textContent = `${current[`precip_${depth}`]} ${depth}`;
  document.getElementById('rain-chance').textContent = `${forecast.forecastday[0].day.daily_chance_of_rain}%`;
  document.getElementById('humidity').textContent = `${current.humidity}%`;
  document.getElementById('uv').textContent = Math.round(current.uv);
  document.getElementById('sunrise').textContent = forecast.forecastday[0].astro.sunrise;
  document.getElementById('sunset').textContent = forecast.forecastday[0].astro.sunset;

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
  document.getElementById('weather-info').classList.remove('hidden');
  renderPinButton();
  renderDays();
  renderHours();
}

function renderDays() {
  const unit = isFahrenheit ? 'f' : 'c';
  document.getElementById('forecast').replaceChildren(...currentData.forecast.forecastday.map((day, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'forecast-day';
    button.setAttribute('aria-pressed', i === selectedDay);
    button.innerHTML = `
      <strong>${formatDay(day.date, i)}</strong>
      <img src="https:${day.day.condition.icon}" alt="" />
      <span>${day.day.condition.text}</span>
      <span>High: ${Math.round(day.day[`maxtemp_${unit}`])}°</span>
      <span>Low: ${Math.round(day.day[`mintemp_${unit}`])}°</span>
    `;
    button.addEventListener('click', () => {
      selectedDay = i;
      document.querySelectorAll('.forecast-day').forEach((el, n) => el.setAttribute('aria-pressed', n === i));
      renderHours();
      document.getElementById('hourly').scrollLeft = 0;
    });
    return button;
  }));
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
function renderHours() {
  const { forecast } = currentData;
  const unit = isFahrenheit ? 'f' : 'c';
  const day = forecast.forecastday[selectedDay];
  const hours = selectedDay === 0 ? upcomingHours(forecast, 24) : day.hour;

  document.getElementById('hourly-title').textContent = selectedDay === 0
    ? 'Next 24 Hours'
    : `${new Date(`${day.date}T00:00`).toLocaleDateString('en-US', { weekday: 'long' })} by Hour`;

  document.getElementById('hourly').replaceChildren(...hours.map((hour, i) => {
    const block = document.createElement('div');
    block.className = 'hour-block';
    block.classList.toggle('now', selectedDay === 0 && i === 0);
    block.innerHTML = `
      <p>${formatHour(hour.time)}</p>
      <img src="https:${hour.condition.icon}" alt="${hour.condition.text}" />
      <p>${Math.round(hour[`temp_${unit}`])}°${unit.toUpperCase()}</p>
      <p class="hour-rain" title="Chance of rain or snow">💧 ${wetChance(hour)}%</p>
    `;
    return block;
  }));

  drawChart(hours);
}

function wetChance(hour) {
  return Math.max(hour.chance_of_rain, hour.chance_of_snow);
}

function drawChart(hours) {
  const chart = document.getElementById('chart');
  const width = chart.clientWidth;
  if (!width || hours.length < 2) return chart.replaceChildren();

  const height = 150;
  const side = 16, top = 30, bottom = 48; // room for the high/low labels and the time axis
  const unit = isFahrenheit ? 'f' : 'c';
  const temps = hours.map(hour => hour[`temp_${unit}`]);
  const high = Math.max(...temps);
  const low = Math.min(...temps);
  const x = i => side + i * (width - side * 2) / (hours.length - 1);
  const y = temp => top + (high - temp) / (high - low || 1) * (height - top - bottom);
  const anchor = i => (x(i) < 40 ? 'start' : x(i) > width - 40 ? 'end' : 'middle');

  const mark = (i, dy) => `
    <circle class="chart-dot" cx="${x(i)}" cy="${y(temps[i])}" r="4" />
    <text x="${x(i)}" y="${y(temps[i]) + dy}" text-anchor="${anchor(i)}">${Math.round(temps[i])}°</text>`;
  const highIndex = temps.indexOf(high);
  const lowIndex = temps.indexOf(low);
  const every = width < 450 ? 6 : 3;

  chart.innerHTML = `
    <svg width="${width}" height="${height}" role="img"
      aria-label="Temperature by hour: high ${Math.round(high)}°, low ${Math.round(low)}°">
      <line class="chart-axis" x1="${side}" x2="${width - side}" y1="${height - 24}" y2="${height - 24}" />
      ${hours.map((hour, i) => (i % every ? '' : `<text class="chart-time" x="${x(i)}" y="${height - 6}" text-anchor="${anchor(i)}">${formatHour(hour.time)}</text>`)).join('')}
      <polyline class="chart-line" points="${temps.map((temp, i) => `${x(i)},${y(temp)}`).join(' ')}" />
      ${mark(highIndex, -10)}
      ${high === low ? '' : mark(lowIndex, 20)}
      <g class="chart-hover hidden">
        <line class="chart-axis" y1="${top - 8}" y2="${height - 24}" />
        <circle class="chart-dot" r="5" />
      </g>
    </svg>
    <div class="chart-tip hidden"></div>
  `;

  const hover = chart.querySelector('.chart-hover');
  const tip = chart.querySelector('.chart-tip');
  const svg = chart.querySelector('svg');
  const showHour = event => {
    const position = event.clientX - svg.getBoundingClientRect().left;
    const nearest = Math.round((position - side) / (width - side * 2) * (hours.length - 1));
    const i = Math.min(hours.length - 1, Math.max(0, nearest));
    hover.classList.remove('hidden');
    tip.classList.remove('hidden');
    hover.querySelector('line').setAttribute('x1', x(i));
    hover.querySelector('line').setAttribute('x2', x(i));
    hover.querySelector('circle').setAttribute('cx', x(i));
    hover.querySelector('circle').setAttribute('cy', y(temps[i]));
    tip.textContent = `${formatHour(hours[i].time)}: ${Math.round(temps[i])}°, ${wetChance(hours[i])}% rain or snow`;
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

// Recent searches are stored as full names, so Paris, Texas doesn't reopen as Paris, France.
function getRecentCities() {
  return JSON.parse(localStorage.getItem('recentCities')) || [];
}

function updateRecentCities(location) {
  const city = fullName(location);
  const others = getRecentCities().filter(c => c.toLowerCase() !== city.toLowerCase());
  localStorage.setItem('recentCities', JSON.stringify([city, ...others].slice(0, MAX_RECENT)));
  renderRecentCities();
}

function renderRecentCities() {
  renderCityList('recent-cities', getRecentCities());
}

function getPinnedCities() {
  return JSON.parse(localStorage.getItem('pinnedCities')) || [];
}

function renderPinnedCities() {
  const pinned = getPinnedCities();
  document.getElementById('pinned').classList.toggle('hidden', pinned.length === 0);
  renderCityList('pinned-cities', pinned);
}

function renderPinButton() {
  const isPinned = getPinnedCities().includes(fullName(currentData.location));
  document.getElementById('pin-city').textContent = isPinned ? '★ Unpin' : '☆ Pin';
}

function renderCityList(listId, cities) {
  document.getElementById(listId).replaceChildren(...cities.map(city => {
    const li = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = city;
    button.addEventListener('click', () => {
      cityInput.value = city;
      fetchWeather(city);
    });
    li.append(button);
    return li;
  }));
}

// Initial load
document.body.classList.toggle('dark', localStorage.getItem('theme') === 'dark');
renderPinnedCities();
renderRecentCities();
const [lastCity] = [...getRecentCities(), ...getPinnedCities()];
if (lastCity) fetchWeather(lastCity);
