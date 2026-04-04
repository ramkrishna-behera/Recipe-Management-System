import { useState, useEffect } from "react";

const Filters = ({
    query,
    diet,
    time,
    cuisine,
    includeIngredients,
    excludeIngredients,
    navigate,
}) => {
    const [personalized, setPersonalized] = useState(false);

    const user = JSON.parse(localStorage.getItem("user") || "null");

    // 🔥 Personalization logic
    useEffect(() => {
        if (!personalized || !user) return;

        const userDiet = user.dietaryPreferences?.[0] || "";
        const include = user.ingredientPreferences?.join(",") || "";
        const exclude = user.avoidIngredients?.join(",") || "";

        navigate(
            `/recipes?q=${query}&diet=${userDiet}&time=${time}&cuisine=${cuisine}&includeIngredients=${include}&excludeIngredients=${exclude}`,
        );
    }, [personalized]);

    return (
        <div className="border p-4 rounded mb-6 space-y-4">
            {/* 🔥 Toggle */}
            <div className="flex justify-between items-center">
                <p className="font-semibold">Personalized Recipes</p>

                <button
                    onClick={() => setPersonalized(!personalized)}
                    className={`px-4 py-1 rounded ${
                        personalized ? "bg-green-600 text-white" : "bg-gray-300"
                    }`}
                >
                    {personalized ? "ON" : "OFF"}
                </button>
            </div>

            {/* Filters */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {/* Diet */}
                <select
                    value={diet}
                    onChange={(e) =>
                        navigate(
                            `/recipes?q=${query}&diet=${e.target.value}&time=${time}&cuisine=${cuisine}&includeIngredients=${includeIngredients.join(",")}&excludeIngredients=${excludeIngredients.join(",")}`,
                        )
                    }
                    className="border p-2"
                >
                    <option value="">Diet</option>
                    <option value="vegetarian">Vegetarian</option>
                    <option value="vegan">Vegan</option>
                    <option value="gluten-free">Gluten Free</option>
                </select>

                {/* Time */}
                <input
                    type="number"
                    placeholder="Max time (min)"
                    value={time}
                    onChange={(e) =>
                        navigate(
                            `/recipes?q=${query}&diet=${diet}&time=${e.target.value}&cuisine=${cuisine}&includeIngredients=${includeIngredients.join(",")}&excludeIngredients=${excludeIngredients.join(",")}`,
                        )
                    }
                    className="border p-2"
                />

                {/* Cuisine */}
                <select
                    value={cuisine}
                    onChange={(e) =>
                        navigate(
                            `/recipes?q=${query}&diet=${diet}&time=${time}&cuisine=${e.target.value}&includeIngredients=${includeIngredients.join(",")}&excludeIngredients=${excludeIngredients.join(",")}`,
                        )
                    }
                    className="border p-2"
                >
                    <option value="">Cuisine</option>
                    <option value="indian">Indian</option>
                    <option value="italian">Italian</option>
                    <option value="chinese">Chinese</option>
                </select>
            </div>
        </div>
    );
};

export default Filters;
