import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

const API = axios.create({
    baseURL: API_BASE_URL,
});

export const getProfile = (token) =>
    API.get("/user/profile", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

export const updateProfile = (data, token) =>
    API.put("/user/profile", data, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });
