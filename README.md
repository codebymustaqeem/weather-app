# 🌤️ WeatherNow — Real-Time Weather App

Live weather + 5-day forecast for any city. Built with React + Vite.

## Features
- 🔍 Search any city worldwide
- 📍 Use your current location (GPS)
- 🌡️ Temperature, humidity, wind, pressure, visibility
- 🌅 Sunrise & sunset times
- 📅 5-day forecast
- 💡 City autocomplete suggestions

## Tech Stack
`React 18` · `Vite` · `Axios` · `OpenWeatherMap API` · `react-icons`

## Setup (takes 2 minutes)

### 1. Get your free API key
Go to [openweathermap.org](https://openweathermap.org/api) → Sign up free → Copy your API key

### 2. Add your key
Open `src/hooks/useWeather.js` and replace:
```js
const API_KEY = "YOUR_API_KEY_HERE";
```
with your actual key.

### 3. Run it
```bash
npm install
npm run dev
```
