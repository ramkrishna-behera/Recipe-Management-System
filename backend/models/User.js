const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },

        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
        },

        password: {
            type: String,
            required: true,
            minlength: 6,
        },

        avatar: {
            type: String,
            default:
                "https://st3.depositphotos.com/11742109/36001/v/450/depositphotos_360013274-stock-illustration-anonymous-gender-neutral-face-avatar.jpg",
        },

        // personalization dietary preferences, allergies, skill level, ingredient preferences
        dietaryPreferences: [{ type: String }],
        allergies: [{ type: String }],
        skillLevel: {
            type: String,
            enum: ["beginner", "intermediate", "expert"],
        },
        ingredientPreferences: [{ type: String }],
        avoidIngredients: [{ type: String }],
    },
    {
        timestamps: true,
    },
);

module.exports = mongoose.model("User", userSchema);
