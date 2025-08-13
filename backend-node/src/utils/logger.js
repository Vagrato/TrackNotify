const fs = require("fs");
const path = require("path");

// Log file location (logs/backend.log)
const logDir = path.join(__dirname, "../../logs");
const logFile = path.join(logDir, "backend.log");

// Ensure logs directory exists
if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
}

/**
 * Format log messages
 */
function formatMessage(level, message) {
    const timestamp = new Date().toISOString();
    return `[${timestamp}] [${level.toUpperCase()}] ${message}`;
}

/**
 * Write log message to file
 */
function writeToFile(formattedMessage) {
    fs.appendFile(logFile, formattedMessage + "\n", (err) => {
        if (err) console.error("[Logger] Failed to write log file:", err.message);
    });
}

/**
 * Log information messages
 */
function info(message) {
    const formatted = formatMessage("info", message);
    console.log(formatted);
    writeToFile(formatted);
}

/**
 * Log warnings
 */
function warn(message) {
    const formatted = formatMessage("warn", message);
    console.warn(formatted);
    writeToFile(formatted);
}

/**
 * Log errors
 */
function error(message) {
    const formatted = formatMessage("error", message);
    console.error(formatted);
    writeToFile(formatted);
}

module.exports = {
    info,
    warn,
    error
};
