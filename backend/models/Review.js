const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
    {
        recipeId: {
            type: Number, // Spoonacular recipe ID
            required: true,
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },

        rating: {
            type: Number,
            required: true,
            min: 1,
            max: 5,
        },

        review: {
            type: String,
        },
    },
    { timestamps: true },
);

// Prevent duplicate review per user per recipe
reviewSchema.index({ recipeId: 1, user: 1 }, { unique: true });

module.exports = mongoose.model("Review", reviewSchema);
