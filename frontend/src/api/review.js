import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";

const API = axios.create({
    baseURL: API_BASE_URL,
});

export const getReviews = (id) => API.get(`/reviews/${id}`);

export const addReview = (id, data, token) =>
    API.post(`/reviews/${id}`, data, {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

export const updateReview = (id, data, token) =>
    API.put(`/reviews/${id}`, data, {
        headers: { Authorization: `Bearer ${token}` },
    });

export const deleteReview = (id, token) =>
    API.delete(`/reviews/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
    });
