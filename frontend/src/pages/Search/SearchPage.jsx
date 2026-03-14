/**
 * SearchPage - Search Functionality
 * Shows search results for tracks, artists, playlists
 */

import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Play, Heart } from 'lucide-react';
import SearchService from '../services/SearchService';
import TrackService from '../../services/TrackService';
import { usePlayer } from '../../context/PlayerContext';

const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  
  const [tracks, setTracks] = useState([]);
  const [artists, setArtists] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [likedTracks, setLikedTracks] = useState(new Set());
  const { play } = usePlayer();

  useEffect(() => {
    if (query) {
      performSearch();
    }
  }, [query]);

  const performSearch = async () => {
    try {
      setIsLoading(true);
      const results = await SearchService.globalSearch(query);
      
      setTracks(results.tracks || []);
      setArtists(results.artists || []);
      setPlaylists(results.playlists || []);

      // Check liked status for tracks
      const liked = new Set();
      for (const track of results.tracks || []) {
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
      console.error('Search failed:', error);
    } finally {
      setIsLoading(false);
    }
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

  if (isLoading) {
    return <div className="text-center py-12 text-blue-300">Searching...</div>;
  }

  const hasResults = tracks.length > 0 || artists.length > 0 || playlists.length > 0;

  return (
    <div className="space-y-10">
      {/* Search Header */}
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Search results for "{query}"</h1>
        <p className="text-blue-300">
          {tracks.length} songs • {artists.length} artists • {playlists.length} playlists
        </p>
      </div>

      {!hasResults ? (
        <div className="text-center py-12 text-blue-400">
          No results found for "{query}"
        </div>
      ) : (
        <>
          {/* Tracks Section */}
          {tracks.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-6">Songs</h2>
              <div className="space-y-2">
                {tracks.slice(0, 5).map((track, idx) => (
                  <TrackSearchResult
                    key={track.id}
                    index={idx + 1}
                    track={track}
                    isLiked={likedTracks.has(track.id)}
                    onPlay={() => play(track.id)}
                    onLike={() => handleLikeTrack(track.id)}
                  />
                ))}
              </div>
              {tracks.length > 5 && (
                <button className="mt-6 px-6 py-2 border border-blue-600 text-blue-400 rounded-full hover:bg-blue-600/20 transition-colors">
                  View all songs ({tracks.length})
                </button>
              )}
            </section>
          )}

          {/* Artists Section */}
          {artists.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-6">Artists</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {artists.slice(0, 4).map(artist => (
                  <div
                    key={artist.id}
                    className="bg-blue-900/30 hover:bg-blue-900/50 rounded-lg p-4 text-center transition-colors cursor-pointer"
                  >
                    {artist.imageUrl && (
                      <img
                        src={artist.imageUrl}
                        alt={artist.name}
                        className="w-full aspect-square rounded-lg mb-4 object-cover"
                      />
                    )}
                    <p className="font-semibold text-white">{artist.name}</p>
                    <p className="text-blue-400 text-sm">Artist</p>
                  </div>
                ))}
              </div>
              {artists.length > 4 && (
                <button className="mt-6 px-6 py-2 border border-blue-600 text-blue-400 rounded-full hover:bg-blue-600/20 transition-colors">
                  View all artists ({artists.length})
                </button>
              )}
            </section>
          )}

          {/* Playlists Section */}
          {playlists.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-white mb-6">Playlists</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {playlists.slice(0, 4).map(playlist => (
                  <div
                    key={playlist.id}
                    className="group bg-blue-900/30 hover:bg-blue-900/50 rounded-lg p-4 transition-colors cursor-pointer"
                  >
                    <div className="w-full aspect-square bg-blue-800 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
                      {playlist.imageUrl ? (
                        <img
                          src={playlist.imageUrl}
                          alt={playlist.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="text-4xl">🎵</div>
                      )}
                      <button className="absolute opacity-0 group-hover:opacity-100 transition-opacity p-3 bg-blue-500 rounded-full">
                        <Play className="w-6 h-6 text-white" fill="currentColor" />
                      </button>
                    </div>
                    <p className="font-semibold text-white text-sm">{playlist.name}</p>
                    <p className="text-blue-400 text-xs">{playlist.trackCount || 0} songs</p>
                  </div>
                ))}
              </div>
              {playlists.length > 4 && (
                <button className="mt-6 px-6 py-2 border border-blue-600 text-blue-400 rounded-full hover:bg-blue-600/20 transition-colors">
                  View all playlists ({playlists.length})
                </button>
              )}
            </section>
          )}
        </>
      )}
    </div>
  );
};

// Track Search Result Component
const TrackSearchResult = ({ index, track, isLiked, onPlay, onLike }) => (
  <div className="group bg-blue-900/20 hover:bg-blue-900/40 rounded-lg p-4 flex items-center justify-between transition-colors">
    <div className="flex items-center gap-4 flex-1">
      <span className="text-blue-400 min-w-[2rem]">{index}</span>
      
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
    </div>
  </div>
);

export default SearchPage;