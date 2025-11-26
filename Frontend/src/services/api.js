import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const weatherAPI = {
  getCurrentWeather: async (city) => {
    console.log('🚀 Starting API request for:', city);
    const startTime = Date.now();
    
    try {
      const response = await api.get(`/weather/current?city=${encodeURIComponent(city)}`);
      const endTime = Date.now();
      console.log(`✅ API request completed in ${endTime - startTime}ms`);
      return response.data;
    } catch (error) {
      const endTime = Date.now();
      console.log(`❌ API request failed after ${endTime - startTime}ms`);
      
      if (error.response) {
        throw new Error(error.response.data.error || 'Failed to fetch weather data');
      } else if (error.request) {
        throw new Error('Unable to connect to the server');
      } else {
        throw new Error('An unexpected error occurred');
      }
    }
  },

  getCacheStats: async () => {
    const response = await api.get('/weather/cache-stats');
    return response.data;
  }
};

export default api;