// DOM Elements
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const statusMessage = document.getElementById("status-message");
const weatherDisplay = document.getElementById("weather-display");
const weatherIconEl = document.getElementById("weather-icon");
const temperatureEl = document.getElementById("temperature");
const cityNameEl = document.getElementById("city-name");
const conditionEl = document.getElementById("weather-condition");
const humidityEl = document.getElementById("humidity");
const windSpeedEl = document.getElementById("wind-speed");

// Custom SVG weather icons for crisp display on any screen
const WEATHER_ICONS = {
  sun: `
    <svg viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="14" fill="#FACC15"/>
      <g stroke="#FDE047" stroke-width="3.5" stroke-linecap="round">
        <line x1="32" y1="6" x2="32" y2="12"/>
        <line x1="32" y1="52" x2="32" y2="58"/>
        <line x1="6" y1="32" x2="12" y2="32"/>
        <line x1="52" y1="32" x2="58" y2="32"/>
        <line x1="13.6" y1="13.6" x2="17.8" y2="17.8"/>
        <line x1="46.2" y1="46.2" x2="50.4" y2="50.4"/>
        <line x1="50.4" y1="13.6" x2="46.2" y2="17.8"/>
        <line x1="17.8" y1="46.2" x2="13.6" y2="50.4"/>
      </g>
    </svg>`,
  moon: `
    <svg viewBox="0 0 64 64" fill="none">
      <path d="M40 12a20 20 0 1 0 12 36 18 18 0 0 1-12-36Z" fill="#E2E8F0"/>
      <circle cx="48" cy="18" r="2.2" fill="#FDE047"/>
      <circle cx="53" cy="28" r="1.5" fill="#FDE047"/>
    </svg>`,
  partlyCloudy: `
    <svg viewBox="0 0 64 64" fill="none">
      <circle cx="24" cy="24" r="10" fill="#FACC15"/>
      <g stroke="#FDE047" stroke-width="2.8" stroke-linecap="round">
        <line x1="24" y1="8" x2="24" y2="11"/>
        <line x1="10" y1="24" x2="13" y2="24"/>
        <line x1="14" y1="14" x2="16.5" y2="16.5"/>
        <line x1="34" y1="14" x2="31.5" y2="16.5"/>
      </g>
      <path d="M22 48h25a9 9 0 0 0 1.4-17.9A12 12 0 0 0 25 27a10.5 10.5 0 0 0-3 21Z" fill="#F8FAFC"/>
    </svg>`,
  cloudy: `
    <svg viewBox="0 0 64 64" fill="none">
      <path d="M18 46h28a10 10 0 0 0 1.5-19.9A13 13 0 0 0 22 23a11.5 11.5 0 0 0-4 23Z" fill="#E2E8F0"/>
    </svg>`,
  fog: `
    <svg viewBox="0 0 64 64" fill="none">
      <path d="M18 36h28a9 9 0 0 0 1.2-17.9A12 12 0 0 0 23 15a10.5 10.5 0 0 0-5 21Z" fill="#CBD5E1"/>
      <g stroke="#E2E8F0" stroke-width="3.2" stroke-linecap="round">
        <line x1="14" y1="43" x2="50" y2="43"/>
        <line x1="18" y1="50" x2="46" y2="50"/>
      </g>
    </svg>`,
  rain: `
    <svg viewBox="0 0 64 64" fill="none">
      <path d="M18 39h28a9 9 0 0 0 1.4-17.9A12 12 0 0 0 23 18a10.5 10.5 0 0 0-5 21Z" fill="#CBD5E1"/>
      <g stroke="#38BDF8" stroke-width="3.2" stroke-linecap="round">
        <line x1="22" y1="45" x2="19" y2="53"/>
        <line x1="32" y1="45" x2="29" y2="53"/>
        <line x1="42" y1="45" x2="39" y2="53"/>
      </g>
    </svg>`,
  snow: `
    <svg viewBox="0 0 64 64" fill="none">
      <path d="M18 39h28a9 9 0 0 0 1.4-17.9A12 12 0 0 0 23 18a10.5 10.5 0 0 0-5 21Z" fill="#E2E8F0"/>
      <g fill="#FFFFFF">
        <circle cx="22" cy="48" r="2.6"/>
        <circle cx="32" cy="52" r="2.6"/>
        <circle cx="42" cy="48" r="2.6"/>
      </g>
    </svg>`,
  storm: `
    <svg viewBox="0 0 64 64" fill="none">
      <path d="M18 38h28a9 9 0 0 0 1.4-17.9A12 12 0 0 0 23 17a10.5 10.5 0 0 0-5 21Z" fill="#94A3B8"/>
      <polygon points="33,38 25,49 31,49 28,58 40,45 33,45" fill="#FACC15"/>
    </svg>`
};

