const facultyModel = require("../models/facultyModel");

/**
 * Add a new faculty member
 */
async function addFaculty(req, res) {
    try {
        const { facultyId, name, email, department, telegramChatId } = req.body;

        if (!facultyId || !name || !email) {
            return res.status(400).json({ message: "facultyId, name, and email are required" });
        }

        const result = await facultyModel.addFaculty(facultyId, name, email, department, telegramChatId);
        res.status(201).json({ message: "Faculty member added successfully", data: result });
    } catch (err) {
        console.error("[Faculty] addFaculty Error:", err.message);
        res.status(500).json({ message: "Failed to add faculty member" });
    }
}

/**
 * Get all faculty members
 */
async function getAllFaculty(req, res) {
    try {
        const records = await facultyModel.getAllFaculty();
        res.status(200).json(records);
    } catch (err) {
        console.error("[Faculty] getAllFaculty Error:", err.message);
        res.status(500).json({ message: "Failed to retrieve faculty members" });
    }
}

/**
 * Get a specific faculty member by ID
 */
async function getFacultyById(req, res) {
    try {
        const { facultyId } = req.params;
        const record = await facultyModel.getFacultyById(facultyId);

        if (!record) {
            return res.status(404).json({ message: "Faculty member not found" });
        }

        res.status(200).json(record);
    } catch (err) {
        console.error("[Faculty] getFacultyById Error:", err.message);
        res.status(500).json({ message: "Failed to retrieve faculty member" });
    }
}

/**
 * Update a faculty member's details
 */
async function updateFaculty(req, res) {
    try {
        const { facultyId } = req.params;
        const { name, email, department, telegramChatId } = req.body;

        if (!name || !email) {
            return res.status(400).json({ message: "name and email are required" });
        }

        const result = await facultyModel.updateFaculty(facultyId, name, email, department, telegramChatId);
        res.status(200).json({ message: "Faculty member updated successfully", data: result });
    } catch (err) {
        console.error("[Faculty] updateFaculty Error:", err.message);
        res.status(500).json({ message: "Failed to update faculty member" });
    }
}

/**
 * Delete a faculty member
 */
async function deleteFaculty(req, res) {
    try {
        const { facultyId } = req.params;
        await facultyModel.deleteFaculty(facultyId);
        res.status(200).json({ message: "Faculty member deleted successfully" });
    } catch (err) {
        console.error("[Faculty] deleteFaculty Error:", err.message);
        res.status(500).json({ message: "Failed to delete faculty member" });
    }
}

module.exports = {
    addFaculty,
    getAllFaculty,
    getFacultyById,
    updateFaculty,
    deleteFaculty
};
