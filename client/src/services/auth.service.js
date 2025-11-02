import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

class AuthService {
  async login(email, password) {
    const response = await axios.post(`${API_URL}/auth/login`, { email, password });
    if (response.data.token) {
      localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
  }

  logout() {
    localStorage.removeItem('user');
  }

  register(name, email, password, role = 'patient') {
    return axios.post(`${API_URL}/auth/register`, {
      name,
      email,
      password,
      role,
    });
  }

  getCurrentUser() {
    const userStr = localStorage.getItem('user');
    if (!userStr) return null;
    return JSON.parse(userStr);
  }

  getToken() {
    const user = this.getCurrentUser();
    return user?.token;
  }

  isAuthenticated() {
    return !!this.getToken();
  }

  // Password reset methods
  requestPasswordReset(email) {
    return axios.post(`${API_URL}/auth/forgot-password`, { email });
  }

  resetPassword(token, password) {
    return axios.post(`${API_URL}/auth/reset-password/${token}`, { password });
  }

  validateResetToken(token) {
    return axios.get(`${API_URL}/auth/validate-reset-token/${token}`);
  }
}

export default new AuthService();