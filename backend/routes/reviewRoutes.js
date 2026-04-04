const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { apiLimiter } = require("../middleware/rateLimiter");

const {
    addReview,
    getReviewsByRecipe,
} = require("../controllers/reviewController");

// Add review (protected)
router.post("/:id", apiLimiter, protect, addReview);

// Get reviews (public)
router.get("/:id", apiLimiter, getReviewsByRecipe);

module.exports = router;
