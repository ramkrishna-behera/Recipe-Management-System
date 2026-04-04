import { useState } from "react";

const Filters = ({ filters, setFilters, personalized, setPersonalized }) => {
    const [inputs, setInputs] = useState({
        diet: "",
        includeIngredients: "",
        excludeIngredients: "",
    });

    // ✅ Add tag (URL-compatible)
    const addTag = (field) => {
        const value = inputs[field].trim();
        if (!value) return;

        const updated = [...filters[field], value];

        setFilters({
            [field]: updated.join(","), // 🔥 IMPORTANT
        });

        setInputs((prev) => ({
            ...prev,
            [field]: "",
        }));

        if (personalized) setPersonalized(false);
    };

    // ✅ Remove tag (URL-compatible)
    const removeTag = (field, index) => {
        const updated = filters[field].filter((_, i) => i !== index);

        setFilters({
            [field]: updated.join(","), // 🔥 IMPORTANT
        });

        if (personalized) setPersonalized(false);
    };

    // ✅ Handle simple fields
    const handleChange = (field, value) => {
        setFilters({
            [field]: value,
        });

        if (personalized) setPersonalized(false);
    };

    return (
        <div className="border p-4 rounded mb-6 space-y-4">
            {/* 🔥 Personalization Toggle */}
            <div className="flex justify-between items-center">
                <p className="font-semibold">Personalized Recipes</p>

                <button
                    onClick={() => setPersonalized((p) => !p)}
                    className={`px-4 py-1 rounded ${
                        personalized ? "bg-green-600 text-white" : "bg-gray-300"
                    }`}
                >
                    {personalized ? "ON" : "OFF"}
                </button>
            </div>

            {/* ✅ Diet */}
            <div>
                <p className="font-semibold mb-1">Dietary Preferences</p>

                <div className="flex flex-wrap gap-2 mb-2">
                    {filters.diet.map((item, index) => (
                        <span
                            key={index}
                            className="px-3 py-1 bg-gray-200 rounded flex items-center gap-2"
                        >
                            {item}
                            <button
                                onClick={() => removeTag("diet", index)}
                                className="text-red-500"
                            >
                                ✕
                            </button>
                        </span>
                    ))}
                </div>

                <div className="flex gap-2">
                    <input
                        value={inputs.diet}
                        onChange={(e) =>
                            setInputs((prev) => ({
                                ...prev,
                                diet: e.target.value,
                            }))
                        }
                        className="border p-2 flex-1"
                        placeholder="Add diet"
                    />
                    <button
                        onClick={() => addTag("diet")}
                        className="bg-black text-white px-3 rounded"
                    >
                        Add
                    </button>
                </div>
            </div>

            {/* ✅ Include Ingredients */}
            <div>
                <p className="font-semibold mb-1">Include Ingredients</p>

                <div className="flex flex-wrap gap-2 mb-2">
                    {filters.includeIngredients.map((item, index) => (
                        <span
                            key={index}
                            className="px-3 py-1 bg-gray-200 rounded flex items-center gap-2"
                        >
                            {item}
                            <button
                                onClick={() =>
                                    removeTag("includeIngredients", index)
                                }
                                className="text-red-500"
                            >
                                ✕
                            </button>
                        </span>
                    ))}
                </div>

                <div className="flex gap-2">
                    <input
                        value={inputs.includeIngredients}
                        onChange={(e) =>
                            setInputs((prev) => ({
                                ...prev,
                                includeIngredients: e.target.value,
                            }))
                        }
                        className="border p-2 flex-1"
                        placeholder="Add ingredient"
                    />
                    <button
                        onClick={() => addTag("includeIngredients")}
                        className="bg-black text-white px-3 rounded"
                    >
                        Add
                    </button>
                </div>
            </div>

            {/* ✅ Exclude Ingredients */}
            <div>
                <p className="font-semibold mb-1">Avoid Ingredients</p>

                <div className="flex flex-wrap gap-2 mb-2">
                    {filters.excludeIngredients.map((item, index) => (
                        <span
                            key={index}
                            className="px-3 py-1 bg-gray-200 rounded flex items-center gap-2"
                        >
                            {item}
                            <button
                                onClick={() =>
                                    removeTag("excludeIngredients", index)
                                }
                                className="text-red-500"
                            >
                                ✕
                            </button>
                        </span>
                    ))}
                </div>

                <div className="flex gap-2">
                    <input
                        value={inputs.excludeIngredients}
                        onChange={(e) =>
                            setInputs((prev) => ({
                                ...prev,
                                excludeIngredients: e.target.value,
                            }))
                        }
                        className="border p-2 flex-1"
                        placeholder="Avoid ingredient"
                    />
                    <button
                        onClick={() => addTag("excludeIngredients")}
                        className="bg-black text-white px-3 rounded"
                    >
                        Add
                    </button>
                </div>
            </div>

            {/* ✅ Cuisine */}
            <div>
                <p className="font-semibold mb-1">Cuisine</p>
                <select
                    value={filters.cuisine}
                    onChange={(e) => handleChange("cuisine", e.target.value)}
                    className="border p-2 w-full"
                >
                    <option value="">Select</option>
                    <option value="indian">Indian</option>
                    <option value="italian">Italian</option>
                    <option value="chinese">Chinese</option>
                </select>
            </div>

            {/* ✅ Max Time */}
            <div>
                <p className="font-semibold mb-1">Max Time</p>
                <input
                    type="number"
                    value={filters.maxTime}
                    onChange={(e) => handleChange("maxTime", e.target.value)}
                    className="border p-2 w-full"
                    placeholder="Minutes"
                />
            </div>
        </div>
    );
};

export default Filters;
