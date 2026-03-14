/**
 * Player Component
 * 
 * Purpose: Bottom music player with playback controls and progress tracking
 * 
 * Features:
 * - Current playing song display
 * - Play/Pause controls
 * - Previous/Next navigation
 * - Progress bar with seek functionality
 * - Volume control
 * - Duration display
 * - Shuffle and repeat modes
 * - Queue management
 * - Responsive design
 * 
 * Why separate:
 * - Complex component with multiple controls
 * - Reusable across all pages
 * - Manages playback state (will integrate with Context in Step 6)
 * - Handles user interactions
 * 
 * Data Flow:
 * 1. Player displays current track
 * 2. User clicks control (play, pause, next, etc.)
 * 3. Handler updates player state
 * 4. UI updates to reflect state
 * 5. Will connect to PlayerContext in Step 6
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  MoreVertical,
  Repeat,
  Shuffle,
  List,
  Maximize2,
  Music
} from 'lucide-react';

const Player = () => {
  // Mock current track (will be replaced with real data in Step 6)
  const [currentTrack, setCurrentTrack] = useState({
    id: 1,
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    duration: 200, // in seconds
    cover: null,
  });

  // Player state
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(70);
  const [repeatMode, setRepeatMode] = useState('off'); // off, one, all
  const [isShuffle, setIsShuffle] = useState(false);
  const [showVolumeControl, setShowVolumeControl] = useState(false);
  const progressBarRef = useRef(null);
  const volumeRef = useRef(null);

  // Handle progress bar click
  const handleProgressClick = (e) => {
    if (!progressBarRef.current) return;
    const bounds = progressBarRef.current.getBoundingClientRect();
    const percent = (e.clientX - bounds.left) / bounds.width;
    const newTime = percent * currentTrack.duration;
    setCurrentTime(newTime);
  };

  // Close volume control when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (volumeRef.current && !volumeRef.current.contains(event.target)) {
        setShowVolumeControl(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Format time (seconds to MM:SS)
  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return '0:00';
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs.toString().padStart(2, '0')}`;
  };

  // Calculate progress percentage
  const progressPercent = (currentTime / currentTrack.duration) * 100;

  return (
    <footer className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-blue-950 to-blue-900/95 border-t border-blue-800 backdrop-blur-sm">
      <div className="px-4 sm:px-6 lg:px-8 py-4">
        {/* Top: Progress Bar */}
        <div className="mb-4">
          <div
            ref={progressBarRef}
            onClick={handleProgressClick}
            className="
              w-full h-1 bg-blue-800 rounded-full
              cursor-pointer group hover:h-1.5
              transition-all duration-200
            "
          >
            <div
              className="h-full bg-gradient-to-r from-blue-400 to-blue-500 rounded-full transition-all duration-100"
              style={{ width: `${progressPercent}%` }}
            >
              <div className="flex justify-end h-full">
                <div className="w-3 h-3 bg-white rounded-full transform translate-y-1 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </div>
          <div className="flex justify-between text-xs text-blue-400 mt-1">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(currentTrack.duration)}</span>
          </div>
        </div>

        {/* Main Player Controls */}
        <div className="grid grid-cols-3 gap-4 items-center">
          {/* Left: Track Info */}
          <div className="flex items-center gap-3 min-w-0">
            {currentTrack.cover ? (
              <img
                src={currentTrack.cover}
                alt={currentTrack.title}
                className="w-12 h-12 rounded-lg object-cover"
              />
            ) : (
              <div className="w-12 h-12 rounded-lg bg-blue-800 flex items-center justify-center flex-shrink-0">
                <Music className="w-6 h-6 text-blue-400" />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">
                {currentTrack.title}
              </p>
              <p className="text-xs text-blue-400 truncate">
                {currentTrack.artist}
              </p>
            </div>
          </div>

          {/* Center: Playback Controls */}
          <div className="flex items-center justify-center gap-4">
            {/* Shuffle Button */}
            <button
              onClick={() => setIsShuffle(!isShuffle)}
              className={`
                p-1.5 rounded-lg transition-all duration-200
                ${
                  isShuffle
                    ? 'bg-blue-600 text-white'
                    : 'text-blue-400 hover:text-white'
                }
              `}
              title="Shuffle"
            >
              <Shuffle className="w-4 h-4" />
            </button>

            {/* Previous Button */}
            <button
              onClick={() => setCurrentTime(0)}
              className="
                p-2 text-blue-300 hover:text-white
                hover:bg-blue-800 rounded-full
                transition-colors
              "
              title="Previous"
            >
              <SkipBack className="w-5 h-5" />
            </button>

            {/* Play/Pause Button */}
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="
                p-3 rounded-full
                bg-blue-500 text-white
                hover:bg-blue-600
                transition-all duration-200
                shadow-lg hover:shadow-blue-500/50
              "
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 fill-current" />
              ) : (
                <Play className="w-6 h-6 fill-current ml-0.5" />
              )}
            </button>

            {/* Next Button */}
            <button
              onClick={() => {
                if (repeatMode === 'one') {
                  setCurrentTime(0);
                } else {
                  // Simulate next track
                  setCurrentTime(0);
                }
              }}
              className="
                p-2 text-blue-300 hover:text-white
                hover:bg-blue-800 rounded-full
                transition-colors
              "
              title="Next"
            >
              <SkipForward className="w-5 h-5" />
            </button>

            {/* Repeat Button */}
            <button
              onClick={() => {
                const modes = ['off', 'all', 'one'];
                const current = modes.indexOf(repeatMode);
                setRepeatMode(modes[(current + 1) % modes.length]);
              }}
              className={`
                p-1.5 rounded-lg transition-all duration-200
                ${
                  repeatMode !== 'off'
                    ? 'bg-blue-600 text-white'
                    : 'text-blue-400 hover:text-white'
                }
              `}
              title="Repeat"
            >
              <Repeat className="w-4 h-4" />
              {repeatMode === 'one' && (
                <span className="text-xs font-bold ml-0.5">1</span>
              )}
            </button>
          </div>

          {/* Right: Volume and More */}
          <div className="flex items-center justify-end gap-3">
            {/* Queue Button */}
            <button
              className="
                hidden sm:flex p-1.5 text-blue-300 hover:text-white
                hover:bg-blue-800 rounded-lg
                transition-colors
              "
              title="Queue"
            >
              <List className="w-4 h-4" />
            </button>

            {/* Volume Control */}
            <div className="relative" ref={volumeRef}>
              <button
                onClick={() => setShowVolumeControl(!showVolumeControl)}
                className="
                  p-1.5 text-blue-300 hover:text-white
                  hover:bg-blue-800 rounded-lg
                  transition-colors
                "
                title="Volume"
              >
                <Volume2 className="w-4 h-4" />
              </button>

              {showVolumeControl && (
                <div className="absolute bottom-full right-0 mb-3 bg-blue-900 border border-blue-700 rounded-lg p-3 shadow-lg">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={(e) => setVolume(parseInt(e.target.value))}
                    className="w-20 h-1 bg-blue-800 rounded-full appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #0369a1 0%, #0369a1 ${volume}%, #1e3a8a ${volume}%, #1e3a8a 100%)`
                    }}
                  />
                  <p className="text-xs text-blue-300 mt-2 text-center">{volume}%</p>
                </div>
              )}
            </div>

            {/* Expand Button */}
            <button
              className="
                hidden lg:flex p-1.5 text-blue-300 hover:text-white
                hover:bg-blue-800 rounded-lg
                transition-colors
              "
              title="Expand player"
            >
              <Maximize2 className="w-4 h-4" />
            </button>

            {/* More Options */}
            <button
              className="
                p-1.5 text-blue-300 hover:text-white
                hover:bg-blue-800 rounded-lg
                transition-colors
              "
              title="More options"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Player;