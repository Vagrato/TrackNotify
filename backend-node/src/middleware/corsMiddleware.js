const cors = require("cors");
const env = require("../config/env");
const logger = require("../utils/logger");

/**
 * Configure CORS options from env
 */
const corsOptions = {
    origin: (origin, callback) => {
        const allowedOrigins = env.cors.allowedOrigins;

        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            logger.warn(`[CORS] Blocked origin: ${origin}`);
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
};

/**
 * CORS middleware
 */
const corsMiddleware = cors(corsOptions);

module.exports = corsMiddleware;
