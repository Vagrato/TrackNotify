import axios from 'axios';

// Change this to match your backend API endpoint
const API_URL = 'http://localhost:5000/api/attendance';

const attendanceService = {
  /**
   * Fetch all attendance records
   * @returns {Promise<Array>} Array of attendance objects
   */
  getAllAttendance: async () => {
    const res = await axios.get(API_URL);
    return res.data;
  },

  /**
   * Fetch attendance by date range
   * @param {string} startDate - YYYY-MM-DD
   * @param {string} endDate - YYYY-MM-DD
   * @returns {Promise<Array>} Filtered attendance data
   */
  getAttendanceByDate: async (startDate, endDate) => {
    const res = await axios.get(`${API_URL}?start=${startDate}&end=${endDate}`);
    return res.data;
  },

  /**
   * Add new attendance record (manual entry)
   * @param {Object} record - { uid, name, timestamp }
   */
  addAttendance: async (record) => {
    await axios.post(API_URL, record);
  },

  /**
   * Delete an attendance record by ID
   * @param {number|string} id - Record ID
   */
  deleteAttendance: async (id) => {
    await axios.delete(`${API_URL}/${id}`);
  }
};

export default attendanceService;
