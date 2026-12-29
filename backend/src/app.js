const path = require("path");
const fs = require("fs");
const express = require("express");
const cookieParser = require("cookie-parser");
const authRoutes = require("./routes/auth.routes");
const musicRoutes = require("./routes/music.routes");
const errorHandler = require("./middlewares/error.middleware");

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/music", musicRoutes);
app.use("/api", (req, res) => res.status(404).json({ message: "Route not found" }));

// In production, Express also serves the built React app (same origin, so no CORS).
const clientDist = path.join(__dirname, "..", "frontend", "dist");
if (fs.existsSync(clientDist)) {
    app.use(express.static(clientDist));
    app.get("/{*splat}", (req, res) => res.sendFile(path.join(clientDist, "index.html")));
}

app.use(errorHandler);

module.exports = app;
