import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api",
});

export const searchRecipes = (query) => API.get(`/recipes/search?q=${query}`);

export const getRecipeDetails = (id) => API.get(`/recipes/${id}`);
