const multer = require("multer");

function errorHandler(err, req, res, next) {
    if (err instanceof multer.MulterError) {
        const message = err.code === "LIMIT_FILE_SIZE" ? "Audio file must be 15 MB or smaller" : err.message;
        return res.status(400).json({ message });
    }
    if (err.code === 11000) {
        return res.status(409).json({ message: "User already exists" });
    }
    if (err.status && err.status < 500) {
        return res.status(err.status).json({ message: err.message });
    }
    console.log(err);
    res.status(500).json({ message: "Something went wrong on the server" });
}

module.exports = errorHandler;
