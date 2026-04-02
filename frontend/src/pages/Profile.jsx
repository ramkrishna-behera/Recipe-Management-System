import { useEffect, useState } from "react";
import axios from "axios";

const Profile = () => {
    const token = localStorage.getItem("token");

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        dietaryPreferences: [],
        allergies: [],
        skillLevel: "",
        ingredientPreferences: [],
        avoidIngredients: [],
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Separate inputs for each field
    const [inputs, setInputs] = useState({
        dietaryPreferences: "",
        allergies: "",
        ingredientPreferences: "",
        avoidIngredients: "",
    });

    // Fetch Profile
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await axios.get(
                    "http://localhost:5000/api/user/profile",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    },
                );

                setProfile({
                    name: res.data.name || "",
                    email: res.data.email || "",
                    dietaryPreferences: res.data.dietaryPreferences || [],
                    allergies: res.data.allergies || [],
                    skillLevel: res.data.skillLevel || "",
                    ingredientPreferences: res.data.ingredientPreferences || [],
                    avoidIngredients: res.data.avoidIngredients || [],
                });
            } catch (error) {
                console.error("Error fetching profile", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, []);

    //  Add Tag
    const addTag = (field) => {
        const value = inputs[field].trim();
        if (!value) return;

        setProfile({
            ...profile,
            [field]: [...profile[field], value],
        });

        setInputs({ ...inputs, [field]: "" });
    };

    // Remove Tag
    const removeTag = (field, index) => {
        const updated = profile[field].filter((_, i) => i !== index);

        setProfile({
            ...profile,
            [field]: updated,
        });
    };

    // Save Profile
    const handleSave = async () => {
        try {
            setSaving(true);

            const res = await axios.put(
                "http://localhost:5000/api/user/profile",
                profile,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                },
            );

            setProfile(res.data.user);

            alert("Profile updated ");
        } catch (error) {
            console.error(error);
            alert("Failed to update profile ");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <p className="text-center mt-10">Loading...</p>;

    return (
        <div className="max-w-2xl mx-auto p-6">
            <h2 className="text-2xl font-bold mb-6">Profile</h2>

            {/* Basic Info */}
            <div className="mb-6">
                <h3 className="text-lg font-semibold mb-2">Basic Info</h3>

                <input
                    type="text"
                    value={profile.name}
                    onChange={(e) =>
                        setProfile({ ...profile, name: e.target.value })
                    }
                    className="w-full border p-2 rounded mb-3"
                    placeholder="Name"
                />

                <input
                    type="email"
                    value={profile.email}
                    disabled
                    className="w-full border p-2 rounded bg-gray-100"
                />
            </div>

            {/* Tags */}
            {[
                { label: "Dietary Preferences", key: "dietaryPreferences" },
                { label: "Allergies", key: "allergies" },
                {
                    label: "Ingredient Preferences",
                    key: "ingredientPreferences",
                },
                { label: "Avoid Ingredients", key: "avoidIngredients" },
            ].map(({ label, key }) => (
                <div className="mb-6" key={key}>
                    <h3 className="font-semibold mb-2">{label}</h3>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-2">
                        {profile[key].map((item, index) => (
                            <span
                                key={index}
                                className="px-3 py-1 bg-gray-200 rounded flex items-center gap-2"
                            >
                                {item}
                                <button
                                    onClick={() => removeTag(key, index)}
                                    className="text-sm"
                                >
                                    ✕
                                </button>
                            </span>
                        ))}
                    </div>

                    {/* Input */}
                    <div className="flex gap-2">
                        <input
                            value={inputs[key]}
                            onChange={(e) =>
                                setInputs({
                                    ...inputs,
                                    [key]: e.target.value,
                                })
                            }
                            className="border p-2 flex-1"
                            placeholder={`Add ${label}`}
                        />
                        <button
                            onClick={() => addTag(key)}
                            className="bg-black text-white px-3 rounded"
                        >
                            Add
                        </button>
                    </div>
                </div>
            ))}

            {/* Skill Level */}
            <div className="mb-6">
                <h3 className="font-semibold mb-2">Skill Level</h3>

                <select
                    value={profile.skillLevel}
                    onChange={(e) =>
                        setProfile({
                            ...profile,
                            skillLevel: e.target.value,
                        })
                    }
                    className="border p-2 w-full"
                >
                    <option value="">Select</option>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="expert">Expert</option>
                </select>
            </div>

            {/* Save Button */}
            <button
                onClick={handleSave}
                disabled={saving}
                className="bg-green-600 text-white px-4 py-2 rounded w-full"
            >
                {saving ? "Saving..." : "Save Profile"}
            </button>
        </div>
    );
};

export default Profile;
