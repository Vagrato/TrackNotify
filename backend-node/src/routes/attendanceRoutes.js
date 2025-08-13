const express = require("express");
const router = express.Router();
const attendanceController = require("../controllers/attendanceController");
const { authenticateToken, authorizeRoles } = require("../middleware/authMiddleware");

// ===== Log attendance (RFID Scan) =====
router.post("/", authenticateToken, authorizeRoles("admin", "faculty"), attendanceController.logAttendance);

// ===== Get all attendance records =====
router.get("/", authenticateToken, authorizeRoles("admin"), attendanceController.getAllAttendance);

// ===== Get attendance by Faculty ID =====
router.get("/faculty/:facultyId", authenticateToken, authorizeRoles("admin", "faculty"), attendanceController.getAttendanceByFaculty);

// ===== Update attendance record =====
router.put("/:attendanceId", authenticateToken, authorizeRoles("admin"), attendanceController.updateAttendance);

// ===== Delete attendance record =====
router.delete("/:attendanceId", authenticateToken, authorizeRoles("admin"), attendanceController.deleteAttendance);

module.exports = router;
