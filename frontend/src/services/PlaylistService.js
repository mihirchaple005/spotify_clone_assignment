/**
 * Playlist Service
 * 
 * Purpose: Handle all playlist-related API calls
 * 
 * Methods:
 * - getAllPlaylists()
 * - getPlaylist(id)
 * - createPlaylist(name, description)
 * - updatePlaylist(id, data)
 * - deletePlaylist(id)
 * - addTrackToPlaylist(playlistId, trackId)
 * - removeTrackFromPlaylist(playlistId, trackId)
 * - getPlaylistTracks(id)
 * 
 * Usage:
 * import PlaylistService from '../services/PlaylistService';
 * 
 * const playlists = await PlaylistService.getAllPlaylists();
 * const playlist = await PlaylistService.getPlaylist('playlist-123');
 */

import axiosInstance from '../config/axiosInstance';
import { API_ENDPOINTS } from '../config/apiConfig';

class PlaylistService {
  /**
   * Get all user playlists
   * 
   * GET /playlists
   * 
   * Query Params:
   * - limit?: number (default: 50)
   * - offset?: number (default: 0)
   * - sortBy?: 'name' | 'created' | 'updated' (default: 'created')
   * 
   * Response:
   * {
   *   data: [
   *     {
   *       id: string,
   *       name: string,
   *       description?: string,
   *       imageUrl?: string,
   *       trackCount: number,
   *       owner: { id, name, avatar? },
   *       isPublic: boolean,
   *       createdAt: string,
   *       updatedAt: string
   *     }
   *   ],
   *   total: number,
   *   limit: number,
   *   offset: number
   * }
   */
  async getAllPlaylists(params = {}) {
    try {
      const response = await axiosInstance.get(
        API_ENDPOINTS.PLAYLIST.GET_ALL,
        { params }
      );

      return response;
    } catch (error) {
      console.error('Failed to fetch playlists:', error);
      throw error;
    }
  }

  /**
   * Get single playlist with details
   * 
   * GET /playlists/:id
   * 
   * Response:
   * {
   *   id: string,
   *   name: string,
   *   description?: string,
   *   imageUrl?: string,
   *   trackCount: number,
   *   owner: { id, name, avatar? },
   *   isPublic: boolean,
   *   createdAt: string,
   *   updatedAt: string,
   *   tracks: [ { id, title, artist, album, duration } ]
   * }
   */
  async getPlaylist(id) {
    try {
      const endpoint = API_ENDPOINTS.PLAYLIST.GET_ONE.replace(':id', id);
      const response = await axiosInstance.get(endpoint);

      return response;
    } catch (error) {
      console.error(`Failed to fetch playlist ${id}:`, error);
      throw error;
    }
  }

  /**
   * Create new playlist
   * 
   * POST /playlists
   * 
   * Request:
   * {
   *   name: string (required),
   *   description?: string,
   *   isPublic?: boolean (default: false),
   *   image?: File (optional, for cover image)
   * }
   * 
   * Response:
   * {
   *   id: string,
   *   name: string,
   *   description?: string,
   *   owner: { id, name },
   *   trackCount: 0,
   *   isPublic: boolean,
   *   createdAt: string
   * }
   */
  async createPlaylist(data) {
    try {
      const response = await axiosInstance.post(
        API_ENDPOINTS.PLAYLIST.CREATE,
        data
      );

      return response;
    } catch (error) {
      console.error('Failed to create playlist:', error);
      throw error;
    }
  }

  /**
   * Update playlist details
   * 
   * PUT /playlists/:id
   * 
   * Request:
   * {
   *   name?: string,
   *   description?: string,
   *   isPublic?: boolean,
   *   image?: File
   * }
   * 
   * Response: Updated playlist object
   */
  async updatePlaylist(id, data) {
    try {
      const endpoint = API_ENDPOINTS.PLAYLIST.UPDATE.replace(':id', id);
      const response = await axiosInstance.put(endpoint, data);

      return response;
    } catch (error) {
      console.error(`Failed to update playlist ${id}:`, error);
      throw error;
    }
  }

  /**
   * Delete playlist
   * 
   * DELETE /playlists/:id
   * 
   * Response:
   * {
   *   message: string,
   *   id: string
   * }
   */
  async deletePlaylist(id) {
    try {
      const endpoint = API_ENDPOINTS.PLAYLIST.DELETE.replace(':id', id);
      const response = await axiosInstance.delete(endpoint);

      return response;
    } catch (error) {
      console.error(`Failed to delete playlist ${id}:`, error);
      throw error;
    }
  }

  /**
   * Add track to playlist
   * 
   * POST /playlists/:id/tracks
   * 
   * Request:
   * {
   *   trackId: string
   * }
   * 
   * Response:
   * {
   *   message: string,
   *   track: { id, title, artist }
   * }
   */
  async addTrackToPlaylist(playlistId, trackId) {
    try {
      const endpoint = API_ENDPOINTS.PLAYLIST.ADD_TRACK.replace(':id', playlistId);
      const response = await axiosInstance.post(endpoint, { trackId });

      return response;
    } catch (error) {
      console.error(`Failed to add track to playlist:`, error);
      throw error;
    }
  }

  /**
   * Remove track from playlist
   * 
   * DELETE /playlists/:id/tracks/:trackId
   * 
   * Response:
   * {
   *   message: string,
   *   trackId: string
   * }
   */
  async removeTrackFromPlaylist(playlistId, trackId) {
    try {
      let endpoint = API_ENDPOINTS.PLAYLIST.REMOVE_TRACK
        .replace(':id', playlistId)
        .replace(':trackId', trackId);
      const response = await axiosInstance.delete(endpoint);

      return response;
    } catch (error) {
      console.error(`Failed to remove track from playlist:`, error);
      throw error;
    }
  }

  /**
   * Get all tracks in a playlist
   * 
   * GET /playlists/:id/tracks
   * 
   * Query Params:
   * - limit?: number
   * - offset?: number
   * - sortBy?: 'added' | 'title' | 'artist'
   * 
   * Response:
   * {
   *   data: [ { id, title, artist, album, duration, addedAt } ],
   *   total: number,
   *   limit: number,
   *   offset: number
   * }
   */
  async getPlaylistTracks(id, params = {}) {
    try {
      const endpoint = API_ENDPOINTS.PLAYLIST.GET_TRACKS.replace(':id', id);
      const response = await axiosInstance.get(endpoint, { params });

      return response;
    } catch (error) {
      console.error(`Failed to fetch playlist tracks:`, error);
      throw error;
    }
  }
}

// Export singleton instance
export default new PlaylistService();