import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

const API = axios.create({
    baseURL: API_BASE_URL,
});

// Signup API
export const signupUser = (data) => API.post("/auth/signup", data);
// Login API
export const loginUser = (data) => API.post("/auth/login", data);
// Search Recipes API
