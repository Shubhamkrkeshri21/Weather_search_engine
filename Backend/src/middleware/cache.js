const NodeCache = require('node-cache');
const config = require('../utils/config');

class CacheManager {
  constructor() {
    this.cache = new NodeCache({
      stdTTL: config.CACHE_TTL,
      maxKeys: config.MAX_CACHE_ENTRIES,
      checkperiod: 60
    });
  }

  get(key) {
    return this.cache.get(key);
  }

  set(key, value) {
    return this.cache.set(key, value);
  }

  has(key) {
    return this.cache.has(key);
  }

  getStats() {
    return this.cache.getStats();
  }
}

const cacheManager = new CacheManager();

const cacheMiddleware = (req, res, next) => {
  const city = req.query.city;
  if (!city) {
    return next();
  }

  const cacheKey = `weather_${city.toLowerCase()}`;
  
  if (cacheManager.has(cacheKey)) {
    const cachedData = cacheManager.get(cacheKey);
    res.setHeader('X-Cache', 'HIT');
    return res.json({
      ...cachedData,
      cached: true,
      cacheTimestamp: new Date().toISOString()
    });
  }

  res.setHeader('X-Cache', 'MISS');
  req.cacheKey = cacheKey;
  next();
};

module.exports = { cacheMiddleware, cacheManager };