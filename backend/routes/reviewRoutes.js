const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { apiLimiter } = require("../middleware/rateLimiter");

const {
    addReview,
    getReviewsByRecipe,
    updateReview,
    deleteReview,
} = require("../controllers/reviewController");

// Add review (protected)
router.post("/:id", apiLimiter, protect, addReview);

// Get reviews (public)
router.get("/:id", apiLimiter, getReviewsByRecipe);

// Update review route
router.put("/:id", protect, updateReview);

// Delete review route
router.delete("/:id", protect, deleteReview);

module.exports = router;
