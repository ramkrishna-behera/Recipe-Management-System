const express = require("express");
const router = express.Router();

const { searchRecipes } = require("../controllers/recipeController");
const { getRecipeDetails } = require("../controllers/recipeController");

router.get("/search", searchRecipes);
router.get("/:id", getRecipeDetails);

module.exports = router;
