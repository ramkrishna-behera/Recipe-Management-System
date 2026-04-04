const { buildQuery } = require("../utils/buildQuery");
const {
    fetchRecipes,
    fetchRecipeById,
} = require("../services/spoonacularService");

// Search recipes
exports.searchRecipes = async (req, res) => {
    try {
        const params = buildQuery(req.query);

        console.log("FINAL PARAMS TO SPOONACULAR:", params); // ✅ DEBUG

        const data = await fetchRecipes(params);

        res.json(data.results || []);
    } catch (error) {
        console.error(
            "Spoonacular ERROR:",
            error.response?.data || error.message,
        );

        res.status(500).json({
            message: "Failed to fetch recipes",
            error: error.response?.data || error.message,
        });
    }
};

// Get single recipe
const Review = require("../models/Review");

exports.getRecipeDetails = async (req, res) => {
    try {
        const recipeId = Number(req.params.id);

        if (isNaN(recipeId)) {
            return res.status(400).json({ message: "Invalid recipe ID" });
        }

        const recipe = await fetchRecipeById(recipeId);

        const reviews = await Review.find({ recipeId })
            .populate("user", "name avatar")
            .sort({ createdAt: -1 });

        const total = reviews.reduce((sum, r) => sum + r.rating, 0);
        const avgRating = reviews.length ? total / reviews.length : 0;

        res.json({
            ...recipe,
            reviews,
            averageRating: avgRating,
            totalReviews: reviews.length,
        });
    } catch (error) {
        console.error("Recipe Details Error:", error.message);

        res.status(500).json({
            message: "Failed to fetch recipe details",
        });
    }
};

// Personalized recommendations
exports.getPersonalizedRecipes = async (req, res) => {
    try {
        const user = req.user;

        const params = {
            number: 20,
        };

        // apply user preferences
        if (user.dietaryPreferences?.length) {
            params.diet = user.dietaryPreferences.join(",");
        }

        if (user.ingredientPreferences?.length) {
            params.includeIngredients = user.ingredientPreferences.join(",");
        }

        if (user.avoidIngredients?.length) {
            params.excludeIngredients = user.avoidIngredients.join(",");
        }

        const data = await fetchRecipes(params);

        res.json(data.results);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch personalized recipes",
        });
    }
};
