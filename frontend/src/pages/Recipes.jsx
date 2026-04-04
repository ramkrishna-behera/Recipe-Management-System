import { useState, useEffect, useMemo, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { searchRecipes } from "../api/recipe";
import Filters from "../components/Filters";

const Recipes = () => {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    const user = JSON.parse(localStorage.getItem("user") || "null");

    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [input, setInput] = useState("");
    const [personalized, setPersonalized] = useState(false);
    const [page, setPage] = useState(1);

    // ✅ Prevent repeated personalization
    const hasAppliedPersonalization = useRef(false);

    // ✅ Filters from URL
    const filters = useMemo(() => {
        return {
            q: searchParams.get("q") || "",
            cuisine: searchParams.get("cuisine") || "",
            maxTime: searchParams.get("maxTime") || "",
            diet: searchParams.get("diet")?.split(",").filter(Boolean) || [],
            includeIngredients:
                searchParams
                    .get("includeIngredients")
                    ?.split(",")
                    .filter(Boolean) || [],
            excludeIngredients:
                searchParams
                    .get("excludeIngredients")
                    ?.split(",")
                    .filter(Boolean) || [],
        };
    }, [searchParams]);

    // ✅ Smart query builder
    const buildQueryFromUser = (user) => {
        if (!user) return "recipe";

        const parts = [];

        if (user.ingredientPreferences?.length) {
            parts.push(...user.ingredientPreferences);
        }

        if (user.dietaryPreferences?.length) {
            parts.push(...user.dietaryPreferences);
        }

        return parts.join(" ") || "recipe";
    };

    // 🔍 Fetch recipes
    useEffect(() => {
        const fetchRecipes = async () => {
            try {
                setLoading(true);

                const params = {
                    q: filters.q?.trim() || "recipe",
                    page,
                };

                if (filters.cuisine) params.cuisine = filters.cuisine;
                if (filters.maxTime) params.maxTime = filters.maxTime;
                if (filters.diet.length) params.diet = filters.diet.join(",");
                if (filters.includeIngredients.length)
                    params.includeIngredients =
                        filters.includeIngredients.join(",");
                if (filters.excludeIngredients.length)
                    params.excludeIngredients =
                        filters.excludeIngredients.join(",");

                console.log("API PARAMS:", params);

                const res = await searchRecipes(params);
                setRecipes(res.data || []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchRecipes();
    }, [filters, page]);

    // 🔁 Reset page on filter change
    useEffect(() => {
        setPage(1);
    }, [searchParams]);

    // 🔎 Search
    const handleSearch = () => {
        if (!input.trim()) return;

        setSearchParams((prev) => {
            const params = Object.fromEntries(prev.entries());
            return {
                ...params,
                q: input,
            };
        });
    };

    // 🔥 PERSONALIZATION (FINAL FIXED)
    useEffect(() => {
        if (!personalized) return;

        // ✅ prevent re-run
        if (hasAppliedPersonalization.current) return;

        if (!user) {
            alert("Please login for personalization");
            setPersonalized(false);
            return;
        }

        setSearchParams((prev) => {
            const params = Object.fromEntries(prev.entries());

            return {
                ...params,
                q: params.q || buildQueryFromUser(user),
                diet: (user.dietaryPreferences || []).join(","),
                includeIngredients: (user.ingredientPreferences || []).join(
                    ",",
                ),
                excludeIngredients: (user.avoidIngredients || []).join(","),
            };
        });

        hasAppliedPersonalization.current = true;
    }, [personalized, user, setSearchParams]);

    // 🔁 Reset ref when toggle OFF
    useEffect(() => {
        if (!personalized) {
            hasAppliedPersonalization.current = false;
        }
    }, [personalized]);

    // ✅ Update filters → URL
    const updateFilters = (updated) => {
        setSearchParams((prev) => {
            const params = Object.fromEntries(prev.entries());

            const newParams = {
                ...params,
                ...updated,
            };

            Object.keys(newParams).forEach((key) => {
                if (newParams[key] === "" || newParams[key]?.length === 0) {
                    delete newParams[key];
                }
            });

            return newParams;
        });

        // ✅ turn OFF personalization on manual edit
        if (personalized) {
            setPersonalized(false);
        }
    };

    return (
        <div className="p-6 max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">
                {filters.q ? `Results for "${filters.q}"` : "Search Recipes"}
            </h2>

            {/* Search */}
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

            {/* Filters */}
            <Filters
                filters={filters}
                setFilters={updateFilters}
                personalized={personalized}
                setPersonalized={setPersonalized}
            />

            {loading && <p>Loading...</p>}
            {!loading && recipes.length === 0 && <p>No recipes found.</p>}

            {/* Results */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {recipes.map((recipe) => (
                    <div
                        key={recipe.id}
                        onClick={() => navigate(`/recipes/${recipe.id}`)}
                        className="border rounded p-4 shadow hover:shadow-lg cursor-pointer"
                    >
                        <img
                            src={recipe.image}
                            alt={recipe.title}
                            className="w-full h-40 object-cover rounded mb-2"
                        />

                        <h3 className="font-semibold text-lg">
                            {recipe.title}
                        </h3>

                        <p className="text-sm text-gray-600">
                            ⏱ {recipe.readyInMinutes} mins
                        </p>
                    </div>
                ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center gap-4 mt-6">
                <button
                    onClick={() => setPage((p) => Math.max(p - 1, 1))}
                    disabled={page === 1}
                >
                    Prev
                </button>

                <span>Page {page}</span>

                <button onClick={() => setPage((p) => p + 1)}>Next</button>
            </div>
        </div>
    );
};

export default Recipes;
