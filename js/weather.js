// js/weather.js — LIVE auto-refreshing weather + forecast
// Uses Open-Meteo (100% free, no API key needed)

let userLat = 12.9716, userLon = 77.5946; // Default: Bangalore
let weatherReady = false;

const REFRESH_MINUTES = 10; // how often weather auto-updates

// Weather code → icon + description
const WEATHER_CODES = {
  0:  { desc: "clear sky",       icon: "☀️" },
  1:  { desc: "mostly clear",    icon: "🌤️" },
  2:  { desc: "partly cloudy",   icon: "⛅" },
  3:  { desc: "overcast",        icon: "☁️" },
  45: { desc: "foggy",           icon: "🌫️" },
  48: { desc: "foggy",           icon: "🌫️" },
  51: { desc: "light drizzle",   icon: "🌦️" },
  53: { desc: "drizzle",         icon: "🌦️" },
  55: { desc: "heavy drizzle",   icon: "🌧️" },
  61: { desc: "light rain",      icon: "🌦️" },
  63: { desc: "rain",            icon: "🌧️" },
  65: { desc: "heavy rain",      icon: "🌧️" },
  71: { desc: "light snow",      icon: "🌨️" },
  73: { desc: "snow",            icon: "❄️" },
  75: { desc: "heavy snow",      icon: "❄️" },
  80: { desc: "showers",         icon: "🌦️" },
  81: { desc: "heavy showers",   icon: "🌧️" },
  82: { desc: "violent showers", icon: "⛈️" },
  95: { desc: "thunderstorm",    icon: "⛈️" },
  96: { desc: "thunderstorm",    icon: "⛈️" },
  99: { desc: "thunderstorm",    icon: "⛈️" },
};

// ---------- Location detection ----------
navigator.geolocation?.getCurrentPosition(
  (pos) => {
    userLat = pos.coords.latitude;
    userLon = pos.coords.longitude;
    weatherReady = true;
    loadCurrentWeather();
  },
  () => {
    // Denied or unavailable — use default (Bangalore)
    weatherReady = true;
    loadCurrentWeather();
  },
  { timeout: 8000 }
);

// ---------- Fetch current weather ----------
async function loadCurrentWeather() {
  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${userLat}&longitude=${userLon}&current_weather=true&_=${Date.now()}`;
    const res = await fetch(url, { cache: "no-store" });
    const data = await res.json();
    const w = data.current_weather;

    const temp = Math.round(w.temperature);
    const info = WEATHER_CODES[w.weathercode] || { desc: "clear", icon: "🌡️" };

    // Update the card in your HTML (correct IDs this time)
    const tempEl = document.getElementById("weather-temp");
    const descEl = document.getElementById("weather-desc");
    const iconEl = document.querySelector(".weather-icon");

    if (tempEl) tempEl.innerHTML = `${temp}<sup>°C</sup>`;
    if (descEl) descEl.textContent = info.desc;
    if (iconEl) iconEl.textContent = info.icon;

    // Optional: keep legacy support if anything still uses #weather-today
    const legacyEl = document.getElementById("weather-today");
    if (legacyEl) legacyEl.innerHTML = `🌡️ ${temp}°C | 💨 ${w.windspeed} km/h`;

    console.log("🌤️ Weather updated:", temp + "°C", info.desc);
  } catch (err) {
    console.error("Weather fetch failed:", err);
    const descEl = document.getElementById("weather-desc");
    if (descEl) descEl.textContent = "unavailable";
  }
}

// ---------- Forecast (5-day, for modal) ----------
async function loadForecast() {
  const container = document.getElementById("forecast-container");
  if (!container) return;
  container.innerHTML = `<p style="opacity:.7;text-align:center">Loading forecast…</p>`;

  try {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${userLat}&longitude=${userLon}&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto&forecast_days=5&_=${Date.now()}`;
    const res = await fetch(url, { cache: "no-store" });
    const data = await res.json();

    container.innerHTML = "";
    data.daily.time.forEach((day, i) => {
      const info = WEATHER_CODES[data.daily.weathercode[i]] || { desc: "-", icon: "🌡️" };
      const div  = document.createElement("div");
      div.className = "forecast-day";
      div.innerHTML = `
        <strong>${new Date(day).toLocaleDateString("en-US", { weekday: "short" })}</strong>
        <div class="forecast-icon">${info.icon}</div>
        <p>🔺 ${Math.round(data.daily.temperature_2m_max[i])}°</p>
        <p>🔻 ${Math.round(data.daily.temperature_2m_min[i])}°</p>
        <small>${info.desc}</small>
      `;
      container.appendChild(div);
    });
  } catch (err) {
    container.textContent = "Forecast unavailable";
  }
}

// ---------- 🔁 Auto-refresh strategies ----------

// 1) Refresh weather every 10 minutes
setInterval(() => {
  if (weatherReady) {
    console.log("🔄 Auto-refreshing weather…");
    loadCurrentWeather();
  }
}, REFRESH_MINUTES * 60 * 1000);

// 2) Refresh when user comes back to the tab
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && weatherReady) {
    console.log("👁 Tab active — refreshing weather…");
    loadCurrentWeather();
  }
});

// ---------- Weather card → open forecast modal ----------
document.addEventListener("DOMContentLoaded", () => {
  const card  = document.getElementById("weather-card");
  const modal = document.getElementById("weather-modal");
  const closeBtn = document.querySelector('[data-close="weather-modal"]');

  card?.addEventListener("click", () => {
    modal?.classList.remove("hidden");
    loadForecast();
  });

  closeBtn?.addEventListener("click", () => modal?.classList.add("hidden"));

  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });
});