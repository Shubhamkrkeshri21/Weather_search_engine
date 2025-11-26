require('dotenv').config();

module.exports = {
  PORT: process.env.PORT || 3001,
  OPENWEATHER_API_KEY: process.env.OPENWEATHER_API_KEY || 'your_api_key_here',
  OPENWEATHER_BASE_URL: 'https://api.openweathermap.org/data/2.5',
  CACHE_TTL: 600, // 10 minutes in seconds
  MAX_CACHE_ENTRIES: 100
};