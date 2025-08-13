import axios from 'axios';

// Change this to match your backend API endpoint
const API_URL = 'http://localhost:5000/api/email';

const emailFallbackService = {
  /**
   * Send a fallback email using PHPMailer
   * @param {Object} emailData - { to: string, subject: string, message: string }
   */
  sendEmail: async (emailData) => {
    await axios.post(`${API_URL}/send`, emailData);
  },

  /**
   * Test email sending via PHPMailer
   * @returns {Promise<Object>} - e.g., { success: true, message: "Test email sent" }
   */
  testEmail: async () => {
    const res = await axios.get(`${API_URL}/test`);
    return res.data;
  }
};

export default emailFallbackService;