// Map Open-Meteo WMO weather codes to readable text and icons
function getWeatherInfo(code, isDay) {
  if (code === 0) {
    return { label: "Clear Sky", icon: isDay ? WEATHER_ICONS.sun : WEATHER_ICONS.moon };
  }
  if (code === 1 || code === 2) {
    return { label: "Partly Cloudy", icon: WEATHER_ICONS.partlyCloudy };
  }
  if (code === 3) {
    return { label: "Cloudy", icon: WEATHER_ICONS.cloudy };
  }
  if (code === 45 || code === 48) {
    return { label: "Foggy", icon: WEATHER_ICONS.fog };
  }
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return { label: "Rainy", icon: WEATHER_ICONS.rain };
  }
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) {
    return { label: "Snowy", icon: WEATHER_ICONS.snow };
  }
  if (code >= 95 && code <= 99) {
    return { label: "Thunderstorm", icon: WEATHER_ICONS.storm };
  }
  return { label: "Unknown", icon: WEATHER_ICONS.cloudy };
}

// Show loading or error status
function setStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.classList.toggle("error", isError);
}

// Fetch city coordinates and current weather using Open-Meteo (free, no API key needed)
async function fetchWeather(city) {
  setStatus("Loading weather data...");
  weatherDisplay.classList.add("hidden");

  try {
    // 1. Convert city name into latitude and longitude
    const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
    const geoResponse = await fetch(geoUrl);
    if (!geoResponse.ok) {
      throw new Error("Unable to reach the location service.");
    }

    const geoData = await geoResponse.json();
    if (!geoData.results || geoData.results.length === 0) {
      throw new Error(`City "${city}" not found. Please try another name.`);
    }

    const location = geoData.results[0];
    const displayCity = location.country
      ? `${location.name}, ${location.country}`
      : location.name;

    // 2. Fetch current weather for those coordinates
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day&wind_speed_unit=kmh`;
    const weatherResponse = await fetch(weatherUrl);
    if (!weatherResponse.ok) {
      throw new Error("Unable to fetch weather data right now.");
    }

    const weatherData = await weatherResponse.json();
    const current = weatherData.current;
    const weatherInfo = getWeatherInfo(current.weather_code, current.is_day === 1);

    // 3. Update the page with the results
    weatherIconEl.innerHTML = weatherInfo.icon;
    temperatureEl.textContent = `${Math.round(current.temperature_2m)}°C`;
    cityNameEl.textContent = displayCity;
    conditionEl.textContent = weatherInfo.label;
    humidityEl.textContent = `${current.relative_humidity_2m}%`;
    windSpeedEl.textContent = `${Math.round(current.wind_speed_10m)} km/h`;

    setStatus("");
    weatherDisplay.classList.remove("hidden");
  } catch (error) {
    setStatus(error.message || "Something went wrong. Please try again.", true);
  }
}

// Handle search form submission
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const city = cityInput.value.trim();
  if (!city) {
    setStatus("Please enter a city name.", true);
    return;
  }
  fetchWeather(city);
});

// Load a default city when the homepage first opens
fetchWeather("London");
