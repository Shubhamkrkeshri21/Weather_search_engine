const express = require('express');
const router = express.Router();
const weatherController = require('../controllers/weatherController');
const { cacheMiddleware } = require('../middleware/cache');

router.get('/current', cacheMiddleware, weatherController.getCurrentWeather);
router.get('/cache-stats', weatherController.getCacheStats);

module.exports = router;