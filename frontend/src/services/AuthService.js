/**
 * Authentication Service
 * 
 * Purpose: Handle all authentication-related API calls
 * 
 * Methods:
 * - login(email, password)
 * - register(userData)
 * - logout()
 * - refreshToken()
 * - verifyToken()
 * - getCurrentUser()
 * 
 * Integration:
 * - Will replace mock login/register in LoginPage & RegisterPage
 * - Handles JWT token management
 * - Communicates with Spring Boot backend
 * 
 * Usage:
 * import AuthService from '../services/AuthService';
 * 
 * const response = await AuthService.login({
 *   email: 'user@example.com',
 *   password: 'password123'
 * });
 */

import axiosInstance from '../config/axiosInstance';
import { API_ENDPOINTS } from '../config/apiConfig';

class AuthService {
  /**
   * User Login
   * 
   * POST /auth/login
   * 
   * Request:
   * {
   *   email: string,
   *   password: string
   * }
   * 
   * Response:
   * {
   *   token: string (JWT),
   *   user: {
   *     id: string,
   *     email: string,
   *     name: string,
   *     avatar?: string
   *   }
   * }
   */
  async login(credentials) {
    try {
      const response = await axiosInstance.post(
        API_ENDPOINTS.AUTH.LOGIN,
        credentials
      );

      // Store token
      if (response.token) {
        localStorage.setItem('authToken', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
      }

      return response;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  }

  /**
   * User Registration
   * 
   * POST /auth/register
   * 
   * Request:
   * {
   *   fullName: string,
   *   email: string,
   *   password: string,
   *   confirmPassword: string
   * }
   * 
   * Response:
   * {
   *   message: string,
   *   user: {
   *     id: string,
   *     email: string,
   *     name: string
   *   }
   * }
   */
  async register(userData) {
    try {
      const response = await axiosInstance.post(
        API_ENDPOINTS.AUTH.REGISTER,
        userData
      );

      return response;
    } catch (error) {
      console.error('Registration failed:', error);
      throw error;
    }
  }

  /**
   * User Logout
   * 
   * POST /auth/logout
   * 
   * Clears local token and user data
   */
  async logout() {
    try {
      // Call logout endpoint (optional, for server-side cleanup)
      await axiosInstance.post(API_ENDPOINTS.AUTH.LOGOUT);

      // Clear local storage
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');

      return { message: 'Logged out successfully' };
    } catch (error) {
      // Clear local storage even if API call fails
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');

      console.error('Logout error:', error);
      // Don't throw error on logout failure
      return { message: 'Logged out' };
    }
  }

  /**
   * Refresh Authentication Token
   * 
   * POST /auth/refresh
   * 
   * Request:
   * Headers: { Authorization: 'Bearer <old-token>' }
   * 
   * Response:
   * {
   *   token: string (new JWT)
   * }
   */
  async refreshToken() {
    try {
      const response = await axiosInstance.post(
        API_ENDPOINTS.AUTH.REFRESH_TOKEN
      );

      // Store new token
      if (response.token) {
        localStorage.setItem('authToken', response.token);
      }

      return response;
    } catch (error) {
      console.error('Token refresh failed:', error);
      // Clear invalid token
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
      throw error;
    }
  }

  /**
   * Verify Token Validity
   * 
   * GET /auth/verify
   * 
   * Response:
   * {
   *   valid: boolean,
   *   user?: { id, email, name },
   *   expiresIn?: number
   * }
   */
  async verifyToken() {
    try {
      const response = await axiosInstance.get(
        API_ENDPOINTS.AUTH.VERIFY_TOKEN
      );

      return response;
    } catch (error) {
      console.error('Token verification failed:', error);
      return { valid: false };
    }
  }

  /**
   * Get Current User Profile
   * 
   * GET /user/profile
   * 
   * Response:
   * {
   *   id: string,
   *   email: string,
   *   name: string,
   *   avatar?: string,
   *   createdAt: string,
   *   updatedAt: string
   * }
   */
  async getCurrentUser() {
    try {
      const response = await axiosInstance.get(
        API_ENDPOINTS.USER.PROFILE
      );

      return response;
    } catch (error) {
      console.error('Failed to get current user:', error);
      throw error;
    }
  }

  /**
   * Check if user is authenticated
   * 
   * Checks for token in localStorage
   * Can optionally verify with backend
   */
  isAuthenticated() {
    const token = localStorage.getItem('authToken');
    return !!token;
  }

  /**
   * Get stored user data
   * 
   * Returns: user object from localStorage
   */
  getUser() {
    const userStr = localStorage.getItem('user');
    try {
      return userStr ? JSON.parse(userStr) : null;
    } catch {
      return null;
    }
  }

  /**
   * Get authentication token
   * 
   * Returns: JWT token from localStorage
   */
  getToken() {
    return localStorage.getItem('authToken');
  }
}

// Export singleton instance
export default new AuthService();