const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
    let token;

    console.log("👉 AUTH HEADER:", req.headers.authorization);

    if (req.headers.authorization?.startsWith("Bearer")) {
        token = req.headers.authorization.split(" ")[1];

        console.log("👉 TOKEN:", token);

        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            console.log("👉 DECODED:", decoded);

            req.user = decoded;
            next();
        } catch (error) {
            console.error("❌ JWT ERROR:", error.message);
            return res.status(401).json({ message: "Not authorized" });
        }
    }

    if (!token) {
        console.log("❌ NO TOKEN FOUND");
        return res.status(401).json({ message: "No token" });
    }
};

module.exports = protect;
