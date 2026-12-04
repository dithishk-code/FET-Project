// ============================================================
// SkyCast — Weather Forecast Viewer
// Mock weather data stored in a JavaScript array + DOM updates
// ============================================================

// 1. MOCK WEATHER DATA ARRAY
// Each object represents one city's current weather and 5-day forecast.
const weatherData = [
  {
    city: "Coimbatore",
    country: "India",
    tempC: 27,
    feelsLikeC: 29,
    highC: 30,
    lowC: 21,
    condition: "Clear Night",
    description: "Pleasant breeze with starry skies",
    type: "clear-night",
    humidity: 64,
    windKmh: 14,
    windDir: "SW Breeze",
    uvIndex: 2,
    uvNote: "Low (Nighttime)",
    visibilityKm: 10,
    pressureHpa: 1013,
    forecast: [
      { day: "Sat", type: "sunny", condition: "Sunny", highC: 31, lowC: 22 },
      { day: "Sun", type: "cloudy", condition: "Partly Cloudy", highC: 29, lowC: 21 },
      { day: "Mon", type: "rainy", condition: "Light Showers", highC: 27, lowC: 20 },
      { day: "Tue", type: "cloudy", condition: "Cloudy", highC: 28, lowC: 21 },
      { day: "Wed", type: "sunny", condition: "Bright & Clear", highC: 31, lowC: 22 }
    ]
  },
  {
    city: "Chennai",
    country: "India",
    tempC: 30,
    feelsLikeC: 34,
    highC: 33,
    lowC: 26,
    condition: "Coastal Breeze",
    description: "Warm humid air off the Bay of Bengal",
    type: "cloudy",
    humidity: 78,
    windKmh: 19,
    windDir: "SE Sea Breeze",
    uvIndex: 6,
    uvNote: "Moderate to High",
    visibilityKm: 9,
    pressureHpa: 1010,
    forecast: [
      { day: "Sat", type: "cloudy", condition: "Humid Clouds", highC: 33, lowC: 26 },
      { day: "Sun", type: "rainy", condition: "Evening Rain", highC: 31, lowC: 25 },
      { day: "Mon", type: "storm", condition: "Thunderstorm", highC: 29, lowC: 24 },
      { day: "Tue", type: "rainy", condition: "Passing Rain", highC: 30, lowC: 25 },
      { day: "Wed", type: "sunny", condition: "Sunny", highC: 33, lowC: 26 }
    ]
  },
  {
    city: "Bengaluru",
    country: "India",
    tempC: 22,
    feelsLikeC: 22,
    highC: 26,
    lowC: 17,
    condition: "Cool & Cloudy",
    description: "Crisp evening air with scattered clouds",
    type: "cloudy",
    humidity: 68,
    windKmh: 16,
    windDir: "E Gentle Wind",
    uvIndex: 4,
    uvNote: "Moderate",
    visibilityKm: 10,
    pressureHpa: 1016,
    forecast: [
      { day: "Sat", type: "cloudy", condition: "Overcast", highC: 25, lowC: 17 },
      { day: "Sun", type: "rainy", condition: "Drizzle", highC: 23, lowC: 16 },
      { day: "Mon", type: "cloudy", condition: "Mild Clouds", highC: 25, lowC: 17 },
      { day: "Tue", type: "sunny", condition: "Pleasant Sun", highC: 27, lowC: 18 },
      { day: "Wed", type: "sunny", condition: "Clear Sky", highC: 27, lowC: 18 }
    ]
  },
  {
    city: "Mumbai",
    country: "India",
    tempC: 29,
    feelsLikeC: 33,
    highC: 32,
    lowC: 25,
    condition: "Rain Showers",
    description: "Steady coastal showers and gusty winds",
    type: "rainy",
    humidity: 84,
    windKmh: 24,
    windDir: "W Coastal Gusts",
    uvIndex: 3,
    uvNote: "Low",
    visibilityKm: 6,
    pressureHpa: 1008,
    forecast: [
      { day: "Sat", type: "rainy", condition: "Heavy Rain", highC: 30, lowC: 24 },
      { day: "Sun", type: "storm", condition: "Stormy", highC: 29, lowC: 24 },
      { day: "Mon", type: "rainy", condition: "Showers", highC: 30, lowC: 25 },
      { day: "Tue", type: "cloudy", condition: "Mostly Cloudy", highC: 31, lowC: 25 },
      { day: "Wed", type: "sunny", condition: "Partly Sunny", highC: 32, lowC: 26 }
    ]
  },
  {
    city: "New Delhi",
    country: "India",
    tempC: 18,
    feelsLikeC: 17,
    highC: 23,
    lowC: 11,
    condition: "Sunny & Crisp",
    description: "Cool winter breeze under bright skies",
    type: "sunny",
    humidity: 46,
    windKmh: 11,
    windDir: "NW Cool Breeze",
    uvIndex: 5,
    uvNote: "Moderate",
    visibilityKm: 8,
    pressureHpa: 1018,
    forecast: [
      { day: "Sat", type: "sunny", condition: "Clear & Sunny", highC: 24, lowC: 11 },
      { day: "Sun", type: "sunny", condition: "Bright Sun", highC: 24, lowC: 12 },
      { day: "Mon", type: "cloudy", condition: "Morning Mist", highC: 22, lowC: 11 },
      { day: "Tue", type: "sunny", condition: "Sunny", highC: 23, lowC: 10 },
      { day: "Wed", type: "sunny", condition: "Clear", highC: 24, lowC: 11 }
    ]
  },
  {
    city: "London",
    country: "UK",
    tempC: 9,
    feelsLikeC: 6,
    highC: 11,
    lowC: 5,
    condition: "Light Rain",
    description: "Chilly drizzle with overcast skies",
    type: "rainy",
    humidity: 86,
    windKmh: 22,
    windDir: "W Brisk Wind",
    uvIndex: 1,
    uvNote: "Low",
    visibilityKm: 7,
    pressureHpa: 1005,
    forecast: [
      { day: "Sat", type: "rainy", condition: "Drizzle", highC: 10, lowC: 5 },
      { day: "Sun", type: "cloudy", condition: "Cloudy", highC: 11, lowC: 6 },
      { day: "Mon", type: "storm", condition: "Wind & Rain", highC: 9, lowC: 4 },
      { day: "Tue", type: "cloudy", condition: "Overcast", highC: 10, lowC: 5 },
      { day: "Wed", type: "sunny", condition: "Sunny Intervals", highC: 12, lowC: 6 }
    ]
  },
  {
    city: "Tokyo",
    country: "Japan",
    tempC: 14,
    feelsLikeC: 13,
    highC: 17,
    lowC: 8,
    condition: "Starry Night",
    description: "Calm, clear evening across the bay",
    type: "clear-night",
    humidity: 52,
    windKmh: 12,
    windDir: "N Calm",
    uvIndex: 2,
    uvNote: "Low",
    visibilityKm: 12,
    pressureHpa: 1020,
    forecast: [
      { day: "Sat", type: "sunny", condition: "Sunny", highC: 17, lowC: 8 },
      { day: "Sun", type: "sunny", condition: "Clear", highC: 18, lowC: 9 },
      { day: "Mon", type: "cloudy", condition: "Cloudy", highC: 15, lowC: 8 },
      { day: "Tue", type: "rainy", condition: "Light Rain", highC: 13, lowC: 7 },
      { day: "Wed", type: "sunny", condition: "Crisp Sun", highC: 16, lowC: 7 }
    ]
  },
  {
    city: "New York",
    country: "USA",
    tempC: 7,
    feelsLikeC: 4,
    highC: 10,
    lowC: 2,
    condition: "Thunderstorm",
    description: "Passing evening storm system",
    type: "storm",
    humidity: 80,
    windKmh: 28,
    windDir: "NW Gusty",
    uvIndex: 1,
    uvNote: "Low",
    visibilityKm: 5,
    pressureHpa: 1002,
    forecast: [
      { day: "Sat", type: "cloudy", condition: "Breezy Clouds", highC: 9, lowC: 2 },
      { day: "Sun", type: "sunny", condition: "Cold & Sunny", highC: 8, lowC: 1 },
      { day: "Mon", type: "sunny", condition: "Clear", highC: 10, lowC: 3 },
      { day: "Tue", type: "cloudy", condition: "Partly Cloudy", highC: 11, lowC: 4 },
      { day: "Wed", type: "rainy", condition: "Showers", highC: 9, lowC: 3 }
    ]
  }
];

