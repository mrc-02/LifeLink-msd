import axios from 'axios';
import AuthService from './auth.service';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Add auth token to requests
axios.interceptors.request.use(
  (config) => {
    const token = AuthService.getToken();
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle token expiration
axios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      AuthService.logout();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

class UserService {
  // Get all users (admin only)
  async getAllUsers(page = 1, limit = 10, search = '') {
    const response = await axios.get(`${API_URL}/users`, {
      params: { page, limit, search }
    });
    return response.data;
  }

  // Get user by ID
  async getUserById(userId) {
    const response = await axios.get(`${API_URL}/users/${userId}`);
    return response.data;
  }

  // Create new user (admin only)
  async createUser(userData) {
    const response = await axios.post(`${API_URL}/users`, userData);
    return response.data;
  }

  // Update user
  async updateUser(userId, updates) {
    const response = await axios.put(`${API_URL}/users/${userId}`, updates);
    return response.data;
  }

  // Delete user (admin only)
  async deleteUser(userId) {
    const response = await axios.delete(`${API_URL}/users/${userId}`);
    return response.data;
  }

  // Update profile (for current user)
  async updateProfile(updates) {
    const currentUser = AuthService.getCurrentUser();
    if (!currentUser?._id) throw new Error('No user logged in');
    
    const response = await axios.put(`${API_URL}/users/profile`, updates);
    
    // Update stored user data if name was changed
    if (updates.name && response.data.user) {
      const userData = AuthService.getCurrentUser();
      userData.name = response.data.user.name;
      localStorage.setItem('user', JSON.stringify(userData));
    }
    
    return response.data;
  }

  // Change password (for current user)
  async changePassword(currentPassword, newPassword) {
    const response = await axios.put(`${API_URL}/users/change-password`, {
      currentPassword,
      newPassword
    });
    return response.data;
  }

  // Get user profile
  async getProfile() {
    const response = await axios.get(`${API_URL}/users/profile`);
    return response.data;
  }

  // Upload profile picture
  async uploadProfilePicture(file) {
    const formData = new FormData();
    formData.append('profilePicture', file);
    
    const response = await axios.post(`${API_URL}/users/profile-picture`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    });
    return response.data;
  }

  // Get users by role (admin/staff only)
  async getUsersByRole(role, page = 1, limit = 10, search = '') {
    const response = await axios.get(`${API_URL}/users/by-role/${role}`, {
      params: { page, limit, search }
    });
    return response.data;
  }

  // Get user statistics (admin only)
  async getUserStats() {
    const response = await axios.get(`${API_URL}/users/stats`);
    return response.data;
  }
}

export default new UserService();