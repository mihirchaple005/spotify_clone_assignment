/**
 * LikedSongsPage - Liked/Favorited Songs
 */

import React, { useEffect, useState } from 'react';
import { Play, Heart, Trash2 } from 'lucide-react';
import TrackService from '../../services/TrackService';
import { usePlayer } from '../../context/PlayerContext';

const LikedSongsPage = () => {
  const [likedTracks, setLikedTracks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { play } = usePlayer();

  useEffect(() => {
    fetchLikedTracks();
  }, []);

  const fetchLikedTracks = async () => {
    try {
      setIsLoading(true);
      // Using getTopTracks as a placeholder for liked tracks
      const response = await TrackService.getTopTracks({ limit: 100 });
      setLikedTracks(response.data || []);
    } catch (error) {
      console.error('Failed to fetch liked tracks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUnlikeTrack = async (trackId) => {
    try {
      await TrackService.unlikeTrack(trackId);
      setLikedTracks(likedTracks.filter(t => t.id !== trackId));
    } catch (error) {
      console.error('Error unliking track:', error);
    }
  };

  if (isLoading) {
    return <div className="text-center py-12 text-blue-300">Loading liked songs...</div>;
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8 bg-gradient-to-b from-red-600 to-blue-900 rounded-lg p-8 flex gap-6">
        <div className="w-48 h-48 rounded-lg bg-gradient-to-br from-red-500 to-red-700 flex-shrink-0 flex items-center justify-center">
          <span className="text-8xl">❤️</span>
        </div>

        <div className="flex flex-col justify-end flex-1">
          <p className="text-red-200 text-sm mb-2">PLAYLIST</p>
          <h1 className="text-5xl font-bold text-white mb-4">Liked Songs</h1>
          <p className="text-red-200 mb-6">Your personal collection of favorite tracks</p>
          <div className="flex gap-4">
            <button
              onClick={() => likedTracks.length > 0 && play(likedTracks[0].id)}
              className="flex items-center gap-2 px-8 py-3 rounded-full bg-red-500 text-white font-semibold hover:bg-red-600 transition-colors"
            >
              <Play className="w-5 h-5" fill="currentColor" />
              Play all
            </button>
          </div>
        </div>
      </div>

      {/* Tracks List */}
      <div className="space-y-2">
        {likedTracks.length === 0 ? (
          <div className="text-center py-12 text-blue-400">
            No liked songs yet. Start liking your favorite tracks!
          </div>
        ) : (
          likedTracks.map((track, idx) => (
            <LikedTrackItem
              key={track.id}
              index={idx + 1}
              track={track}
              onPlay={() => play(track.id)}
              onUnlike={() => handleUnlikeTrack(track.id)}
            />
          ))
        )}
      </div>
    </div>
  );
};

// Liked Track Item Component
const LikedTrackItem = ({ index, track, onPlay, onUnlike }) => (
  <div className="group bg-blue-900/20 hover:bg-blue-900/40 rounded-lg p-4 flex items-center justify-between transition-colors">
    <div className="flex items-center gap-4 flex-1">
      <span className="text-blue-400 font-semibold min-w-[2rem]">{index}</span>
      
      {track.album?.imageUrl && (
        <img
          src={track.album.imageUrl}
          alt={track.title}
          className="w-10 h-10 rounded object-cover"
        />
      )}

      <div className="flex-1">
        <p className="text-white font-medium">{track.title}</p>
        <p className="text-blue-400 text-sm">{track.artist?.name}</p>
      </div>

      <p className="text-blue-400 text-sm">
        {Math.floor(track.duration / 60)}:{String(track.duration % 60).padStart(2, '0')}
      </p>
    </div>

    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
      <button
        onClick={onPlay}
        className="p-2 hover:bg-blue-800 rounded-lg text-blue-400 hover:text-white transition-colors"
      >
        <Play className="w-5 h-5" fill="currentColor" />
      </button>

      <button
        onClick={onUnlike}
        className="p-2 hover:bg-blue-800 rounded-lg text-red-400 hover:text-red-300 transition-colors"
      >
        <Heart className="w-5 h-5" fill="currentColor" />
      </button>
    </div>
  </div>
);

export default LikedSongsPage;