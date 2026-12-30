# Weather App

A weather app with a 7-day forecast, a city map, and a sky that changes with the weather. It's plain HTML, CSS and JavaScript, with nothing to install or build.

## Features

- Current conditions, the next 24 hours as a temperature line, and a 7-day forecast
- City suggestions as you type, plus recent and pinned cities
- Weather for your current location
- °F and °C
- A map of the city, with any weather alerts below it
- Short tips for the next 12 hours, such as when to expect rain or snow
- World and climate headlines from The New York Times

### Animated weather

The sky shows sun, moon, clouds, rain, snow, lightning or wind to match the forecast.

- **Snow** slowly piles up on the temperature line around a snowman. Hold the left mouse button and drag to clear it.
- **Rain** leaves puddles in the dips of the line.
- **Dry days above 80°F** turn the line into a beach.
- **Snow in December** brings out Santa's sleigh.

Animations freeze while you're using another window. You can also turn them off with the Pause Animations button at the bottom of the page.

## Setup

1. Download or clone this repository.
2. Get a free API key from [WeatherAPI.com](https://www.weatherapi.com/).
3. In the project folder, create a file named `config.js` containing:

   ```js
   const apiKey = 'your WeatherAPI key';
   ```

4. Open `index.html` in your browser.

`config.js` is ignored by Git, so your key won't be committed. If you put the app on a public website, though, visitors will be able to see the key in their browser.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Page structure |
| `styles.css` | Layout and colors |
| `script.js` | Weather, search, map and news |
| `effects.js` | Animated weather art |
| `cities.js` | City list for the search suggestions |

To adjust the animations, change the settings at the top of `effects.js`. For example, `SNOW_SECONDS` sets how long the snow takes to build up.

## Credits

- Current weather and days 1 to 3: [WeatherAPI.com](https://www.weatherapi.com/)
- Days 4 to 7: [Open-Meteo](https://open-meteo.com/)
- Map: © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)
- City list: [GeoNames](https://www.geonames.org/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- Headlines: [The New York Times](https://www.nytimes.com/)
