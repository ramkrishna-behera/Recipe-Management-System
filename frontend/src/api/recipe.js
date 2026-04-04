import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

const API = axios.create({
    baseURL: API_BASE_URL,
});

export const searchRecipes = (params) => API.get("/recipes/search", { params });

export const getRecipeDetails = (id) => API.get(`/recipes/${id}`);

export const getPersonalizedRecipes = (token) =>
    API.get("/recipes/personalized", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
