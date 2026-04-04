// utils/buildQuery.js

exports.buildQuery = (query) => {
    const {
        q,
        cuisine,
        maxTime,
        diet,
        includeIngredients,
        excludeIngredients,
        page = 1,
    } = query;

    const params = {
        query: q?.trim() || "recipe",
        number: 10,
        offset: (Number(page) - 1) * 10,
    };

    // ✅ ONLY add if valid (IMPORTANT)
    if (cuisine) params.cuisine = cuisine;

    if (maxTime) params.maxReadyTime = maxTime;

    if (diet && diet !== "") params.diet = diet;

    if (includeIngredients && includeIngredients !== "")
        params.includeIngredients = includeIngredients;

    if (excludeIngredients && excludeIngredients !== "")
        params.excludeIngredients = excludeIngredients;

    return params;
};
