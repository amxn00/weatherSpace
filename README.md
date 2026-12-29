# WeatherSpace ☀

A responsive, location-aware weather dashboard with a calm, editorial interface. Search a city or use browser geolocation to see current conditions, a 24-hour outlook, a 7-day forecast, UV index, air quality, sunrise and sunset.

## Features

- Current temperature, feels-like temperature, humidity, wind and conditions.
- Hourly forecast with precipitation probability.
- Seven-day min/max temperature forecast and precipitation outlook.
- European AQI, UV index, sunrise/sunset and daylight progress.
- City autocomplete using Open-Meteo Geocoding.
- Browser geolocation with permission-aware errors.
- Celsius/Fahrenheit toggle and persistent light/dark theme.
- Responsive layout, keyboard-friendly search, reduced-motion support.
- No API key, account, cookies, tracking or backend required.

## Run locally

Requires Node.js 20+.

```bash
npm run check
npm run build
python -m http.server 4173
```

Open http://localhost:4173. For local development, use any static server (the geolocation API requires HTTPS or localhost).

## Data and privacy

Weather, geocoding and air-quality data are fetched from [Open-Meteo](https://open-meteo.com/). Your browser sends the searched city or coordinates to those public APIs. Geolocation is requested only after you press **Use my location** or on initial page load where supported; deny permission and search manually if preferred. The app stores only your display unit and theme in localStorage. No location history is stored.

## Architecture

- `index.html` — semantic app shell
- `styles.css` — responsive visual system
- `src/weather.js` — pure formatters and API URL builders
- `src/app.js` — UI state, API requests and rendering
- `tests/` — Node built-in test suite
- `.github/workflows/ci.yml` — type/source check, tests and production build

## Limitations

Forecast values are estimates and may differ from local official warnings. Air quality is best-effort and can be unavailable for some coordinates. The app does not issue emergency alerts; follow local authorities for severe weather.

## License

MIT — see [LICENSE](LICENSE).
