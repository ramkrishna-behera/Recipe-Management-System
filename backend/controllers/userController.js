const User = require("../models/User");

// Get Profile
exports.getProfile = async (req, res) => {
    res.json(req.user);
};

// Update Profile
exports.updateProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        user.dietaryPreferences = req.body.dietaryPreferences || [];
        user.allergies = req.body.allergies || [];
        user.skillLevel = req.body.skillLevel || user.skillLevel;
        user.ingredientPreferences = req.body.ingredientPreferences || [];
        user.avoidIngredients = req.body.avoidIngredients || [];

        const updatedUser = await user.save();

        res.json({
            message: "Profile updated",
            user: updatedUser,
        });
    } catch (error) {
        res.status(500).json({ message: "Server error" });
    }
};
