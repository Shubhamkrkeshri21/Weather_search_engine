const weatherService = require('../services/weatherService');
const { cacheManager } = require('../middleware/cache');

class WeatherController {
  async getCurrentWeather(req, res) {
    try {
      const { city } = req.query;

      if (!city || typeof city !== 'string' || city.trim().length === 0) {
        return res.status(400).json({
          success: false,
          error: 'City parameter is required and must be a non-empty string'
        });
      }

      console.log(`📍 Received request for city: ${city}`);
      const weatherData = await weatherService.getCurrentWeather(city.trim());

      // Cache the result if cacheKey is set by middleware
      if (req.cacheKey) {
        cacheManager.set(req.cacheKey, weatherData);
        console.log(`💾 Cached result for: ${city}`);
      }

      res.json({
        success: true,
        data: weatherData,
        cached: false,
        timestamp: new Date().toISOString()
      });

    } catch (error) {
      console.error('❌ Controller error:', error.message);

      if (error.message.includes('not found')) {
        return res.status(404).json({
          success: false,
          error: error.message
        });
      }

      if (error.message.includes('Invalid API key')) {
        return res.status(401).json({
          success: false,
          error: error.message
        });
      }

      res.status(500).json({
        success: false,
        error: error.message || 'An unexpected error occurred'
      });
    }
  }

  getCacheStats(req, res) {
    const stats = cacheManager.getStats();
    res.json({
      cacheStats: stats
    });
  }
}

module.exports = new WeatherController();