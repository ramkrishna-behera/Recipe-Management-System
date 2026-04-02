const {
    searchRecipes,
    getRecipeDetails,
} = require("../services/spoonacularService");

// GET /api/recipes/search?q=pasta
exports.searchRecipes = async (req, res) => {
    try {
        const { q } = req.query;

        if (!q) {
            return res.status(400).json({ message: "Query is required" });
        }

        const recipes = await searchRecipes(q);

        res.json(recipes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET /api/recipes/:id
exports.getRecipeDetails = async (req, res) => {
    try {
        const { id } = req.params;

        const recipe = await getRecipeDetails(id);

        res.json(recipe);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