// 2. APPLICATION STATE
let currentCityData = weatherData[0]; // Default to Coimbatore on first load
let currentUnit = "C"; // "C" for Celsius, "F" for Fahrenheit

// 3. GRAB DOM ELEMENTS
const searchForm = document.getElementById("search-form");
const cityInput = document.getElementById("city-input");
const quickCitiesContainer = document.getElementById("quick-cities");
const errorBanner = document.getElementById("error-banner");
const errorMessage = document.getElementById("error-message");

const btnCelsius = document.getElementById("btn-celsius");
const btnFahrenheit = document.getElementById("btn-fahrenheit");

const cityNameEl = document.getElementById("city-name");
const currentDateEl = document.getElementById("current-date");
const heroIconEl = document.getElementById("hero-icon");
const currentTempEl = document.getElementById("current-temp");
const tempUnitLabelEl = document.getElementById("temp-unit-label");
const weatherConditionEl = document.getElementById("weather-condition");
const weatherDescriptionEl = document.getElementById("weather-description");
const tempHighEl = document.getElementById("temp-high");
const tempLowEl = document.getElementById("temp-low");

const metricFeelsLikeEl = document.getElementById("metric-feels-like");
const metricHumidityEl = document.getElementById("metric-humidity");
const humidityBarEl = document.getElementById("humidity-bar");
const metricWindEl = document.getElementById("metric-wind");
const metricWindDirEl = document.getElementById("metric-wind-dir");
const metricUvEl = document.getElementById("metric-uv");
const metricUvNoteEl = document.getElementById("metric-uv-note");
const metricVisibilityEl = document.getElementById("metric-visibility");
const metricPressureEl = document.getElementById("metric-pressure");
const forecastCardsEl = document.getElementById("forecast-cards");

