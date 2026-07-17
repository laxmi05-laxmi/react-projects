import React, { useState, useEffect } from 'react';
import { fetchWeather, fetchWeatherByCoords } from './services/weatherApi';

// Helper function for dynamic backgrounds
const getBackgroundClass = (weatherCondition) => {
  if (!weatherCondition) return "from-blue-600 to-indigo-900";
  const main = weatherCondition.toLowerCase();
  if (main.includes("rain") || main.includes("drizzle")) return "from-slate-700 to-slate-900";
  if (main.includes("cloud")) return "from-blue-500 to-slate-600";
  if (main.includes("clear")) return "from-amber-500 to-orange-600";
  if (main.includes("snow")) return "from-sky-300 to-blue-400";
  if (main.includes("thunderstorm")) return "from-purple-900 to-slate-900";
  return "from-blue-600 to-indigo-900";
};

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // 1. Auto-detect location on load
  useEffect(() => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const data = await fetchWeatherByCoords(latitude, longitude);
            setWeather(data);
          } catch (err) {
            setError('Could not auto-detect location. Please search manually.');
          } finally {
            setLoading(false);
          }
        },
        () => {
          // If user denies location permission
          setError('Location access denied. Search for a city manually!');
          setLoading(false);
        }
      );
    }
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError('');
    setWeather(null);

    try {
      const data = await fetchWeather(city);
      setWeather(data);
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const weatherMain = weather?.weather[0]?.main || '';
  const backgroundClass = getBackgroundClass(weatherMain);

  return (
    <div className={`min-h-screen bg-gradient-to-br ${backgroundClass} flex flex-col items-center justify-center p-4 text-white transition-all duration-500`}>
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-3xl shadow-2xl w-full max-w-md border border-white/20">
        
        {/* App Title */}
        <h1 className="text-3xl font-extrabold text-center mb-6 tracking-wide drop-shadow-md">
          🌦️ SkyCast
        </h1>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex gap-2 mb-6">
          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 px-4 py-3 rounded-xl bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50 text-white placeholder-white/70"
          />
          <button
            type="submit"
            className="bg-white text-indigo-900 font-bold px-6 py-3 rounded-xl hover:bg-opacity-90 active:scale-95 transition"
          >
            Search
          </button>
        </form>

        {/* Loading Spinner */}
        {loading && (
          <div className="flex flex-col items-center py-10">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-white"></div>
            <p className="mt-3 text-sm text-white/80">Fetching weather updates...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <p className="text-red-200 text-center font-medium bg-red-600/30 border border-red-500/30 p-3 rounded-xl mb-4">
            ⚠️ {error}
          </p>
        )}

        {/* Weather Card */}
        {weather && !loading && (
          <div className="text-center animate-fade-in">
            <h2 className="text-3xl font-bold">{weather.name}</h2>
            <p className="text-xs font-semibold tracking-widest uppercase text-white/70 mt-1">
              {weather.sys.country}
            </p>

            {/* Weather Icon & Temp */}
            <div className="flex flex-col items-center my-6">
              <img 
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`} 
                alt={weather.weather[0].description}
                className="w-24 h-24 drop-shadow-lg"
              />
              <span className="text-6xl font-black">{Math.round(weather.main.temp)}°C</span>
              <p className="text-lg font-medium capitalize mt-1 text-white/90">
                {weather.weather[0].description}
              </p>
            </div>

            {/* Detailed Grid Stats */}
            <div className="grid grid-cols-2 gap-4 bg-white/10 p-4 rounded-2xl border border-white/10">
              <div className="text-left bg-white/5 p-3 rounded-xl">
                <span className="text-xs text-white/60 block mb-1">Humidity 💧</span>
                <span className="text-lg font-bold">{weather.main.humidity}%</span>
              </div>
              <div className="text-left bg-white/5 p-3 rounded-xl">
                <span className="text-xs text-white/60 block mb-1">Wind Speed 💨</span>
                <span className="text-lg font-bold">{weather.wind.speed} m/s</span>
              </div>
              <div className="text-left bg-white/5 p-3 rounded-xl">
                <span className="text-xs text-white/60 block mb-1">Feels Like 🌡️</span>
                <span className="text-lg font-bold">{Math.round(weather.main.feels_like)}°C</span>
              </div>
              <div className="text-left bg-white/5 p-3 rounded-xl">
                <span className="text-xs text-white/60 block mb-1">Pressure 🌀</span>
                <span className="text-lg font-bold">{weather.main.pressure} hPa</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;