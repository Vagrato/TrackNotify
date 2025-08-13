import axios from 'axios';

// Change to your backend API endpoint
const API_URL = 'http://localhost:5000/api/uids';

const uidService = {
  /**
   * Fetch all UID mappings
   * @returns {Promise<Array>} List of UID objects { uid, name }
   */
  getUIDs: async () => {
    const res = await axios.get(API_URL);
    return res.data;
  },

  /**
   * Add a new UID mapping
   * @param {Object} uidData - { uid: string, name: string }
   */
  addUID: async (uidData) => {
    await axios.post(API_URL, uidData);
  },

  /**
   * Delete a UID mapping by UID
   * @param {string} uid - The UID to delete
   */
  deleteUID: async (uid) => {
    await axios.delete(`${API_URL}/${uid}`);
  }
};

export default uidService;
