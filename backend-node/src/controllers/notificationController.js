const notificationModel = require("../models/notificationModel");
const facultyModel = require("../models/facultyModel");
const sendTelegramMessage = require("../utils/telegramBot");
const sendPhpMailerFallback = require("../utils/phpmailerFallback");

/**
 * Send a notification to a faculty member
 * Priority: Telegram → PHPMailer fallback
 */
async function sendNotification(req, res) {
    try {
        const { facultyId, message } = req.body;

        if (!facultyId || !message) {
            return res.status(400).json({ message: "facultyId and message are required" });
        }

        // Get faculty contact info
        const faculty = await facultyModel.getFacultyById(facultyId);
        if (!faculty) {
            return res.status(404).json({ message: "Faculty member not found" });
        }

        let status = "success";
        let methodUsed = "telegram";

        // Try sending via Telegram
        const telegramSuccess = await sendTelegramMessage(faculty.telegram_chat_id, message);

        if (!telegramSuccess) {
            // Fallback to PHPMailer
            methodUsed = "phpmailer";
            const emailSuccess = await sendPhpMailerFallback(faculty.email, "Notification", message);

            if (!emailSuccess) {
                status = "failed";
            }
        }

        // Log notification
        await notificationModel.logNotification(facultyId, message, methodUsed, status);

        res.status(200).json({
            message: "Notification process completed",
            facultyId,
            methodUsed,
            status
        });
    } catch (err) {
        console.error("[Notification] sendNotification Error:", err.message);
        res.status(500).json({ message: "Failed to send notification" });
    }
}

/**
 * Get all notifications
 */
async function getAllNotifications(req, res) {
    try {
        const records = await notificationModel.getAllNotifications();
        res.status(200).json(records);
    } catch (err) {
        console.error("[Notification] getAllNotifications Error:", err.message);
        res.status(500).json({ message: "Failed to retrieve notifications" });
    }
}

/**
 * Get notifications for a specific faculty member
 */
async function getNotificationsByFaculty(req, res) {
    try {
        const { facultyId } = req.params;
        const records = await notificationModel.getNotificationsByFaculty(facultyId);
        res.status(200).json(records);
    } catch (err) {
        console.error("[Notification] getNotificationsByFaculty Error:", err.message);
        res.status(500).json({ message: "Failed to retrieve faculty notifications" });
    }
}

/**
 * Delete a notification by ID
 */
async function deleteNotification(req, res) {
    try {
        const { notificationId } = req.params;
        await notificationModel.deleteNotification(notificationId);
        res.status(200).json({ message: "Notification deleted successfully" });
    } catch (err) {
        console.error("[Notification] deleteNotification Error:", err.message);
        res.status(500).json({ message: "Failed to delete notification" });
    }
}

module.exports = {
    sendNotification,
    getAllNotifications,
    getNotificationsByFaculty,
    deleteNotification
};
