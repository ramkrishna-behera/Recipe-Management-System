import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api", // adjust if needed
});

// Signup API
export const signupUser = (data) => API.post("/auth/signup", data);
// Login API
export const loginUser = (data) => API.post("/auth/login", data);
// Search Recipes API
