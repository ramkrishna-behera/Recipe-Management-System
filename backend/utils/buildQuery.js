// Build Spoonacular query params from request
exports.buildQuery = (query) => {
    const {
        q,
        cuisine,
        diet,
        mealType,
        maxTime,
        includeIngredients,
        excludeIngredients,
    } = query;

    const params = {};

    if (q) params.query = q;

    if (cuisine) params.cuisine = cuisine;

    if (diet) params.diet = diet;

    // Spoonacular uses "type" instead of mealType
    if (mealType) params.type = mealType;

    if (maxTime) params.maxReadyTime = Number(maxTime);

    if (includeIngredients) {
        params.includeIngredients = includeIngredients;
    }

    if (excludeIngredients) {
        params.excludeIngredients = excludeIngredients;
    }

    // limit results
    params.number = 20;

    return params;
};
