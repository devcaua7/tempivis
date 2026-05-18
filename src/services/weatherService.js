const API_KEY = process.env.EXPO_PUBLIC_OWM_API_KEY ?? "";
const WEATHER_BASE = "https://api.openweathermap.org/data/2.5";
const GEO_BASE = "https://api.openweathermap.org/geo/1.0";

const OWM_ICON_MAP = {
  "01d": "weather-sunny",
  "01n": "weather-night",
  "02d": "weather-partly-cloudy",
  "02n": "weather-night-partly-cloudy",
  "03d": "weather-cloudy",
  "03n": "weather-cloudy",
  "04d": "weather-cloudy",
  "04n": "weather-cloudy",
  "09d": "weather-pouring",
  "09n": "weather-pouring",
  "10d": "weather-rainy",
  "10n": "weather-rainy",
  "11d": "weather-lightning-rainy",
  "11n": "weather-lightning-rainy",
  "13d": "weather-snowy",
  "13n": "weather-snowy",
  "50d": "weather-fog",
  "50n": "weather-fog",
};

export const getWeatherIcon = (iconCode) =>
  OWM_ICON_MAP[iconCode] ?? "weather-cloudy";

export const parseWeatherData = (data) => ({
  city: data.name,
  country: data.sys?.country ?? "",
  temp: Math.round(data.main.temp),
  feelsLike: Math.round(data.main.feels_like),
  tempMin: Math.round(data.main.temp_min),
  tempMax: Math.round(data.main.temp_max),
  condition: data.weather[0].description,
  iconCode: data.weather[0].icon,
  icon: getWeatherIcon(data.weather[0].icon),
  humidity: data.main.humidity,
  windSpeed: Math.round(data.wind.speed * 3.6),
});

export const parseSuggestion = (item) => ({
  key: `${item.lat},${item.lon}`,
  name: item.name,
  state: item.state ?? null,
  country: item.country ?? null,
  lat: item.lat,
  lon: item.lon,
  displayName: [item.name, item.state, item.country].filter(Boolean).join(", "),
});

const handleResponse = async (response) => {
  const data = await response.json();
  if (!response.ok) {
    const raw = data.message ?? "Erro desconhecido";
    const msg =
      raw === "city not found"
        ? "Cidade não encontrada. Verifique o nome e tente novamente."
        : `Erro: ${raw}`;
    throw new Error(msg);
  }
  return data;
};

export const fetchWeatherByQuery = async (query) => {
  const url = `${WEATHER_BASE}/weather?q=${encodeURIComponent(query)}&appid=${API_KEY}&units=metric&lang=pt_br`;
  const response = await fetch(url);
  return handleResponse(response);
};

export const fetchWeatherByCoords = async (lat, lon) => {
  const url = `${WEATHER_BASE}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric&lang=pt_br`;
  const response = await fetch(url);
  return handleResponse(response);
};

export const fetchCitySuggestions = async (query) => {
  if (!query?.trim()) return [];
  const url = `${GEO_BASE}/direct?q=${encodeURIComponent(query.trim())}&limit=5&appid=${API_KEY}`;
  const response = await fetch(url);
  if (!response.ok) return [];
  const data = await response.json();
  return data.map(parseSuggestion);
};
