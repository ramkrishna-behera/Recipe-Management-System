import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getRecipeDetails } from "../api/recipe";

const RecipeDetails = () => {
    const { id } = useParams();

    const [recipe, setRecipe] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const res = await getRecipeDetails(id);
                setRecipe(res.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [id]);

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
                ⏱ {recipe.readyInMinutes} mins | 🍽 {recipe.servings} servings
            </p>

            {/* Summary */}
            <div
                className="mb-4 text-gray-700"
                dangerouslySetInnerHTML={{ __html: recipe.summary }}
            />

            {/* Ingredients */}
            <h2 className="text-xl font-semibold mt-4 mb-2">Ingredients</h2>
            <ul className="list-disc pl-6">
                {recipe.ingredients.map((ing, index) => (
                    <li key={index}>{ing}</li>
                ))}
            </ul>

            {/* Instructions */}
            <h2 className="text-xl font-semibold mt-4 mb-2">Instructions</h2>
            <div
                dangerouslySetInnerHTML={{ __html: recipe.instructions }}
                className="text-gray-700"
            />
        </div>
    );
};

export default RecipeDetails;
