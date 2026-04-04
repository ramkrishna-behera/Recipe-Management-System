const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");

const connectDB = require("./config/db");
const { apiLimiter } = require("./middleware/rateLimiter");

// Load env
dotenv.config();

// Connect DB
connectDB();

const app = express();
const isProduction = process.env.NODE_ENV === "production";
const frontendDistPath = path.resolve(__dirname, "../frontend/dist");

// Middleware
app.use(express.json());
app.use(cors());

// Rate limiting
app.use(apiLimiter);

// Routes
app.use("/", require("./routes/testRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/user", require("./routes/userRoutes"));
app.use("/api/recipes", require("./routes/recipeRoutes"));
app.use("/api/reviews", require("./routes/reviewRoutes"));

if (isProduction) {
    app.use(express.static(frontendDistPath));

    app.get(/^(?!\/api).*/, (req, res) => {
        res.sendFile(path.join(frontendDistPath, "index.html"));
    });
}

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
