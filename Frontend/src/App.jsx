import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import LoadingSpinner from './components/LoadingSpinner';
import { weatherAPI } from './services/api';
import './styles/App.css';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [cached, setCached] = useState(false);

  const handleSearch = async (city) => {
    setLoading(true);
    setError('');
    setWeatherData(null);
    setCached(false);

    try {
      const response = await weatherAPI.getCurrentWeather(city);
      
      if (response.success) {
        setWeatherData(response.data);
        setCached(response.cached || false);
      } else {
        setError(response.error || 'Failed to fetch weather data');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🌤️ Weather Search</h1>
        <p>Get current weather information for any city worldwide</p>
      </header>

      <SearchBar onSearch={handleSearch} loading={loading} />

      {loading && <LoadingSpinner />}

      {(weatherData || error) && !loading && (
        <WeatherCard 
          weatherData={weatherData}
          error={error}
          cached={cached}
        />
      )}
    </div>
  );
}

export default App;