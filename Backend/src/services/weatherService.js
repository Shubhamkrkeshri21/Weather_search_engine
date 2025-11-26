const axios = require('axios');
const config = require('../utils/config');

class WeatherService {
  constructor() {
    this.baseURL = 'https://api.openweathermap.org/data/2.5';
    this.apiKey = config.OPENWEATHER_API_KEY;
  }

  async getCurrentWeather(city) {
    try {
      console.log(`🔍 Fetching weather for: ${city}`);
      
      const response = await axios.get(`${this.baseURL}/weather`, {
        params: {
          q: city,
          appid: this.apiKey,
          units: 'metric',
          lang: 'en'
        },
        timeout: 10000,
      });

      console.log(`✅ Successfully got weather for: ${city}`);
      return this.transformWeatherData(response.data);
      
    } catch (error) {
      console.error('❌ Weather API Error:', error.message);
      
      if (error.response) {
        const status = error.response.status;
        const message = this.handleApiError(status);
        throw new Error(message);
      } else if (error.request) {
        throw new Error('Unable to connect to weather service');
      } else {
        throw new Error('An unexpected error occurred');
      }
    }
  }

  transformWeatherData(data) {
    console.log('🔄 Transforming weather data...');
    
    const transformed = {
      city: data.name,
      country: data.sys.country,
      coordinates: {
        lat: data.coord.lat,
        lon: data.coord.lon
      },
      weather: {
        main: data.weather[0].main,
        description: data.weather[0].description,
        icon: data.weather[0].icon
      },
      temperature: {
        current: Math.round(data.main.temp),
        feels_like: Math.round(data.main.feels_like),
        min: Math.round(data.main.temp_min),
        max: Math.round(data.main.temp_max)
      },
      details: {
        humidity: data.main.humidity,
        pressure: data.main.pressure,
        visibility: data.visibility / 1000, // Convert to km
        wind: {
          speed: data.wind.speed,
          deg: data.wind.deg,
          gust: data.wind.gust || 0
        }
      },
      system: {
        sunrise: new Date(data.sys.sunrise * 1000).toISOString(),
        sunset: new Date(data.sys.sunset * 1000).toISOString()
      },
      timestamp: new Date().toISOString()
    };

    console.log('✅ Data transformation complete');
    return transformed;
  }

  handleApiError(statusCode) {
    switch (statusCode) {
      case 401:
        return 'Invalid API key';
      case 404:
        return 'City not found';
      case 429:
        return 'API rate limit exceeded';
      case 500:
        return 'Weather service internal error';
      default:
        return 'Weather service unavailable';
    }
  }
}

module.exports = new WeatherService();