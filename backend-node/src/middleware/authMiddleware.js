const jwt = require("jsonwebtoken");
const env = require("../config/env");
const logger = require("../utils/logger");

/**
 * Middleware to verify JWT tokens
 */
function authenticateToken(req, res, next) {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1]; // Expect "Bearer <token>"

    if (!token) {
        logger.warn("[AuthMiddleware] No token provided");
        return res.status(401).json({ message: "Access denied. No token provided." });
    }

    jwt.verify(token, env.jwt.secret, (err, user) => {
        if (err) {
            logger.error("[AuthMiddleware] Invalid or expired token");
            return res.status(403).json({ message: "Invalid or expired token" });
        }

        req.user = user; // Attach decoded user payload to request
        next();
    });
}

/**
 * Middleware to check if user has a specific role
 */
function authorizeRoles(...roles) {
    return (req, res, next) => {
        if (!req.user) {
            logger.warn("[AuthMiddleware] No user found in request");
            return res.status(401).json({ message: "Unauthorized" });
        }

        if (!roles.includes(req.user.role)) {
            logger.warn(`[AuthMiddleware] Role ${req.user.role} not authorized`);
            return res.status(403).json({ message: "Forbidden: insufficient role" });
        }

        next();
    };
}

module.exports = {
    authenticateToken,
    authorizeRoles
};
