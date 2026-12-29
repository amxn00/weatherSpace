# Security Policy

## Supported versions

Security fixes are applied to the latest version on the `main` branch.

## Reporting a vulnerability

Please do not disclose security issues in public issues. Use GitHub's private vulnerability reporting for this repository, or contact the maintainer through the email listed on the GitHub profile.

## Data handling

WeatherSpace has no backend, authentication, analytics or tracking. Location is requested through the browser Geolocation API and coordinates are sent to Open-Meteo to retrieve weather data. The only local preferences are temperature unit and theme. Never add API secrets to client-side files.
