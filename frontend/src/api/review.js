import axios from "axios";

const API = axios.create({
    baseURL: "http://localhost:5000/api",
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
