const csrf = require("csurf");
const cookieParser = require("cookie-parser");
const logger = require("../utils/logger");

/**
 * Setup CSRF protection middleware
 * Using cookies for token storage
 */
const csrfProtection = csrf({
    cookie: {
        httpOnly: true,   // Prevent access via JavaScript
        secure: process.env.NODE_ENV === "production", // Use secure cookies in production
        sameSite: "strict"
    }
});

/**
 * Middleware function to attach CSRF token
 * Sends the token to the frontend via JSON
 */
function attachCsrfToken(req, res, next) {
    try {
        res.cookie("XSRF-TOKEN", req.csrfToken(), {
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        });
        next();
    } catch (err) {
        logger.error(`[CSRF] Failed to attach token: ${err.message}`);
        res.status(403).json({ message: "CSRF token generation failed" });
    }
}

/**
 * CSRF error handler
 */
function csrfErrorHandler(err, req, res, next) {
    if (err.code === "EBADCSRFTOKEN") {
        logger.warn(`[CSRF] Invalid CSRF token from ${req.ip}`);
        return res.status(403).json({ message: "Invalid CSRF token" });
    }
    next(err);
}

module.exports = {
    cookieParser,
    csrfProtection,
    attachCsrfToken,
    csrfErrorHandler
};
