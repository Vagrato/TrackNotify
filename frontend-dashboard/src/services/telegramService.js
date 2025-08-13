import axios from 'axios';

// Change this to match your backend API endpoint
const API_URL = 'http://localhost:5000/api/telegram';

const telegramService = {
  /**
   * Send a Telegram message
   * @param {Object} messageData - { chatId: string, message: string }
   */
  sendMessage: async (messageData) => {
    await axios.post(`${API_URL}/send`, messageData);
  },

  /**
   * Test Telegram bot connection
   * @returns {Promise<Object>} - e.g., { success: true }
   */
  testConnection: async () => {
    const res = await axios.get(`${API_URL}/test`);
    return res.data;
  }
};

export default telegramService;
