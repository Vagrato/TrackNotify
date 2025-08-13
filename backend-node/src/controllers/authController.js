const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const env = require("../config/env");
const db = require("../config/db");

/**
 * Register a new admin/faculty account
 */
async function register(req, res) {
    try {
        const { username, password, role } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "Username and password are required" });
        }

        // Check if username already exists
        const [existingUser] = await db.query("SELECT * FROM users WHERE username = ?", [username]);
        if (existingUser.length > 0) {
            return res.status(409).json({ message: "Username already taken" });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert new user
        await db.query(
            "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
            [username, hashedPassword, role || "admin"]
        );

        res.status(201).json({ message: "User registered successfully" });
    } catch (err) {
        console.error("[Auth] register Error:", err.message);
        res.status(500).json({ message: "Failed to register user" });
    }
}

/**
 * Login and return JWT token
 */
async function login(req, res) {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ message: "Username and password are required" });
        }

        // Find user
        const [rows] = await db.query("SELECT * FROM users WHERE username = ?", [username]);
        if (rows.length === 0) {
            return res.status(401).json({ message: "Invalid username or password" });
        }

        const user = rows[0];

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid username or password" });
        }

        // Generate JWT
        const token = jwt.sign(
            { id: user.id, username: user.username, role: user.role },
            env.jwt.secret,
            { expiresIn: env.jwt.expiresIn }
        );

        res.status(200).json({ message: "Login successful", token });
    } catch (err) {
        console.error("[Auth] login Error:", err.message);
        res.status(500).json({ message: "Failed to login" });
    }
}

/**
 * Logout (optional for JWT — just let the frontend delete the token)
 */
async function logout(req, res) {
    try {
        // JWT logout is handled client-side, but we can also blacklist tokens here
        res.status(200).json({ message: "Logout successful" });
    } catch (err) {
        console.error("[Auth] logout Error:", err.message);
        res.status(500).json({ message: "Failed to logout" });
    }
}

/**
 * Verify token for frontend session persistence
 */
async function verifyToken(req, res) {
    try {
        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({ message: "No token provided" });
        }

        jwt.verify(token, env.jwt.secret, (err, decoded) => {
            if (err) {
                return res.status(401).json({ message: "Invalid or expired token" });
            }
            res.status(200).json({ message: "Token is valid", user: decoded });
        });
    } catch (err) {
        console.error("[Auth] verifyToken Error:", err.message);
        res.status(500).json({ message: "Failed to verify token" });
    }
}

module.exports = {
    register,
    login,
    logout,
    verifyToken
};
