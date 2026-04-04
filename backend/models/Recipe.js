const mongoose = require("mongoose");

const ratingSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        },
        rating: {
            type: Number,
            required: true,
            min: 1,
            max: 5,
        },
        review: String,
    },
    { timestamps: true },
);

const recipeSchema = new mongoose.Schema(
    {
        title: String,
        ingredients: [String],
        instructions: String,
        cookingTime: Number,
        tags: [String],

        // ⭐ NEW
        ratings: [ratingSchema],

        averageRating: {
            type: Number,
            default: 0,
        },
    },
    { timestamps: true },
);

module.exports = mongoose.model("Recipe", recipeSchema);
