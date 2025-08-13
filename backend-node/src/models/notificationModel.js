const db = require("../config/db");

/**
 * Log a notification
 */
async function logNotification(facultyId, message, method, status) {
    const [result] = await db.query(
        "INSERT INTO notifications (faculty_id, message, method, status, sent_at) VALUES (?, ?, ?, ?, NOW())",
        [facultyId, message, method, status]
    );
    return { id: result.insertId, facultyId, message, method, status };
}

/**
 * Get all notifications
 */
async function getAllNotifications() {
    const [rows] = await db.query(
        "SELECT n.*, f.name AS faculty_name, f.email, f.telegram_chat_id \
         FROM notifications n \
         LEFT JOIN faculty f ON n.faculty_id = f.faculty_id \
         ORDER BY n.sent_at DESC"
    );
    return rows;
}

/**
 * Get notifications for a specific faculty member
 */
async function getNotificationsByFaculty(facultyId) {
    const [rows] = await db.query(
        "SELECT n.*, f.name AS faculty_name, f.email, f.telegram_chat_id \
         FROM notifications n \
         LEFT JOIN faculty f ON n.faculty_id = f.faculty_id \
         WHERE n.faculty_id = ? \
         ORDER BY n.sent_at DESC",
        [facultyId]
    );
    return rows;
}

/**
 * Delete a notification by ID
 */
async function deleteNotification(notificationId) {
    await db.query("DELETE FROM notifications WHERE id = ?", [notificationId]);
    return true;
}

module.exports = {
    logNotification,
    getAllNotifications,
    getNotificationsByFaculty,
    deleteNotification
};
