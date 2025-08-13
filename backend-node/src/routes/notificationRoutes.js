const express = require("express");
const router = express.Router();
const notificationController = require("../controllers/notificationController");
const { authenticateToken, authorizeRoles } = require("../middleware/authMiddleware");

// ===== Send a notification to a faculty member =====
router.post("/", authenticateToken, authorizeRoles("admin"), notificationController.sendNotification);

// ===== Get all notifications =====
router.get("/", authenticateToken, authorizeRoles("admin"), notificationController.getAllNotifications);

// ===== Get notifications for a specific faculty member =====
router.get("/faculty/:facultyId", authenticateToken, authorizeRoles("admin", "faculty"), notificationController.getNotificationsByFaculty);

// ===== Delete a notification by ID =====
router.delete("/:notificationId", authenticateToken, authorizeRoles("admin"), notificationController.deleteNotification);

module.exports = router;
