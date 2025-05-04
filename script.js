let isFahrenheit = true;

document.getElementById('fetch-weather').addEventListener('click', () => {
  const city = document.getElementById('city-input').value.trim();
  if (!city) return alert("Please enter a city name.");
  fetchWeather(city);
});

document.getElementById('unit-toggle').addEventListener('click', () => {
  isFahrenheit = !isFahrenheit;
  const lastCity = JSON.parse(localStorage.getItem('recentCities'))?.[0];
  if (lastCity) fetchWeather(lastCity);
});

document.getElementById('clear-history').addEventListener('click', () => {
  localStorage.removeItem('recentCities');
  renderRecentCities();
});

document.getElementById('geolocate').addEventListener('click', () => {
  if (!navigator.geolocation) return alert("Geolocation not supported.");
  navigator.geolocation.getCurrentPosition(pos => {
    const coords = `${pos.coords.latitude},${pos.coords.longitude}`;
    fetchWeather(coords);
  }, () => alert("Failed to get location."));
});

document.getElementById('toggle-theme').addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

function formatTime12Hour(timeStr) {
  const date = new Date(timeStr);
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  return `${hours}${minutes === 0 ? '' : ':' + minutes} ${ampm}`;
}

function fetchWeather(query) {
  fetch(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${query}&days=3&alerts=yes`)
    .then(res => {
      if (!res.ok) throw new Error("City not found");
      return res.json();
    })
    .then(data => {
      const { location, current, forecast, alerts } = data;
      const unit = isFahrenheit ? 'f' : 'c';

      document.getElementById('city-name').textContent = `${location.name}, ${location.country}`;
      document.getElementById('temperature').textContent = `Temperature: ${current[`temp_${unit}`]}°${unit.toUpperCase()}`;
      document.getElementById('description').textContent = `Condition: ${current.condition.text}`;
      document.getElementById('weather-icon').src = `https:${current.condition.icon}`;
      document.getElementById('wind').textContent = `${current[`wind_${unit === 'f' ? 'mph' : 'kph'}`]} ${unit === 'f' ? 'mph' : 'kph'}`;
      document.getElementById('precip').textContent = `${current[`precip_${unit === 'f' ? 'in' : 'mm'}`]} ${unit === 'f' ? 'in' : 'mm'}`;
      document.getElementById('sunrise').textContent = `${forecast.forecastday[0].astro.sunrise}`;
      document.getElementById('sunset').textContent = `${forecast.forecastday[0].astro.sunset}`;
      document.getElementById('weather-info').classList.remove('hidden');

      // Alerts
      const alertBox = document.getElementById('alerts');
      const alertList = document.getElementById('alert-list');
      alertList.innerHTML = '';
      if (alerts?.alert.length > 0) {
        alertBox.classList.remove('hidden');
        alerts.alert.forEach(a => {
          const li = document.createElement('li');
          li.textContent = `${a.headline}`;
          alertList.appendChild(li);
        });
      } else {
        alertBox.classList.add('hidden');
      }

      // Hourly Forecast
      const hourly = forecast.forecastday[0].hour.slice(0, 24);
      const hourlyContainer = document.getElementById('hourly');
      hourlyContainer.innerHTML = '';
      hourly.forEach(hour => {
        const block = document.createElement('div');
        block.className = 'hour-block';
        block.innerHTML = `
          <p>${formatTime12Hour(hour.time)}</p>
          <img src="https:${hour.condition.icon}" alt="" />
          <p>${hour[`temp_${unit}`]}°${unit.toUpperCase()}</p>
        `;
        hourlyContainer.appendChild(block);
      });
      hourlyContainer.scrollLeft = 0; // Scroll to beginning after new data load

      // 3-Day Forecast
      const forecastContainer = document.getElementById('forecast');
      forecastContainer.innerHTML = '';
      forecast.forecastday.forEach(day => {
        const dayElem = document.createElement('div');
        dayElem.classList.add('forecast-day');
        dayElem.innerHTML = `
          <p><strong>${day.date}</strong></p>
          <img src="https:${day.day.condition.icon}" alt="${day.day.condition.text}" />
          <p>${day.day.condition.text}</p>
          <p>High: ${day.day[`maxtemp_${unit}`]}°</p>
          <p>Low: ${day.day[`mintemp_${unit}`]}°</p>
        `;
        forecastContainer.appendChild(dayElem);
      });

      updateRecentCities(location.name);
      document.getElementById('city-input').value = location.name;
    })
    .catch(err => {
      alert(err.message);
      document.getElementById('weather-info').classList.add('hidden');
    });
}

function updateRecentCities(city) {
  let recent = JSON.parse(localStorage.getItem('recentCities')) || [];
  recent = recent.filter(c => c.toLowerCase() !== city.toLowerCase());
  recent.unshift(city);
  if (recent.length > 5) recent = recent.slice(0, 5);
  localStorage.setItem('recentCities', JSON.stringify(recent));
  renderRecentCities();
}

function renderRecentCities() {
  const list = document.getElementById('recent-cities');
  const recent = JSON.parse(localStorage.getItem('recentCities')) || [];
  list.innerHTML = '';
  recent.forEach(city => {
    const li = document.createElement('li');
    li.textContent = city;
    li.addEventListener('click', () => {
      document.getElementById('city-input').value = city;
      fetchWeather(city);
    });
    list.appendChild(li);
  });
}

// Initial Load
renderRecentCities();
