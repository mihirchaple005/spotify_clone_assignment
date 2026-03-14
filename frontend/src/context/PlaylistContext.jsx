/**
 * PlaylistContext - Global Playlist State
 * Manages user playlists across app
 */

import React, { createContext, useContext, useEffect, useState } from 'react';
import PlaylistService from '../services/PlaylistService';

const PlaylistContext = createContext();

export const PlaylistProvider = ({ children }) => {
  const [playlists, setPlaylists] = useState([]);
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);
  const [playlistTracks, setPlaylistTracks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch playlists on mount
  useEffect(() => {
    fetchPlaylists();
  }, []);

  const fetchPlaylists = async () => {
    try {
      setError(null);
      setIsLoading(true);
      const response = await PlaylistService.getAllPlaylists();
      setPlaylists(response.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchPlaylist = async (id) => {
    try {
      setError(null);
      setIsLoading(true);
      const response = await PlaylistService.getPlaylist(id);
      setSelectedPlaylist(response);
      return response;
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const createPlaylist = async (data) => {
    try {
      setError(null);
      const response = await PlaylistService.createPlaylist(data);
      setPlaylists([...playlists, response]);
      return response;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deletePlaylist = async (id) => {
    try {
      setError(null);
      await PlaylistService.deletePlaylist(id);
      setPlaylists(playlists.filter(p => p.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const addTrackToPlaylist = async (playlistId, trackId) => {
    try {
      setError(null);
      await PlaylistService.addTrackToPlaylist(playlistId, trackId);
      if (selectedPlaylist?.id === playlistId) {
        await fetchPlaylist(playlistId);
      }
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const removeTrackFromPlaylist = async (playlistId, trackId) => {
    try {
      setError(null);
      await PlaylistService.removeTrackFromPlaylist(playlistId, trackId);
      if (selectedPlaylist?.id === playlistId) {
        await fetchPlaylist(playlistId);
      }
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const value = {
    playlists,
    selectedPlaylist,
    playlistTracks,
    isLoading,
    error,
    fetchPlaylists,
    fetchPlaylist,
    createPlaylist,
    deletePlaylist,
    addTrackToPlaylist,
    removeTrackFromPlaylist,
  };

  return (
    <PlaylistContext.Provider value={value}>{children}</PlaylistContext.Provider>
  );
};

export const usePlaylist = () => {
  const context = useContext(PlaylistContext);
  if (!context) {
    throw new Error('usePlaylist must be used within PlaylistProvider');
  }
  return context;
};