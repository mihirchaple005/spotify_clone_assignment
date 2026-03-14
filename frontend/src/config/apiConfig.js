/**
 * API Configuration
 * 
 * Purpose: Centralized API configuration with all endpoints
 * 
 * Features:
 * - Base URL configuration
 * - All API endpoints defined
 * - Request timeout
 * - Environment-based configuration
 * - Grouped endpoints by feature
 * 
 * Usage:
 * import { API_BASE_URL, API_ENDPOINTS } from '../config/apiConfig';
 * 
 * fetch(`${API_BASE_URL}${API_ENDPOINTS.AUTH.LOGIN}`, {
 *   method: 'POST',
 *   body: JSON.stringify(credentials)
 * })
 */

// Get base URL from environment or use default
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

// Request timeout in milliseconds
const REQUEST_TIMEOUT = import.meta.env.VITE_REQUEST_TIMEOUT || 10000;

// API Endpoints organized by feature
const API_ENDPOINTS = {
  // Authentication endpoints
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REGISTER: '/auth/register',
    REFRESH_TOKEN: '/auth/refresh',
    SPOTIFY_CALLBACK: '/auth/spotify/callback',
    VERIFY_TOKEN: '/auth/verify',
  },

  // User profile endpoints
  USER: {
    PROFILE: '/user/profile',
    UPDATE_PROFILE: '/user/profile',
    SETTINGS: '/user/settings',
    UPDATE_SETTINGS: '/user/settings',
    PREFERENCES: '/user/preferences',
  },

  // Playlist endpoints
  PLAYLIST: {
    GET_ALL: '/playlists',
    GET_ONE: '/playlists/:id',
    CREATE: '/playlists',
    UPDATE: '/playlists/:id',
    DELETE: '/playlists/:id',
    ADD_TRACK: '/playlists/:id/tracks',
    REMOVE_TRACK: '/playlists/:id/tracks/:trackId',
    GET_TRACKS: '/playlists/:id/tracks',
  },

  // Track endpoints
  TRACK: {
    SEARCH: '/tracks/search',
    GET_ONE: '/tracks/:id',
    GET_RECOMMENDATIONS: '/tracks/recommendations',
    GET_TOP: '/tracks/top',
    LIKE_TRACK: '/tracks/:id/like',
    UNLIKE_TRACK: '/tracks/:id/unlike',
    IS_LIKED: '/tracks/:id/liked',
  },

  // Player endpoints
  PLAYER: {
    GET_CURRENT: '/player/current',
    PLAY: '/player/play',
    PAUSE: '/player/pause',
    NEXT: '/player/next',
    PREVIOUS: '/player/previous',
    SET_PROGRESS: '/player/progress',
    SET_VOLUME: '/player/volume',
    GET_QUEUE: '/player/queue',
  },

  // Spotify integration endpoints
  SPOTIFY: {
    AUTHORIZE: '/spotify/authorize',
    SEARCH: '/spotify/search',
    GET_RECOMMENDATIONS: '/spotify/recommendations',
    GET_NEW_RELEASES: '/spotify/new-releases',
  },

  // Search endpoints
  SEARCH: {
    GLOBAL: '/search',
    TRACKS: '/search/tracks',
    ARTISTS: '/search/artists',
    PLAYLISTS: '/search/playlists',
  },
};

// Helper function to build full URL
const buildUrl = (endpoint, params = {}) => {
  let url = endpoint;
  
  // Replace URL parameters
  Object.keys(params).forEach(key => {
    url = url.replace(`:${key}`, params[key]);
  });
  
  return `${API_BASE_URL}${url}`;
};

// Helper function to get endpoint by path
const getEndpoint = (category, action, params = {}) => {
  const endpoint = API_ENDPOINTS[category]?.[action];
  if (!endpoint) {
    throw new Error(`Endpoint not found: ${category}.${action}`);
  }
  return buildUrl(endpoint, params);
};

export {
  API_BASE_URL,
  API_ENDPOINTS,
  REQUEST_TIMEOUT,
  buildUrl,
  getEndpoint,
};