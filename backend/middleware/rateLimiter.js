const rateLimit = require("express-rate-limit");

// Strict limiter (auth)
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 20,
    message: "Too many requests. Try again later.",
});

// General limiter (recipes)
const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
});

module.exports = { authLimiter, apiLimiter };
