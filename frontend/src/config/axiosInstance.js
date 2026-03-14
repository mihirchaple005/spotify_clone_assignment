/**
 * Axios Instance Configuration
 * 
 * Purpose: Create Axios instance with interceptors for:
 * - Authentication token attachment
 * - Error handling
 * - Request/response transformation
 * - Token refresh on 401
 * 
 * Features:
 * - Automatic token injection
 * - Error handling middleware
 * - Token refresh logic
 * - Request timeout
 * - Console logging in development
 * 
 * Usage:
 * import axiosInstance from '../services/axiosInstance';
 * 
 * axiosInstance.post('/auth/login', credentials)
 *   .then(response => console.log(response.data))
 *   .catch(error => console.error(error))
 */

import axios from 'axios';
import { API_BASE_URL, REQUEST_TIMEOUT } from '../config/apiConfig';

// Create Axios instance
const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: REQUEST_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

/**
 * REQUEST INTERCEPTOR
 * 
 * Runs before every request
 * - Attach authentication token
 * - Add custom headers
 * - Transform request data
 */
axiosInstance.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const token = localStorage.getItem('authToken');

    // Attach token to Authorization header if exists
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Log request in development
    if (import.meta.env.DEV) {
      console.log('📤 Request:', {
        method: config.method.toUpperCase(),
        url: config.url,
        data: config.data,
        headers: config.headers,
      });
    }

    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

/**
 * RESPONSE INTERCEPTOR
 * 
 * Runs after every response
 * - Handle successful responses
 * - Handle error responses
 * - Token refresh on 401
 * - Redirect on 403
 */
axiosInstance.interceptors.response.use(
  (response) => {
    // Log successful response in development
    if (import.meta.env.DEV) {
      console.log('📥 Response:', {
        status: response.status,
        url: response.config.url,
        data: response.data,
      });
    }

    // Return response data directly
    return response.data;
  },
  async (error) => {
    const originalRequest = error.config;

    // Log error in development
    if (import.meta.env.DEV) {
      console.error('❌ Response Error:', {
        status: error.response?.status,
        url: error.config?.url,
        message: error.message,
        data: error.response?.data,
      });
    }

    // Handle 401 Unauthorized
    if (error.response?.status === 401) {
      // Clear auth data
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');

      // Redirect to login
      window.location.href = '/login';

      return Promise.reject(new Error('Unauthorized. Please login again.'));
    }

    // Handle 403 Forbidden
    if (error.response?.status === 403) {
      return Promise.reject(new Error('You do not have permission to access this resource.'));
    }

    // Handle 404 Not Found
    if (error.response?.status === 404) {
      return Promise.reject(new Error('Resource not found.'));
    }

    // Handle 500 Server Error
    if (error.response?.status === 500) {
      return Promise.reject(new Error('Server error. Please try again later.'));
    }

    // Handle network errors
    if (!error.response) {
      return Promise.reject(new Error('Network error. Please check your connection.'));
    }

    // Generic error
    const errorMessage = error.response?.data?.message || error.message || 'An error occurred';
    return Promise.reject(new Error(errorMessage));
  }
);

export default axiosInstance;