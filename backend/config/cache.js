// Simple in-memory cache with TTL

const cache = new Map();

// Set cache
const setCache = (key, value, ttl = 600) => {
    const expiry = Date.now() + ttl * 1000;

    cache.set(key, {
        value,
        expiry,
    });
};

// Get cache
const getCache = (key) => {
    const entry = cache.get(key);

    if (!entry) return null;

    // Expired
    if (Date.now() > entry.expiry) {
        cache.delete(key);
        return null;
    }

    return entry.value;
};

// Cleanup expired entries every 5 minutes
setInterval(
    () => {
        const now = Date.now();

        for (const [key, entry] of cache.entries()) {
            if (now > entry.expiry) {
                cache.delete(key);
            }
        }
    },
    5 * 60 * 1000,
);

module.exports = { setCache, getCache };
