/**
 * Save JWT token to localStorage
 * @param {string} token - The JWT token
 */
export const saveToken = (token) => {
  localStorage.setItem('jwt', token);
};

/**
 * Retrieve JWT token from localStorage
 * @returns {string|null} - The JWT token or null if not found
 */
export const getToken = () => {
  return localStorage.getItem('jwt');
};

/**
 * Remove JWT token from localStorage
 */
export const removeToken = () => {
  localStorage.removeItem('jwt');
};

/**
 * Decode JWT payload (without verification)
 * @param {string} token - The JWT token
 * @returns {Object|null} - Decoded payload or null if invalid
 */
export const decodeToken = (token) => {
  try {
    const payloadBase64 = token.split('.')[1];
    const payload = JSON.parse(atob(payloadBase64));
    return payload;
  } catch (err) {
    console.error('Invalid JWT token:', err);
    return null;
  }
};

/**
 * Check if JWT is expired
 * @param {string} token - The JWT token
 * @returns {boolean} - True if expired, false otherwise
 */
export const isTokenExpired = (token) => {
  const payload = decodeToken(token);
  if (!payload || !payload.exp) return true;

  const now = Math.floor(Date.now() / 1000);
  return payload.exp < now;
};
