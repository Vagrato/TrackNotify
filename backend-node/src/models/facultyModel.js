const db = require("../config/db");

/**
 * Add a new faculty member
 */
async function addFaculty(facultyId, name, email, department, telegramChatId) {
    const [result] = await db.query(
        "INSERT INTO faculty (faculty_id, name, email, department, telegram_chat_id) VALUES (?, ?, ?, ?, ?)",
        [facultyId, name, email, department || null, telegramChatId || null]
    );
    return { id: result.insertId, facultyId, name, email, department, telegramChatId };
}

/**
 * Get all faculty members
 */
async function getAllFaculty() {
    const [rows] = await db.query("SELECT * FROM faculty ORDER BY name ASC");
    return rows;
}

/**
 * Get a faculty member by ID
 */
async function getFacultyById(facultyId) {
    const [rows] = await db.query("SELECT * FROM faculty WHERE faculty_id = ?", [facultyId]);
    return rows.length > 0 ? rows[0] : null;
}

/**
 * Update a faculty member's details
 */
async function updateFaculty(facultyId, name, email, department, telegramChatId) {
    await db.query(
        "UPDATE faculty SET name = ?, email = ?, department = ?, telegram_chat_id = ? WHERE faculty_id = ?",
        [name, email, department || null, telegramChatId || null, facultyId]
    );
    return { facultyId, name, email, department, telegramChatId };
}

/**
 * Delete a faculty member
 */
async function deleteFaculty(facultyId) {
    await db.query("DELETE FROM faculty WHERE faculty_id = ?", [facultyId]);
    return true;
}

module.exports = {
    addFaculty,
    getAllFaculty,
    getFacultyById,
    updateFaculty,
    deleteFaculty
};
