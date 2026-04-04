const Review = require("../models/Review");

// Add review
exports.addReview = async (req, res) => {
    try {
        const recipeId = Number(req.params.id);

        // Validate recipeId
        if (isNaN(recipeId)) {
            return res.status(400).json({ message: "Invalid recipe ID" });
        }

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

        console.error("Add Review Error:", error.message);

        res.status(500).json({
            message: "Server error",
        });
    }
};

// Get reviews for a recipe
exports.getReviewsByRecipe = async (req, res) => {
    try {
        const recipeId = Number(req.params.id);

        // Validate recipeId
        if (isNaN(recipeId)) {
            return res.status(400).json({ message: "Invalid recipe ID" });
        }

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
            averageRating: Number(avgRating.toFixed(1)),
            reviews,
        });
    } catch (error) {
        console.error("Get Reviews Error:", error.message);

        res.status(500).json({
            message: "Server error",
        });
    }
};

// Update review
exports.updateReview = async (req, res) => {
    try {
        const review = await Review.findById(req.params.id);

        if (!review) {
            return res.status(404).json({ message: "Review not found" });
        }

        // Check ownership
        if (review.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not authorized" });
        }

        // Prevent empty update
        if (req.body.rating === undefined && req.body.review === undefined) {
            return res.status(400).json({
                message: "Nothing to update",
            });
        }

        // Safe update
        if (req.body.rating !== undefined) {
            review.rating = req.body.rating;
        }

        if (req.body.review !== undefined) {
            review.review = req.body.review;
        }

        const updated = await review.save();

        res.json({
            message: "Review updated",
            review: updated,
        });
    } catch (error) {
        console.error("Update Review Error:", error.message);

        res.status(500).json({ message: "Server error" });
    }
};

// Delete review
exports.deleteReview = async (req, res) => {
    try {
        const review = await Review.findById(req.params.id);

        if (!review) {
            return res.status(404).json({ message: "Review not found" });
        }

        // Check ownership
        if (review.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Not authorized" });
        }

        await review.deleteOne();

        res.json({ message: "Review deleted" });
    } catch (error) {
        console.error("Delete Review Error:", error.message);

        res.status(500).json({ message: "Server error" });
    }
};
