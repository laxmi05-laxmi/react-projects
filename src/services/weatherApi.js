const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const fetchWeather = async (city) => {
  try {
    // Current Weather API Call
    const response = await fetch(
      `${BASE_URL}/weather?q=${city}&units=metric&appid=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error('City not found! Please check the spelling.');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
};

// Pehle wale code ke niche ise add karein:
export const fetchWeatherByCoords = async (lat, lon) => {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error('Could not fetch weather for your location.');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    throw error;
  }
};