// 4. HELPER FUNCTIONS
// Convert Celsius to Fahrenheit if needed
function formatTemp(tempC, includeSymbol = true) {
  const value = currentUnit === "C" ? tempC : Math.round((tempC * 9) / 5 + 32);
  return includeSymbol ? `${value}°${currentUnit}` : `${value}`;
}

// Format today's readable date
function getFormattedDate() {
  const now = new Date();
  return now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

// Return clean inline SVG weather icons so everything works offline
function getWeatherSvg(type) {
  const icons = {
    sunny: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="14" fill="#FBBF24"/>
        <g stroke="#FCD34D" stroke-width="3.5" stroke-linecap="round">
          <line x1="32" y1="6" x2="32" y2="12"/>
          <line x1="32" y1="52" x2="32" y2="58"/>
          <line x1="6" y1="32" x2="12" y2="32"/>
          <line x1="52" y1="32" x2="58" y2="32"/>
          <line x1="13.6" y1="13.6" x2="17.9" y2="17.9"/>
          <line x1="46.1" y1="46.1" x2="50.4" y2="50.4"/>
          <line x1="50.4" y1="13.6" x2="46.1" y2="17.9"/>
          <line x1="17.9" y1="46.1" x2="13.6" y2="50.4"/>
        </g>
      </svg>`,
    "clear-night": `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M41.5 45.8C31.5 45.8 23.4 37.7 23.4 27.7C23.4 22.1 25.9 17.1 29.9 13.8C20.9 14.9 14 22.6 14 31.9C14 42 22.2 50.2 32.3 50.2C39.1 50.2 45 46.5 48.2 41C46.1 44 43.9 45.8 41.5 45.8Z" fill="#FDE68A"/>
        <circle cx="46" cy="18" r="2.2" fill="#FFFFFF"/>
        <circle cx="52" cy="28" r="1.5" fill="#93C5FD"/>
      </svg>`,
    cloudy: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="24" r="9" fill="#FBBF24"/>
        <path d="M18 46H45C49.9706 46 54 41.9706 54 37C54 32.3578 50.484 28.5364 45.9704 28.0518C44.6859 21.8696 39.2111 17.2 32.64 17.2C25.1068 17.2 19 23.3068 19 30.84C19 31.2673 19.0197 31.6901 19.0582 32.1076C15.3749 33.1518 12.68 36.5391 12.68 40.56C12.68 45.3679 14.9 46 18 46Z" fill="#E2E8F0"/>
      </svg>`,
    rainy: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 39H45C49.9706 39 54 34.9706 54 30C54 25.3578 50.484 21.5364 45.9704 21.0518C44.6859 14.8696 39.2111 10.2 32.64 10.2C25.1068 10.2 19 16.3068 19 23.84C19 24.2673 19.0197 24.6901 19.0582 25.1076C15.3749 26.1518 12.68 29.5391 12.68 33.56C12.68 38.3679 14.9 39 18 39Z" fill="#CBD5E1"/>
        <g stroke="#38BDF8" stroke-width="3.2" stroke-linecap="round">
          <line x1="22" y1="45" x2="19" y2="53"/>
          <line x1="32" y1="45" x2="29" y2="53"/>
          <line x1="42" y1="45" x2="39" y2="53"/>
        </g>
      </svg>`,
    storm: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M18 37H45C49.9706 37 54 32.9706 54 28C54 23.3578 50.484 19.5364 45.9704 19.0518C44.6859 12.8696 39.2111 8.2 32.64 8.2C25.1068 8.2 19 14.3068 19 21.84C19 22.2673 19.0197 22.6901 19.0582 23.1076C15.3749 24.1518 12.68 27.5391 12.68 31.56C12.68 36.3679 14.9 37 18 37Z" fill="#94A3B8"/>
        <path d="M34 38L26 49H32L30 58L40 46H34L34 38Z" fill="#FACC15"/>
      </svg>`
  };

  return icons[type] || icons.sunny;
}

// 5. RENDER FUNCTIONS (DYNAMIC DOM MANIPULATION)

// Render quick-select city pills from our weatherData array
function renderQuickCities() {
  quickCitiesContainer.innerHTML = "";

  weatherData.forEach((item) => {
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "city-pill";
    pill.textContent = item.city;

    if (item.city === currentCityData.city) {
      pill.classList.add("active");
    }

    pill.addEventListener("click", () => {
      hideError();
      cityInput.value = item.city;
      currentCityData = item;
      renderWeather(currentCityData);
    });

    quickCitiesContainer.appendChild(pill);
  });
}

// Render all weather details & 5-day forecast cards into the DOM
function renderWeather(data) {
  // Update background theme class
  document.body.className = `theme-${data.type}`;

  // Update Hero Card
  cityNameEl.textContent = `${data.city}, ${data.country}`;
  currentDateEl.textContent = getFormattedDate();
  heroIconEl.innerHTML = getWeatherSvg(data.type);

  currentTempEl.textContent = formatTemp(data.tempC, false);
  tempUnitLabelEl.textContent = `°${currentUnit}`;
  weatherConditionEl.textContent = data.condition;
  weatherDescriptionEl.textContent = data.description;
  tempHighEl.textContent = formatTemp(data.highC);
  tempLowEl.textContent = formatTemp(data.lowC);

  // Update Metric Cards
  metricFeelsLikeEl.textContent = formatTemp(data.feelsLikeC);
  metricHumidityEl.textContent = `${data.humidity}%`;
  humidityBarEl.style.width = `${data.humidity}%`;
  metricWindEl.textContent = `${data.windKmh} km/h`;
  metricWindDirEl.textContent = data.windDir;
  metricUvEl.textContent = data.uvIndex;
  metricUvNoteEl.textContent = data.uvNote;
  metricVisibilityEl.textContent = `${data.visibilityKm} km`;
  metricPressureEl.textContent = `${data.pressureHpa} hPa`;

  // Dynamically build the 5-Day Forecast CSS Cards
  forecastCardsEl.innerHTML = "";

  data.forecast.forEach((dayItem, index) => {
    const card = document.createElement("article");
    card.className = "glass-card forecast-card";
    card.style.animationDelay = `${index * 0.06}s`;

    card.innerHTML = `
      <span class="forecast-day">${dayItem.day}</span>
      <div class="forecast-icon" aria-hidden="true">${getWeatherSvg(dayItem.type)}</div>
      <span class="forecast-condition">${dayItem.condition}</span>
      <div class="forecast-temps">
        <span class="forecast-high">${formatTemp(dayItem.highC)}</span>
        <span class="forecast-low">${formatTemp(dayItem.lowC)}</span>
      </div>
    `;

    forecastCardsEl.appendChild(card);
  });

  // Refresh active pill highlight
  renderQuickCities();
}

function showError(message) {
  errorMessage.textContent = message;
  errorBanner.classList.remove("hidden");
}

function hideError() {
  errorBanner.classList.add("hidden");
}

// 6. EVENT LISTENERS

// Search city inside the weatherData array
searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const query = cityInput.value.trim().toLowerCase();

  if (!query) {
    showError("Please enter a city name to search.");
    return;
  }

  // Exact match first, otherwise partial match (e.g., "delhi" -> "New Delhi")
  const match =
    weatherData.find((item) => item.city.toLowerCase() === query) ||
    weatherData.find((item) => item.city.toLowerCase().includes(query));

  if (!match) {
    const availableCities = weatherData.map((item) => item.city).join(", ");
    showError(
      `No forecast found for "${cityInput.value.trim()}". Try one of: ${availableCities}.`
    );
    return;
  }

  hideError();
  currentCityData = match;
  renderWeather(currentCityData);
});

// Toggle Celsius
btnCelsius.addEventListener("click", () => {
  if (currentUnit === "C") return;
  currentUnit = "C";
  btnCelsius.classList.add("active");
  btnFahrenheit.classList.remove("active");
  renderWeather(currentCityData);
});

// Toggle Fahrenheit
btnFahrenheit.addEventListener("click", () => {
  if (currentUnit === "F") return;
  currentUnit = "F";
  btnFahrenheit.classList.add("active");
  btnCelsius.classList.remove("active");
  renderWeather(currentCityData);
});

// 7. INITIAL RENDER WHEN PAGE LOADS
renderWeather(currentCityData);
