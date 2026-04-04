const User = require("../models/User");

// GET PROFILE
exports.getProfile = async (req, res) => {
    try {
        console.log("👉 REQ.USER:", req.user);
        console.log("👉 USER ID:", req.user?.id);

        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json(user);
    } catch (error) {
        console.error("❌ PROFILE ERROR:", error.message);
        res.status(500).json({ message: "Server error" });
        console.error(" ERROR:", error);
    }
};

// UPDATE PROFILE
exports.updateProfile = async (req, res) => {
    try {
        console.log("REQ.USER-UPDATE:", req.user);
        const user = await User.findById(req.user.id);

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
        console.error(" ERROR:", error);
    }
};
