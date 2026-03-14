/**
 * PlayerContext - Global Player State
 * Manages music playback state across app
 */

import React, { createContext, useContext, useState } from 'react';
import PlayerService from '../services/PlayerService';

const PlayerContext = createContext();

export const PlayerProvider = ({ children }) => {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(70);
  const [repeatMode, setRepeatMode] = useState('off'); // off, all, one
  const [isShuffle, setIsShuffle] = useState(false);
  const [queue, setQueue] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const play = async (trackId) => {
    try {
      setError(null);
      setIsLoading(true);
      const response = await PlayerService.play(trackId);
      setCurrentTrack(response.currentTrack);
      setIsPlaying(true);
      setCurrentTime(0);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const pause = async () => {
    try {
      setError(null);
      await PlayerService.pause();
      setIsPlaying(false);
    } catch (err) {
      setError(err.message);
    }
  };

  const resume = async () => {
    try {
      setError(null);
      await PlayerService.resume();
      setIsPlaying(true);
    } catch (err) {
      setError(err.message);
    }
  };

  const next = async () => {
    try {
      setError(null);
      const response = await PlayerService.next();
      setCurrentTrack(response.currentTrack);
      setCurrentTime(0);
    } catch (err) {
      setError(err.message);
    }
  };

  const previous = async () => {
    try {
      setError(null);
      const response = await PlayerService.previous();
      setCurrentTrack(response.currentTrack);
      setCurrentTime(0);
    } catch (err) {
      setError(err.message);
    }
  };

  const seek = async (seconds) => {
    try {
      setError(null);
      await PlayerService.setProgress(seconds);
      setCurrentTime(seconds);
    } catch (err) {
      setError(err.message);
    }
  };

  const setPlayerVolume = async (newVolume) => {
    try {
      setError(null);
      await PlayerService.setVolume(newVolume);
      setVolume(newVolume);
    } catch (err) {
      setError(err.message);
    }
  };

  const value = {
    // State
    currentTrack,
    isPlaying,
    currentTime,
    duration,
    volume,
    repeatMode,
    isShuffle,
    queue,
    isLoading,
    error,

    // Actions
    play,
    pause,
    resume,
    next,
    previous,
    seek,
    setPlayerVolume,
    setCurrentTime,
    setDuration,
    setRepeatMode,
    setIsShuffle,
    setQueue,
  };

  return (
    <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
  );
};

export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used within PlayerProvider');
  }
  return context;
};