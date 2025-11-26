import React from 'react';
import '../styles/App.css';

const WeatherCard = ({ weatherData, error, cached }) => {
  if (error) {
    return (
      <div className="weather-card error">
        <div className="error-icon">⚠️</div>
        <h3>Unable to fetch weather data</h3>
        <p>{error}</p>
      </div>
    );
  }

  if (!weatherData) {
    return null;
  }

  const {
    city,
    country,
    weather,
    temperature,
    details,
    coordinates,
    system,
    timestamp
  } = weatherData;

  const getWeatherIcon = (iconCode) => {
    return `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  };

  const formatTime = (isoString) => {
    return new Date(isoString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getWindDirection = (degrees) => {
    const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
    return directions[Math.round(degrees / 22.5) % 16];
  };

  return (
    <div className="weather-card">
      {cached && <div className="cache-indicator">⚡ Cached Result</div>}
      
      <div className="weather-header">
        <div className="location">
          <h2>{city}, {country}</h2>
          <p className="coordinates">
            {coordinates.lat.toFixed(2)}°N, {coordinates.lon.toFixed(2)}°E
          </p>
        </div>
        <div className="weather-main">
          <img 
            src={getWeatherIcon(weather.icon)} 
            alt={weather.description}
            className="weather-icon"
          />
          <div className="temperature-section">
            <div className="current-temp">{temperature.current}°C</div>
            <div className="weather-desc">{weather.description}</div>
          </div>
        </div>
      </div>

      <div className="weather-details">
        <div className="detail-grid">
          <div className="detail-item">
            <span className="detail-label">Feels Like</span>
            <span className="detail-value">{temperature.feels_like}°C</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Min/Max</span>
            <span className="detail-value">{temperature.min}° / {temperature.max}°</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Humidity</span>
            <span className="detail-value">{details.humidity}%</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Pressure</span>
            <span className="detail-value">{details.pressure} hPa</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Wind</span>
            <span className="detail-value">
              {details.wind.speed} m/s {getWindDirection(details.wind.deg)}
            </span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Visibility</span>
            <span className="detail-value">{details.visibility} km</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Sunrise</span>
            <span className="detail-value">{formatTime(system.sunrise)}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Sunset</span>
            <span className="detail-value">{formatTime(system.sunset)}</span>
          </div>
        </div>
      </div>

      <div className="weather-footer">
        <p className="timestamp">
          Last updated: {new Date(timestamp).toLocaleString()}
        </p>
      </div>
    </div>
  );
};

export default WeatherCard;