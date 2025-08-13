const express = require("express");
const router = express.Router();
const facultyController = require("../controllers/facultyController");
const { authenticateToken, authorizeRoles } = require("../middleware/authMiddleware");

// ===== Add new faculty member =====
router.post("/", authenticateToken, authorizeRoles("admin"), facultyController.addFaculty);

// ===== Get all faculty members =====
router.get("/", authenticateToken, authorizeRoles("admin"), facultyController.getAllFaculty);

// ===== Get a specific faculty member by ID =====
router.get("/:facultyId", authenticateToken, authorizeRoles("admin", "faculty"), facultyController.getFacultyById);

// ===== Update faculty member details =====
router.put("/:facultyId", authenticateToken, authorizeRoles("admin"), facultyController.updateFaculty);

// ===== Delete a faculty member =====
router.delete("/:facultyId", authenticateToken, authorizeRoles("admin"), facultyController.deleteFaculty);

module.exports = router;
