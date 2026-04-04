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

// Server
const PORT2 = process.env.PORT2 || 5000;

app.listen(PORT2, () => {
    console.log(`Server running on PORT2 ${PORT2}`);
});
