/**
 * Player Service
 * 
 * Purpose: Handle music playback control API calls
 * - Play/Pause tracks
 * - Navigate tracks (next/previous)
 * - Control progress and volume
 * - Get queue and current playback state
 * 
 * Note: This handles backend playback state
 * Actual audio playback will be handled by HTML5 Audio in Step 7
 * 
 * Usage:
 * import PlayerService from '../services/PlayerService';
 * 
 * await PlayerService.play('track-123');
 * await PlayerService.pause();
 */

import axiosInstance from '../config/axiosInstance';
import { API_ENDPOINTS } from '../config/apiConfig';

class PlayerService {
  /**
   * Get current playback state
   * 
   * GET /player/current
   * 
   * Response:
   * {
   *   isPlaying: boolean,
   *   currentTrack?: {
   *     id: string,
   *     title: string,
   *     artist: { id, name },
   *     album: { id, name, imageUrl },
   *     duration: number,
   *     currentTime: number
   *   },
   *   volume: number (0-100),
   *   isMuted: boolean,
   *   repeat: 'off' | 'all' | 'one',
   *   shuffle: boolean
   * }
   */
  async getCurrentPlayback() {
    try {
      const response = await axiosInstance.get(
        API_ENDPOINTS.PLAYER.GET_CURRENT
      );

      return response;
    } catch (error) {
      console.error('Failed to get current playback:', error);
      throw error;
    }
  }

  /**
   * Play a track
   * 
   * POST /player/play
   * 
   * Request:
   * {
   *   trackId: string
   * }
   * 
   * Response:
   * {
   *   message: string,
   *   isPlaying: true,
   *   currentTrack: { ...track details }
   * }
   */
  async play(trackId) {
    try {
      const response = await axiosInstance.post(
        API_ENDPOINTS.PLAYER.PLAY,
        { trackId }
      );

      return response;
    } catch (error) {
      console.error('Failed to play track:', error);
      throw error;
    }
  }

  /**
   * Resume playback
   * 
   * POST /player/play
   * (without trackId resumes current track)
   * 
   * Response:
   * {
   *   message: string,
   *   isPlaying: true
   * }
   */
  async resume() {
    try {
      const response = await axiosInstance.post(
        API_ENDPOINTS.PLAYER.PLAY
      );

      return response;
    } catch (error) {
      console.error('Failed to resume playback:', error);
      throw error;
    }
  }

  /**
   * Pause playback
   * 
   * POST /player/pause
   * 
   * Response:
   * {
   *   message: string,
   *   isPlaying: false,
   *   currentTime: number
   * }
   */
  async pause() {
    try {
      const response = await axiosInstance.post(
        API_ENDPOINTS.PLAYER.PAUSE
      );

      return response;
    } catch (error) {
      console.error('Failed to pause playback:', error);
      throw error;
    }
  }

  /**
   * Skip to next track
   * 
   * POST /player/next
   * 
   * Response:
   * {
   *   message: string,
   *   currentTrack: { ...new track details }
   * }
   */
  async next() {
    try {
      const response = await axiosInstance.post(
        API_ENDPOINTS.PLAYER.NEXT
      );

      return response;
    } catch (error) {
      console.error('Failed to skip to next track:', error);
      throw error;
    }
  }

  /**
   * Go to previous track
   * 
   * POST /player/previous
   * 
   * Response:
   * {
   *   message: string,
   *   currentTrack: { ...previous track details }
   * }
   */
  async previous() {
    try {
      const response = await axiosInstance.post(
        API_ENDPOINTS.PLAYER.PREVIOUS
      );

      return response;
    } catch (error) {
      console.error('Failed to go to previous track:', error);
      throw error;
    }
  }

  /**
   * Set playback progress
   * 
   * POST /player/progress
   * 
   * Request:
   * {
   *   progress: number (seconds),
   *   trackId?: string
   * }
   * 
   * Response:
   * {
   *   message: string,
   *   currentTime: number
   * }
   */
  async setProgress(seconds, trackId = null) {
    try {
      const data = { progress: seconds };
      if (trackId) data.trackId = trackId;

      const response = await axiosInstance.post(
        API_ENDPOINTS.PLAYER.SET_PROGRESS,
        data
      );

      return response;
    } catch (error) {
      console.error('Failed to set progress:', error);
      throw error;
    }
  }

  /**
   * Set volume level
   * 
   * POST /player/volume
   * 
   * Request:
   * {
   *   volume: number (0-100)
   * }
   * 
   * Response:
   * {
   *   message: string,
   *   volume: number
   * }
   */
  async setVolume(volume) {
    try {
      // Ensure volume is between 0 and 100
      const normalizedVolume = Math.max(0, Math.min(100, volume));

      const response = await axiosInstance.post(
        API_ENDPOINTS.PLAYER.SET_VOLUME,
        { volume: normalizedVolume }
      );

      return response;
    } catch (error) {
      console.error('Failed to set volume:', error);
      throw error;
    }
  }

  /**
   * Get queue
   * 
   * GET /player/queue
   * 
   * Query Params:
   * - limit?: number (default: 50)
   * - offset?: number (default: 0)
   * 
   * Response:
   * {
   *   data: [
   *     {
   *       id: string,
   *       title: string,
   *       artist: { id, name },
   *       duration: number,
   *       position: number
   *     }
   *   ],
   *   currentPosition: number,
   *   total: number
   * }
   */
  async getQueue(params = {}) {
    try {
      const response = await axiosInstance.get(
        API_ENDPOINTS.PLAYER.GET_QUEUE,
        { params }
      );

      return response;
    } catch (error) {
      console.error('Failed to get queue:', error);
      throw error;
    }
  }
}

export default new PlayerService();