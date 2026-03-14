/**
 * LoginPage Component
 * 
 * Purpose: User login/authentication page
 * 
 * Features:
 * - Email/password form
 * - Form validation
 * - Error handling
 * - Remember me checkbox
 * - Sign up link
 * - Spotify OAuth button (for future integration)
 * - Loading states
 * - Password visibility toggle
 * 
 * Integration Points:
 * - Will connect to AuthService in Step 5
 * - Will use AuthContext in Step 6
 * - Handles token storage
 * 
 * Flow:
 * 1. User enters credentials
 * 2. Form validates
 * 3. Submit to backend
 * 4. Token stored
 * 5. Redirect to home
 */

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, Loader, AlertCircle, CheckCircle } from 'lucide-react';

const LoginPage = () => {
  const navigate = useNavigate();

  // Form state
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  });

  // UI state
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [errors, setErrors] = useState({});

  // Form validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validate form
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call (replace with real AuthService in Step 5)
      // In real app: const response = await AuthService.login(formData);
      
      // Mock successful login
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate network delay

      // For now, just set a mock token
      localStorage.setItem('authToken', 'mock-jwt-token-' + Date.now());
      localStorage.setItem('user', JSON.stringify({
        email: formData.email,
        name: formData.email.split('@')[0]
      }));

      setSuccess('Login successful! Redirecting...');
      
      // Redirect to home after short delay
      setTimeout(() => {
        navigate('/');
      }, 1000);
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        {/* Form Container */}
        <div className="bg-blue-900/50 backdrop-blur-md rounded-2xl border border-blue-700 p-8 shadow-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-blue-600 mb-4">
              <span className="text-xl font-bold text-white">🎵</span>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Spotify Clone</h1>
            <p className="text-blue-300">Sign in to your account</p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-6 p-4 bg-red-900/30 border border-red-700 rounded-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-red-300 text-sm">{error}</p>
            </div>
          )}

          {/* Success Alert */}
          {success && (
            <div className="mb-6 p-4 bg-green-900/30 border border-green-700 rounded-lg flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
              <p className="text-green-300 text-sm">{success}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-blue-300 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-blue-400" />
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`
                    w-full pl-10 pr-4 py-2.5 rounded-lg
                    bg-blue-800/50 border
                    text-white placeholder:text-blue-400
                    transition-all duration-200
                    focus:outline-none focus:ring-2 focus:ring-blue-500
                    ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-blue-700 focus:border-blue-500'}
                  `}
                  placeholder="you@example.com"
                />
              </div>
              {errors.email && (
                <p className="text-red-400 text-xs mt-1">{errors.email}</p>
              )}
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-blue-300 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-blue-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`
                    w-full pl-10 pr-10 py-2.5 rounded-lg
                    bg-blue-800/50 border
                    text-white placeholder:text-blue-400
                    transition-all duration-200
                    focus:outline-none focus:ring-2 focus:ring-blue-500
                    ${errors.password ? 'border-red-500 focus:ring-red-500' : 'border-blue-700 focus:border-blue-500'}
                  `}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-blue-400 hover:text-blue-300"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-400 text-xs mt-1">{errors.password}</p>
              )}
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="w-4 h-4 rounded border-blue-700 bg-blue-800 accent-blue-500"
                />
                <span className="text-sm text-blue-300">Remember me</span>
              </label>
              <Link
                to="/forgot-password"
                className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`
                w-full py-2.5 rounded-lg font-semibold
                transition-all duration-200
                flex items-center justify-center gap-2
                ${
                  isLoading
                    ? 'bg-blue-600/50 text-blue-300 cursor-not-allowed'
                    : 'bg-blue-500 text-white hover:bg-blue-600 active:scale-95'
                }
              `}
            >
              {isLoading ? (
                <>
                  <Loader className="w-5 h-5 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-blue-700"></div>
            <span className="text-xs text-blue-400">OR</span>
            <div className="flex-1 h-px bg-blue-700"></div>
          </div>

          {/* Spotify OAuth Button */}
          <button className="w-full py-2.5 px-4 rounded-lg border border-blue-700 text-blue-300 hover:text-white hover:bg-blue-800/50 transition-all duration-200 flex items-center justify-center gap-2 font-medium">
            <span>🎵</span>
            Continue with Spotify
          </button>

          {/* Sign Up Link */}
          <p className="text-center text-blue-300 text-sm mt-6">
            Don't have an account?{' '}
            <Link
              to="/register"
              className="text-blue-400 hover:text-blue-300 font-semibold transition-colors"
            >
              Sign up
            </Link>
          </p>
        </div>

        {/* Footer Info */}
        <p className="text-center text-blue-400 text-xs mt-6">
          Protected by reCAPTCHA and subject to the{' '}
          <a href="#" className="hover:text-blue-300">Privacy Policy</a> and{' '}
          <a href="#" className="hover:text-blue-300">Terms of Service</a>.
        </p>
      </div>
    </div>
  );
};

export default LoginPage;