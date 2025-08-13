const attendanceModel = require("../models/attendanceModel");

/**
 * Log attendance when RFID is scanned
 */
async function logAttendance(req, res) {
    try {
        const { facultyId, timestamp, status } = req.body;

        if (!facultyId || !timestamp || !status) {
            return res.status(400).json({ message: "facultyId, timestamp, and status are required" });
        }

        const result = await attendanceModel.addAttendance(facultyId, timestamp, status);
        res.status(201).json({ message: "Attendance logged successfully", data: result });
    } catch (err) {
        console.error("[Attendance] logAttendance Error:", err.message);
        res.status(500).json({ message: "Failed to log attendance" });
    }
}

/**
 * Get all attendance records
 */
async function getAllAttendance(req, res) {
    try {
        const records = await attendanceModel.getAllAttendance();
        res.status(200).json(records);
    } catch (err) {
        console.error("[Attendance] getAllAttendance Error:", err.message);
        res.status(500).json({ message: "Failed to retrieve attendance records" });
    }
}

/**
 * Get attendance records for a specific faculty member
 */
async function getAttendanceByFaculty(req, res) {
    try {
        const { facultyId } = req.params;
        const records = await attendanceModel.getAttendanceByFaculty(facultyId);
        res.status(200).json(records);
    } catch (err) {
        console.error("[Attendance] getAttendanceByFaculty Error:", err.message);
        res.status(500).json({ message: "Failed to retrieve attendance for faculty" });
    }
}

/**
 * Update an attendance record
 */
async function updateAttendance(req, res) {
    try {
        const { attendanceId } = req.params;
        const { timestamp, status } = req.body;

        if (!timestamp || !status) {
            return res.status(400).json({ message: "timestamp and status are required" });
        }

        const result = await attendanceModel.updateAttendance(attendanceId, timestamp, status);
        res.status(200).json({ message: "Attendance updated successfully", data: result });
    } catch (err) {
        console.error("[Attendance] updateAttendance Error:", err.message);
        res.status(500).json({ message: "Failed to update attendance" });
    }
}

/**
 * Delete an attendance record
 */
async function deleteAttendance(req, res) {
    try {
        const { attendanceId } = req.params;
        await attendanceModel.deleteAttendance(attendanceId);
        res.status(200).json({ message: "Attendance record deleted successfully" });
    } catch (err) {
        console.error("[Attendance] deleteAttendance Error:", err.message);
        res.status(500).json({ message: "Failed to delete attendance" });
    }
}

module.exports = {
    logAttendance,
    getAllAttendance,
    getAttendanceByFaculty,
    updateAttendance,
    deleteAttendance
};
