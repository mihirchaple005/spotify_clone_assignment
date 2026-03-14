/**
 * PlaylistPage - Full Implementation
 * Shows playlist details and tracks
 */

import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Play, Heart, Trash2, MoreVertical } from 'lucide-react';
import PlaylistService from '../services/PlaylistService';
import TrackService from '../../services/TrackService';
import { usePlayer } from '../../context/PlayerContext';
import { usePlaylist } from '../context/PlaylistContext';

const PlaylistPage = () => {
  const { id } = useParams();
  const [playlist, setPlaylist] = useState(null);
  const [tracks, setTracks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [likedTracks, setLikedTracks] = useState(new Set());
  const { play } = usePlayer();
  const { deletePlaylist } = usePlaylist();

  useEffect(() => {
    fetchPlaylistData();
  }, [id]);

  const fetchPlaylistData = async () => {
    try {
      setIsLoading(true);
      const playlistData = await PlaylistService.getPlaylist(id);
      setPlaylist(playlistData);
      
      if (playlistData.tracks) {
        setTracks(playlistData.tracks);
      }

      // Check which tracks are liked
      const liked = new Set();
      for (const track of playlistData.tracks || []) {
        try {
          const isLiked = await TrackService.isTrackLiked(track.id);
          if (isLiked.isLiked) {
            liked.add(track.id);
          }
        } catch (err) {
          console.error('Error checking liked status:', err);
        }
      }
      setLikedTracks(liked);
    } catch (error) {
      console.error('Failed to fetch playlist:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePlayTrack = (trackId) => {
    play(trackId);
  };

  const handleLikeTrack = async (trackId) => {
    try {
      if (likedTracks.has(trackId)) {
        await TrackService.unlikeTrack(trackId);
        setLikedTracks(prev => {
          const newSet = new Set(prev);
          newSet.delete(trackId);
          return newSet;
        });
      } else {
        await TrackService.likeTrack(trackId);
        setLikedTracks(prev => new Set(prev).add(trackId));
      }
    } catch (error) {
      console.error('Error liking/unliking track:', error);
    }
  };

  const handleRemoveTrack = async (trackId) => {
    try {
      await PlaylistService.removeTrackFromPlaylist(id, trackId);
      setTracks(tracks.filter(t => t.id !== trackId));
    } catch (error) {
      console.error('Error removing track:', error);
    }
  };

  const handleDeletePlaylist = async () => {
    if (window.confirm('Delete this playlist?')) {
      try {
        await deletePlaylist(id);
        window.location.href = '/';
      } catch (error) {
        console.error('Error deleting playlist:', error);
      }
    }
  };

  if (isLoading) {
    return <div className="text-center py-12 text-blue-300">Loading playlist...</div>;
  }

  if (!playlist) {
    return <div className="text-center py-12 text-red-400">Playlist not found</div>;
  }

  return (
    <div>
      {/* Header with Cover */}
      <div className="mb-8 bg-gradient-to-b from-blue-600 to-blue-900 rounded-lg p-8 flex gap-6">
        <div className="w-48 h-48 rounded-lg bg-blue-800 flex-shrink-0 flex items-center justify-center overflow-hidden">
          {playlist.imageUrl ? (
            <img
              src={playlist.imageUrl}
              alt={playlist.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="text-6xl">🎵</div>
          )}
        </div>

        <div className="flex flex-col justify-end flex-1">
          <p className="text-blue-300 text-sm mb-2">PLAYLIST</p>
          <h1 className="text-5xl font-bold text-white mb-4">{playlist.name}</h1>
          {playlist.description && (
            <p className="text-blue-300 mb-4">{playlist.description}</p>
          )}
          <p className="text-blue-400 text-sm mb-6">
            {playlist.trackCount || tracks.length} songs • {playlist.owner?.name || 'You'}
          </p>
          <div className="flex gap-4">
            <button
              onClick={() => tracks.length > 0 && handlePlayTrack(tracks[0].id)}
              className="flex items-center gap-2 px-8 py-3 rounded-full bg-blue-500 text-white font-semibold hover:bg-blue-600 transition-colors"
            >
              <Play className="w-5 h-5" fill="currentColor" />
              Play
            </button>
            <button
              onClick={handleDeletePlaylist}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-red-600/20 text-red-400 border border-red-600/50 hover:bg-red-600/30 transition-colors"
            >
              <Trash2 className="w-5 h-5" />
              Delete
            </button>
          </div>
        </div>
      </div>

      {/* Tracks List */}
      <div className="space-y-2">
        {tracks.length === 0 ? (
          <div className="text-center py-12 text-blue-400">
            No tracks in this playlist yet
          </div>
        ) : (
          tracks.map((track, idx) => (
            <TrackListItem
              key={track.id}
              index={idx + 1}
              track={track}
              isLiked={likedTracks.has(track.id)}
              onPlay={() => handlePlayTrack(track.id)}
              onLike={() => handleLikeTrack(track.id)}
              onRemove={() => handleRemoveTrack(track.id)}
            />
          ))
        )}
      </div>
    </div>
  );
};

// Track List Item Component
const TrackListItem = ({ index, track, isLiked, onPlay, onLike, onRemove }) => (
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
        onClick={onLike}
        className={`p-2 hover:bg-blue-800 rounded-lg transition-colors ${
          isLiked ? 'text-red-400' : 'text-blue-400 hover:text-white'
        }`}
      >
        <Heart className="w-5 h-5" fill={isLiked ? 'currentColor' : 'none'} />
      </button>

      <button
        onClick={onRemove}
        className="p-2 hover:bg-blue-800 rounded-lg text-blue-400 hover:text-red-400 transition-colors"
      >
        <Trash2 className="w-5 h-5" />
      </button>

      <button className="p-2 hover:bg-blue-800 rounded-lg text-blue-400 hover:text-white transition-colors">
        <MoreVertical className="w-5 h-5" />
      </button>
    </div>
  </div>
);

export default PlaylistPage;