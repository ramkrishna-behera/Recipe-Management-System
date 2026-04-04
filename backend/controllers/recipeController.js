const mongoose = require("mongoose");
const Recipe = require("../models/Recipe");
// PERSONALIZED RECIPE RECOMMENDATIONS
exports.getPersonalizedRecipes = async (req, res) => {
    try {
        const user = req.user;

        let query = {};

        // Avoid ingredients
        if (user.avoidIngredients && user.avoidIngredients.length > 0) {
            query.ingredients = {
                $nin: user.avoidIngredients.map((i) => new RegExp(i, "i")),
            };
        }

        // Prefer ingredients (boost matching)
        if (
            user.ingredientPreferences &&
            user.ingredientPreferences.length > 0
        ) {
            query.$or = user.ingredientPreferences.map((i) => ({
                ingredients: { $regex: i, $options: "i" },
            }));
        }

        // Dietary preferences (tags match)
        if (user.dietaryPreferences && user.dietaryPreferences.length > 0) {
            query.tags = {
                $in: user.dietaryPreferences.map((i) => new RegExp(i, "i")),
            };
        }

        const recipes = await Recipe.find(query).limit(20);

        res.json(recipes);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

// SEARCH RECIPES
exports.searchRecipes = async (req, res) => {
    try {
        const { q, maxTime } = req.query;

        const includeIngredients = req.query.includeIngredients
            ? req.query.includeIngredients.split(",")
            : [];

        const excludeIngredients = req.query.excludeIngredients
            ? req.query.excludeIngredients.split(",")
            : [];

        let query = {};

        // Search in title and ingredients
        if (q) {
            query.$or = [
                { title: { $regex: q, $options: "i" } },
                { ingredients: { $regex: q, $options: "i" } },
            ];
        }

        // Cooking time filter
        if (maxTime) {
            query.cookingTime = { $lte: Number(maxTime) };
        }

        // Ingredient include/exclude filter
        if (includeIngredients.length > 0 || excludeIngredients.length > 0) {
            query.ingredients = {};

            if (includeIngredients.length > 0) {
                query.ingredients.$all = includeIngredients.map(
                    (i) => new RegExp(i, "i"),
                );
            }

            if (excludeIngredients.length > 0) {
                query.ingredients.$nin = excludeIngredients.map(
                    (i) => new RegExp(i, "i"),
                );
            }
        }

        const recipes = await Recipe.find(query).limit(20);

        res.json(recipes);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

// GET SINGLE RECIPE
exports.getRecipeDetails = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({ message: "Invalid recipe ID" });
        }

        const recipe = await Recipe.findById(id);

        if (!recipe) {
            return res.status(404).json({ message: "Recipe not found" });
        }

        res.json(recipe);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};

// ADD REVIEW
exports.addReview = async (req, res) => {
    try {
        const { rating, review } = req.body;

        const recipe = await Recipe.findById(req.params.id);

        if (!recipe) {
            return res.status(404).json({ message: "Recipe not found" });
        }

        const alreadyReviewed = recipe.ratings.find(
            (r) => r.user.toString() === req.user.id,
        );

        if (alreadyReviewed) {
            return res.status(400).json({ message: "Already reviewed" });
        }

        const newReview = {
            user: req.user.id,
            rating: Number(rating),
            review,
        };

        recipe.ratings.push(newReview);

        recipe.averageRating =
            recipe.ratings.reduce((acc, r) => acc + r.rating, 0) /
            recipe.ratings.length;

        await recipe.save();

        res.json({ message: "Review added" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: error.message });
    }
};
