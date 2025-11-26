const express = require('express');
const cors = require('cors');
const config = require('./utils/config');
const weatherRoutes = require('./routes/weather');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/weather', weatherRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    service: 'Weather Search API'
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Weather Search API is running',
    endpoints: {
      currentWeather: 'GET /api/weather/current?city=London',
      cacheStats: 'GET /api/weather/cache-stats',
      health: 'GET /health'
    },
    documentation: 'See README for API documentation'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    availableEndpoints: [
      'GET /api/weather/current?city={city}',
      'GET /api/weather/cache-stats',
      'GET /health'
    ]
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
  });
});

const PORT = config.PORT;

app.listen(PORT, () => {
  console.log(`🚀 Weather API server running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/health`);
  console.log(`📖 API Documentation: http://localhost:${PORT}/`);
});

module.exports = app;