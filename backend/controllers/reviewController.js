const Review = require("../models/Review");

// Add review
exports.addReview = async (req, res) => {
    try {
        const recipeId = Number(req.params.id);
        const { rating, review } = req.body;

        if (!rating) {
            return res.status(400).json({
                message: "Rating is required",
            });
        }

        const newReview = await Review.create({
            recipeId,
            user: req.user._id,
            rating,
            review,
        });

        res.status(201).json({
            message: "Review added",
            review: newReview,
        });
    } catch (error) {
        // duplicate review case
        if (error.code === 11000) {
            return res.status(400).json({
                message: "You already reviewed this recipe",
            });
        }

        res.status(500).json({
            message: "Server error",
        });
    }
};

// Get reviews for a recipe
exports.getReviewsByRecipe = async (req, res) => {
    try {
        const recipeId = Number(req.params.id);

        const reviews = await Review.find({ recipeId })
            .populate("user", "name avatar")
            .sort({ createdAt: -1 });

        // calculate average
        const avgRating =
            reviews.length > 0
                ? reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
                : 0;

        res.json({
            totalReviews: reviews.length,
            averageRating: avgRating,
            reviews,
        });
    } catch (error) {
        res.status(500).json({
            message: "Server error",
        });
    }
};
