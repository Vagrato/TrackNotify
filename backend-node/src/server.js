const express = require("express");
const dotenv = require("dotenv");
const mysql = require("mysql2/promise");
const cookieParser = require("cookie-parser");
const env = require("./config/env");

// Middleware
const corsMiddleware = require("./middleware/corsMiddleware");
const csrfMiddleware = require("./middleware/csrfMiddleware");
const { requestLogger, errorLogger } = require("./utils/logger");

dotenv.config();
const app = express();

// =========================
// Global Middleware
// =========================
app.use(corsMiddleware);
app.use(cookieParser());
app.use(express.json());
app.use(requestLogger);
app.use(csrfMiddleware);

// =========================
// Routes
// =========================
const attendanceRoutes = require("./routes/attendanceRoutes");
const authRoutes = require("./routes/authRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const facultyRoutes = require("./routes/facultyRoutes");

app.use("/api/attendance", attendanceRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/notification", notificationRoutes);
app.use("/api/faculty", facultyRoutes);

// CSRF Token Endpoint
app.get("/api/csrf-token", (req, res) => {
    res.json({ csrfToken: req.csrfToken() });
});

// Root Endpoint
app.get("/", (req, res) => {
    res.send("TRACKnNOTIFY Node Backend is running ✅");
});

// =========================
// MySQL Connection Test
// =========================
(async () => {
    try {
        const conn = await mysql.createConnection({
            host: env.db.host,
            user: env.db.user,
            password: env.db.password,
            database: env.db.name
        });
        console.log("[DB] Connected to MySQL ✅");
        await conn.end();
    } catch (err) {
        console.error("[DB] Connection failed ❌:", err.message);
    }
})();

// =========================
// Error Logger (last middleware)
// =========================
app.use(errorLogger);

// =========================
// Start Server
// =========================
app.listen(env.port, () => {
    console.log(`[SERVER] Running on port ${env.port} 🚀`);
});
