import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api",
});

export const searchRecipes = (params) => API.get("/recipes/search", { params });

export const getRecipeDetails = (id) => API.get(`/recipes/${id}`);

export const getPersonalizedRecipes = (token) =>
    API.get("/recipes/personalized", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
