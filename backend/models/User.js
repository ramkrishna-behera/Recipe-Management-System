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

        dietaryPreferences: [String],
        allergies: [String],

        skillLevel: {
            type: String,
            enum: ["beginner", "intermediate", "expert"],
            default: "beginner",
        },

        ingredientPreferences: [String],
        avoidIngredients: [String],
    },
    { timestamps: true },
);

module.exports = mongoose.model("User", userSchema);
