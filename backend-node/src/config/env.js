require("dotenv").config();

module.exports = {
    port: process.env.PORT || 5000,

    db: {
        host: process.env.DB_HOST || "localhost",
        user: process.env.DB_USER || "root",
        password: process.env.DB_PASSWORD || "",
        name: process.env.DB_NAME || "tracknotify"
    },

    telegram: {
        botToken: process.env.TELEGRAM_BOT_TOKEN || "",
        chatId: process.env.TELEGRAM_CHAT_ID || ""
    },

    phpMailer: {
        apiUrl: process.env.PHPMAILER_API_URL || "http://localhost/backend-php/sendEmail.php",
        apiKey: process.env.PHPMAILER_API_KEY || "your-secret-key"
    },

    security: {
        csrfSecret: process.env.CSRF_SECRET || "change-this-secret",
        jwtSecret: process.env.JWT_SECRET || "super-secret-key",
        jwtExpiry: process.env.JWT_EXPIRY || "1h"
    }
};
