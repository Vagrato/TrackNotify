const db = require("../config/db");

/**
 * Add a new attendance record
 */
async function addAttendance(facultyId, timestamp, status) {
    const [result] = await db.query(
        "INSERT INTO attendance (faculty_id, timestamp, status) VALUES (?, ?, ?)",
        [facultyId, timestamp, status]
    );
    return { id: result.insertId, facultyId, timestamp, status };
}

/**
 * Get all attendance records
 */
async function getAllAttendance() {
    const [rows] = await db.query("SELECT * FROM attendance ORDER BY timestamp DESC");
    return rows;
}

/**
 * Get attendance records for a specific faculty member
 */
async function getAttendanceByFaculty(facultyId) {
    const [rows] = await db.query(
        "SELECT * FROM attendance WHERE faculty_id = ? ORDER BY timestamp DESC",
        [facultyId]
    );
    return rows;
}

/**
 * Update an attendance record
 */
async function updateAttendance(attendanceId, timestamp, status) {
    await db.query(
        "UPDATE attendance SET timestamp = ?, status = ? WHERE id = ?",
        [timestamp, status, attendanceId]
    );
    return { id: attendanceId, timestamp, status };
}

/**
 * Delete an attendance record
 */
async function deleteAttendance(attendanceId) {
    await db.query("DELETE FROM attendance WHERE id = ?", [attendanceId]);
    return true;
}

module.exports = {
    addAttendance,
    getAllAttendance,
    getAttendanceByFaculty,
    updateAttendance,
    deleteAttendance
};
