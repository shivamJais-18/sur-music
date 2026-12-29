const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const WEEK = 7 * 24 * 60 * 60 * 1000;

const cookieOptions = () => ({
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
});

const publicUser = (user) => ({
    id: user._id,
    username: user.username,
    email: user.email,
    role: user.role,
});

const text = (value) => (typeof value === "string" ? value.trim() : "");

function startSession(res, user) {
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.cookie("token", token, { ...cookieOptions(), maxAge: WEEK });
}

async function registerUser(req, res) {
    const body = req.body || {};
    const username = text(body.username);
    const email = text(body.email).toLowerCase();
    const password = typeof body.password === "string" ? body.password : "";
    const role = body.role === "artist" ? "artist" : "user";

    if (!username || !email.includes("@") || password.length < 6) {
        return res.status(400).json({ message: "Enter a username, a valid email and a password of 6 or more characters" });
    }

    if (await userModel.findOne({ $or: [{ username }, { email }] })) {
        return res.status(409).json({ message: "User already exists" });
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await userModel.create({ username, email, password: hash, role });

    startSession(res, user);
    res.status(201).json({ message: "User registered successfully", user: publicUser(user) });
}

async function loginUser(req, res) {
    const body = req.body || {};
    const identifier = text(body.username) || text(body.email);
    const password = typeof body.password === "string" ? body.password : "";

    if (!identifier || !password) {
        return res.status(400).json({ message: "Enter your username or email and your password" });
    }

    const user = await userModel.findOne({
        $or: [{ username: identifier }, { email: identifier }, { email: identifier.toLowerCase() }],
    });

    if (!user || !(await bcrypt.compare(password, user.password))) {
        return res.status(401).json({ message: "Invalid credentials" });
    }

    startSession(res, user);
    res.status(200).json({ message: "User logged in successfully", user: publicUser(user) });
}

async function getMe(req, res) {
    const user = await userModel.findById(req.user.id);
    if (!user) {
        return res.status(401).json({ message: "Unauthorized" });
    }
    res.status(200).json({ user: publicUser(user) });
}

async function logoutUser(req, res) {
    res.clearCookie("token", cookieOptions());
    res.status(200).json({ message: "User logged out successfully" });
}

module.exports = { registerUser, loginUser, getMe, logoutUser };
