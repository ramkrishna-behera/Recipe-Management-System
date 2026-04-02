import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { searchRecipes } from "../api/recipe";

const Recipes = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    // 🔍 Query from URL
    const query = searchParams.get("q");

    // 🔄 Local input (for typing)
    const [input, setInput] = useState("");

    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);

    // ✅ Fetch recipes when URL query changes
    useEffect(() => {
        if (!query) return;

        const fetchRecipes = async () => {
            try {
                setLoading(true);
                const res = await searchRecipes(query);
                setRecipes(res.data);
            } catch (error) {
                console.error("Error fetching recipes:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchRecipes();
    }, [query]);

    // 🔍 Handle search from this page
    const handleSearch = () => {
        if (!input.trim()) return;

        navigate(`/recipes?q=${input}`);
    };

    return (
        <div className="p-6 max-w-5xl mx-auto">
            {/* Heading */}
            <h2 className="text-2xl font-bold mb-4">
                {query ? `Results for "${query}"` : "Search Recipes"}
            </h2>

            {/* 🔍 Search Bar */}
            <div className="flex gap-2 mb-6">
                <input
                    type="text"
                    placeholder="Search recipes..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="border p-2 flex-1 rounded"
                />
                <button
                    onClick={handleSearch}
                    className="bg-black text-white px-4 rounded"
                >
                    Search
                </button>
            </div>

            {/* ⏳ Loading */}
            {loading && <p>Loading...</p>}

            {/* ❌ No results */}
            {!loading && recipes.length === 0 && query && (
                <p>No recipes found.</p>
            )}

            {/* 🍽️ Results */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recipes.map((recipe) => (
                    <div
                        key={recipe.id}
                        onClick={() => navigate(`/recipes/${recipe.id}`)}
                        className="border rounded p-4 shadow hover:shadow-lg transition cursor-pointer"
                    >
                        <img
                            src={recipe.image}
                            alt={recipe.title}
                            className="w-full h-40 object-cover rounded mb-2"
                        />

                        <h3 className="font-semibold text-lg mb-1">
                            {recipe.title}
                        </h3>

                        <p className="text-sm text-gray-600">
                            ⏱ {recipe.readyInMinutes} mins | 🍽{" "}
                            {recipe.servings} servings
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Recipes;
