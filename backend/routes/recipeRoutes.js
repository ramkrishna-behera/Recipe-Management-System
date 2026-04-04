const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const { apiLimiter } = require("../middleware/rateLimiter");

const {
    searchRecipes,
    getRecipeDetails,
    getPersonalizedRecipes,
} = require("../controllers/recipeController");

// Public search
router.get("/search", apiLimiter, searchRecipes);

// Single recipe
router.get("/:id", apiLimiter, getRecipeDetails);

// Personalized (requires login)
router.get("/personalized", protect, apiLimiter, getPersonalizedRecipes);

module.exports = router;
