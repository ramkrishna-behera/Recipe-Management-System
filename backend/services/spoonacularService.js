const axios = require("axios");

const BASE_URL = "https://api.spoonacular.com/recipes";

// 🔍 Search Recipes
const searchRecipes = async (query) => {
    try {
        const response = await axios.get(`${BASE_URL}/complexSearch`, {
            params: {
                apiKey: process.env.SPOONACULAR_API_KEY,
                query,
                number: 10, // limit results
                addRecipeInformation: true,
            },
        });

        // Clean response (important)
        return response.data.results.map((recipe) => ({
            id: recipe.id,
            title: recipe.title,
            image: recipe.image,
            readyInMinutes: recipe.readyInMinutes,
            servings: recipe.servings,
        }));
    } catch (error) {
        console.error("Spoonacular Error:", error.message);
        throw new Error("Failed to fetch recipes");
    }
};

const getRecipeDetails = async (id) => {
    try {
        const response = await axios.get(`${BASE_URL}/${id}/information`, {
            params: {
                apiKey: process.env.SPOONACULAR_API_KEY,
            },
        });

        const r = response.data;

        return {
            id: r.id,
            title: r.title,
            image: r.image,
            readyInMinutes: r.readyInMinutes,
            servings: r.servings,
            summary: r.summary,
            instructions: r.instructions,
            ingredients: r.extendedIngredients.map((ing) => ing.original),
        };
    } catch (error) {
        console.error("Details Error:", error.message);
        throw new Error("Failed to fetch recipe details");
    }
};

module.exports = {
    searchRecipes,
    getRecipeDetails,
};
