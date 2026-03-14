/**
 * Track Service
 * 
 * Purpose: Handle all track-related API calls
 * - Search tracks
 * - Get track details
 * - Like/Unlike tracks
 * - Get recommendations
 * - Get top tracks
 * 
 * Usage:
 * import TrackService from '../services/TrackService';
 * 
 * const results = await TrackService.searchTracks('song name');
 * const liked = await TrackService.likeTrack('track-123');
 */

import axiosInstance from '../config/axiosInstance';
import { API_ENDPOINTS } from '../config/apiConfig';

class TrackService {
  /**
   * Search tracks
   * 
   * GET /tracks/search?q=query
   * 
   * Query Params:
   * - q: string (search query, required)
   * - limit?: number (default: 20)
   * - offset?: number (default: 0)
   * 
   * Response:
   * {
   *   data: [
   *     {
   *       id: string,
   *       title: string,
   *       artist: { id, name, imageUrl? },
   *       album: { id, name, imageUrl },
   *       duration: number,
   *       isLiked: boolean
   *     }
   *   ],
   *   total: number
   * }
   */
  async searchTracks(query, params = {}) {
    try {
      const response = await axiosInstance.get(
        API_ENDPOINTS.TRACK.SEARCH,
        { params: { q: query, ...params } }
      );

      return response;
    } catch (error) {
      console.error('Track search failed:', error);
      throw error;
    }
  }

  /**
   * Get single track details
   * 
   * GET /tracks/:id
   * 
   * Response:
   * {
   *   id: string,
   *   title: string,
   *   artist: { id, name, imageUrl?, bio? },
   *   album: { id, name, imageUrl, releaseDate },
   *   duration: number,
   *   audioUrl: string,
   *   isLiked: boolean,
   *   plays: number
   * }
   */
  async getTrack(id) {
    try {
      const endpoint = API_ENDPOINTS.TRACK.GET_ONE.replace(':id', id);
      const response = await axiosInstance.get(endpoint);

      return response;
    } catch (error) {
      console.error(`Failed to fetch track ${id}:`, error);
      throw error;
    }
  }

  /**
   * Like a track
   * 
   * POST /tracks/:id/like
   * 
   * Response:
   * {
   *   message: string,
   *   isLiked: true
   * }
   */
  async likeTrack(id) {
    try {
      const endpoint = API_ENDPOINTS.TRACK.LIKE_TRACK.replace(':id', id);
      const response = await axiosInstance.post(endpoint);

      return response;
    } catch (error) {
      console.error(`Failed to like track ${id}:`, error);
      throw error;
    }
  }

  /**
   * Unlike a track
   * 
   * DELETE /tracks/:id/unlike
   * 
   * Response:
   * {
   *   message: string,
   *   isLiked: false
   * }
   */
  async unlikeTrack(id) {
    try {
      const endpoint = API_ENDPOINTS.TRACK.UNLIKE_TRACK.replace(':id', id);
      const response = await axiosInstance.delete(endpoint);

      return response;
    } catch (error) {
      console.error(`Failed to unlike track ${id}:`, error);
      throw error;
    }
  }

  /**
   * Check if track is liked
   * 
   * GET /tracks/:id/liked
   * 
   * Response:
   * {
   *   isLiked: boolean
   * }
   */
  async isTrackLiked(id) {
    try {
      const endpoint = API_ENDPOINTS.TRACK.IS_LIKED.replace(':id', id);
      const response = await axiosInstance.get(endpoint);

      return response;
    } catch (error) {
      console.error(`Failed to check if track is liked:`, error);
      throw error;
    }
  }

  /**
   * Get track recommendations
   * 
   * GET /tracks/recommendations?seed=trackId
   * 
   * Query Params:
   * - seed: string (track ID to base recommendations on)
   * - limit?: number (default: 20)
   * 
   * Response:
   * {
   *   data: [ track objects ],
   *   total: number
   * }
   */
  async getRecommendations(seedTrackId, params = {}) {
    try {
      const response = await axiosInstance.get(
        API_ENDPOINTS.TRACK.GET_RECOMMENDATIONS,
        { params: { seed: seedTrackId, ...params } }
      );

      return response;
    } catch (error) {
      console.error('Failed to get recommendations:', error);
      throw error;
    }
  }

  /**
   * Get user's top tracks
   * 
   * GET /tracks/top
   * 
   * Query Params:
   * - limit?: number (default: 50)
   * - timeRange?: 'short_term' | 'medium_term' | 'long_term'
   * 
   * Response:
   * {
   *   data: [ track objects ],
   *   total: number
   * }
   */
  async getTopTracks(params = {}) {
    try {
      const response = await axiosInstance.get(
        API_ENDPOINTS.TRACK.GET_TOP,
        { params }
      );

      return response;
    } catch (error) {
      console.error('Failed to get top tracks:', error);
      throw error;
    }
  }
}

/**
 * Search Service
 * 
 * Purpose: Global search across all content types
 * - Search tracks, artists, playlists
 * - Get search suggestions
 * 
 * Usage:
 * import SearchService from '../services/SearchService';
 * 
 * const results = await SearchService.globalSearch('query');
 */
class SearchService {
  /**
   * Global search across all content types
   * 
   * GET /search?q=query
   * 
   * Query Params:
   * - q: string (search query, required)
   * - types?: string[] ('track' | 'artist' | 'playlist', default: all)
   * - limit?: number (default: 20)
   * 
   * Response:
   * {
   *   tracks: [ track objects ],
   *   artists: [ artist objects ],
   *   playlists: [ playlist objects ]
   * }
   */
  async globalSearch(query, params = {}) {
    try {
      const response = await axiosInstance.get(
        API_ENDPOINTS.SEARCH.GLOBAL,
        { params: { q: query, ...params } }
      );

      return response;
    } catch (error) {
      console.error('Global search failed:', error);
      throw error;
    }
  }

  /**
   * Search only tracks
   * 
   * GET /search/tracks?q=query
   * 
   * Response:
   * {
   *   data: [ track objects ],
   *   total: number
   * }
   */
  async searchTracks(query, params = {}) {
    try {
      const response = await axiosInstance.get(
        API_ENDPOINTS.SEARCH.TRACKS,
        { params: { q: query, ...params } }
      );

      return response;
    } catch (error) {
      console.error('Track search failed:', error);
      throw error;
    }
  }

  /**
   * Search only artists
   * 
   * GET /search/artists?q=query
   * 
   * Response:
   * {
   *   data: [ artist objects ],
   *   total: number
   * }
   */
  async searchArtists(query, params = {}) {
    try {
      const response = await axiosInstance.get(
        API_ENDPOINTS.SEARCH.ARTISTS,
        { params: { q: query, ...params } }
      );

      return response;
    } catch (error) {
      console.error('Artist search failed:', error);
      throw error;
    }
  }

  /**
   * Search only playlists
   * 
   * GET /search/playlists?q=query
   * 
   * Response:
   * {
   *   data: [ playlist objects ],
   *   total: number
   * }
   */
  async searchPlaylists(query, params = {}) {
    try {
      const response = await axiosInstance.get(
        API_ENDPOINTS.SEARCH.PLAYLISTS,
        { params: { q: query, ...params } }
      );

      return response;
    } catch (error) {
      console.error('Playlist search failed:', error);
      throw error;
    }
  }
}

export { TrackService, SearchService };
export default {
  track: new TrackService(),
  search: new SearchService(),
};