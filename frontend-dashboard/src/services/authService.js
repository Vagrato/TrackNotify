import axios from 'axios';

// Change this to your backend API endpoint
const API_URL = 'http://localhost:5000/api/auth';

const authService = {
  /**
   * Login admin user
   * @param {Object} credentials - { username: string, password: string }
   * @returns {Promise<Object>} { token: string }
   */
  login: async (credentials) => {
    const res = await axios.post(`${API_URL}/login`, credentials);
    return res.data; // Should return { token: "JWT_TOKEN" }
  },

  /**
   * Logout admin (optional backend call)
   */
  logout: () => {
    localStorage.removeItem('jwt');
  },

  /**
   * Check if a JWT is stored
   * @returns {boolean}
   */
  isLoggedIn: () => {
    return !!localStorage.getItem('jwt');
  }
};

export default authService;
