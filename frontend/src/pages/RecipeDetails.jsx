import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRecipeDetails } from "../api/recipe";
import {
    getReviews,
    addReview,
    updateReview,
    deleteReview,
} from "../api/review";

const RecipeDetails = () => {
    const { id } = useParams();

    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    const [recipe, setRecipe] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [avgRating, setAvgRating] = useState(0);

    const [loading, setLoading] = useState(true);

    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");

    const [editingId, setEditingId] = useState(null);
    const [editRating, setEditRating] = useState(5);
    const [editComment, setEditComment] = useState("");

    const [error, setError] = useState("");

    // Fetch data
    const fetchAll = async () => {
        try {
            const [recipeRes, reviewRes] = await Promise.all([
                getRecipeDetails(id),
                getReviews(id),
            ]);

            setRecipe(recipeRes.data);
            setReviews(reviewRes.data.reviews || []);
            setAvgRating(reviewRes.data.averageRating || 0);
        } catch (err) {
            console.error(err);
            setError("Failed to load data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAll();
    }, [id]);

    // Add review
    const handleAdd = async (e) => {
        e.preventDefault();

        if (!token) {
            setError("Please login to add a review");
            return;
        }

        try {
            await addReview(id, { rating, review: comment }, token);
            setComment("");
            fetchAll();
        } catch (err) {
            alert(err.response?.data?.message || "Error");
        }
    };

    // Start editing
    const startEdit = (r) => {
        setEditingId(r._id);
        setEditRating(r.rating);
        setEditComment(r.review);
    };

    // Update review
    const handleUpdate = async (reviewId) => {
        try {
            await updateReview(
                reviewId,
                { rating: editRating, review: editComment },
                token,
            );
            setEditingId(null);
            fetchAll();
        } catch (err) {
            alert(err.response?.data?.message || "Error updating");
        }
    };

    // Delete review
    const handleDelete = async (reviewId) => {
        if (!window.confirm("Delete this review?")) return;

        try {
            await deleteReview(reviewId, token);
            fetchAll();
        } catch (err) {
            alert(err.response?.data?.message || "Error deleting");
        }
    };

    if (loading) return <p className="text-center mt-10">Loading...</p>;
    if (!recipe) return <p>No recipe found</p>;

    return (
        <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold mb-4">{recipe.title}</h1>

            <img
                src={recipe.image}
                alt={recipe.title}
                className="w-full h-80 object-cover rounded mb-4"
            />

            <p className="mb-2">
                ⏱ {recipe.readyInMinutes} mins | 🍽 {recipe.servings}
            </p>

            <p className="mb-4 font-semibold">
                ⭐ {avgRating.toFixed(1)} / 5 ({reviews.length} reviews)
            </p>

            {/* Ingredients */}
            <h2 className="text-xl font-semibold mt-4 mb-2">Ingredients</h2>
            <ul className="list-disc pl-6">
                {recipe.extendedIngredients?.map((ing, i) => (
                    <li key={i}>{ing.original}</li>
                ))}
            </ul>

            {/* Add Review */}
            <div className="mt-6 border-t pt-4">
                <h2 className="text-lg font-semibold mb-2">Add Review</h2>

                {error && <p className="text-red-500">{error}</p>}

                <form onSubmit={handleAdd} className="space-y-2">
                    <select
                        value={rating}
                        onChange={(e) => setRating(Number(e.target.value))}
                        className="border p-2 w-full"
                    >
                        {[5, 4, 3, 2, 1].map((r) => (
                            <option key={r}>{r}</option>
                        ))}
                    </select>

                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="border p-2 w-full"
                        placeholder="Write review..."
                    />

                    <button className="bg-black text-white px-4 py-2 rounded">
                        Submit
                    </button>
                </form>
            </div>

            {/* Reviews */}
            <div className="mt-6">
                <h2 className="text-lg font-semibold mb-3">Reviews</h2>

                {reviews.map((r) => {
                    const isOwner = user?.id === r.user?._id;

                    return (
                        <div key={r._id} className="border p-3 rounded mb-2">
                            <p className="font-semibold">
                                ⭐ {r.rating} — {r.user?.name}
                            </p>

                            {/* EDIT MODE */}
                            {editingId === r._id ? (
                                <>
                                    <select
                                        value={editRating}
                                        onChange={(e) =>
                                            setEditRating(
                                                Number(e.target.value),
                                            )
                                        }
                                        className="border p-1 w-full mt-2"
                                    >
                                        {[5, 4, 3, 2, 1].map((n) => (
                                            <option key={n}>{n}</option>
                                        ))}
                                    </select>

                                    <textarea
                                        value={editComment}
                                        onChange={(e) =>
                                            setEditComment(e.target.value)
                                        }
                                        className="border p-1 w-full mt-2"
                                    />

                                    <div className="flex gap-2 mt-2">
                                        <button
                                            onClick={() => handleUpdate(r._id)}
                                            className="bg-green-600 text-white px-3 py-1 rounded"
                                        >
                                            Save
                                        </button>

                                        <button
                                            onClick={() => setEditingId(null)}
                                            className="bg-gray-400 px-3 py-1 rounded"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </>
                            ) : (
                                <p className="text-sm text-gray-600">
                                    {r.review}
                                </p>
                            )}

                            {/* ACTIONS */}
                            {isOwner && editingId !== r._id && (
                                <div className="flex gap-3 mt-2 text-sm">
                                    <button
                                        onClick={() => startEdit(r)}
                                        className="text-blue-600"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(r._id)}
                                        className="text-red-600"
                                    >
                                        Delete
                                    </button>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default RecipeDetails;
