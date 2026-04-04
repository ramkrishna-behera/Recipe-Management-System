const spoonacularAPI = require("../config/spoonacular");
const { getCache, setCache } = require("../config/cache");

// Fetch recipes with caching
exports.fetchRecipes = async (params) => {
    const cacheKey = `recipes:${JSON.stringify(params)}`;

    // Try cache first
    const cached = await getCache(cacheKey);
    if (cached) return cached;

    // Call Spoonacular API
    const response = await spoonacularAPI.get("/recipes/complexSearch", {
        params: {
            ...params,
            addRecipeInformation: true, // includes instructions, etc
            fillIngredients: true,
        },
    });

    const data = response.data;

    // Store in cache (10 min)
    await setCache(cacheKey, data, 600);
    console.log("Calling Spoonacular API...");
    return data;
};

// Fetch single recipe details
exports.fetchRecipeById = async (id) => {
    const cacheKey = `recipe:${id}`;

    const cached = await getCache(cacheKey);
    if (cached) return cached;

    const response = await spoonacularAPI.get(`/recipes/${id}/information`);

    const data = response.data;

    await setCache(cacheKey, data, 600);

    return data;
};
