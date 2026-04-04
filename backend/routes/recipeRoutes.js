const express = require("express");
const router = express.Router();

const recipeController = require("../controllers/recipeController");
const protect = require("../middleware/authMiddleware");

// SEARCH
router.get("/search", recipeController.searchRecipes);

// ADD REVIEW
router.post("/:id/review", protect, recipeController.addReview);

// PERSONALIZED RECOMMENDATIONS
router.get("/personalized", protect, recipeController.getPersonalizedRecipes);

// GET SINGLE (must be last)
router.get("/:id", recipeController.getRecipeDetails);

module.exports = router;
