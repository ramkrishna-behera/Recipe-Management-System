import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api",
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
