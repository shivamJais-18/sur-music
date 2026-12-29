const jwt = require("jsonwebtoken");

// authRoles() allows any logged-in user; authRoles("artist") allows only artists.
function authRoles(...roles) {
    return (req, res, next) => {
        const token = req.cookies.token;
        if (!token) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        try {
            req.user = jwt.verify(token, process.env.JWT_SECRET);
        } catch (err) {
            return res.status(401).json({ message: "Unauthorized" });
        }

        if (roles.length && !roles.includes(req.user.role)) {
            return res.status(403).json({ message: "You don't have access" });
        }
        next();
    };
}

module.exports = { authUser: authRoles(), authArtist: authRoles("artist") };
