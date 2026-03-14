/**
 * HomePage - Full Implementation
 * Shows Recently Played, Top Tracks, Recommendations
 */

import React, { useEffect, useState } from 'react';
import { Play, Heart, MoreVertical } from 'lucide-react';
import TrackService from '../../services/TrackService';
import { usePlayer } from '../../context/PlayerContext';

const HomePage = () => {
  const [recentlyPlayed, setRecentlyPlayed] = useState([]);
  const [topTracks, setTopTracks] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const { play } = usePlayer();

  useEffect(() => {
    fetchHomeData();
  }, []);

  const fetchHomeData = async () => {
    try {
      setIsLoading(true);
      // Get top tracks for recommendations seed
      const top = await TrackService.getTopTracks({ limit: 5 });
      setTopTracks(top.data || []);

      // Get recommendations based on first top track
      if (top.data && top.data[0]) {
        const recs = await TrackService.getRecommendations(top.data[0].id);
        setRecommendations(recs.data || []);
      }

      // Mock recently played (would come from API in real app)
      setRecentlyPlayed(top.data?.slice(0, 3) || []);
    } catch (error) {
      console.error('Failed to fetch home data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-white mb-2">Welcome back!</h1>
        <p className="text-blue-300">Here's what's new in your music</p>
      </div>

      {/* Recently Played */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Recently Played</h2>
          <a href="#" className="text-blue-400 hover:text-blue-300 text-sm">
            See all
          </a>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentlyPlayed.map(track => (
            <TrackCard key={track.id} track={track} onPlay={() => play(track.id)} />
          ))}
        </div>
      </section>

      {/* Top Tracks */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Your Top Tracks</h2>
          <a href="#" className="text-blue-400 hover:text-blue-300 text-sm">
            See all
          </a>
        </div>
        <div className="space-y-2">
          {topTracks.slice(0, 5).map((track, idx) => (
            <TrackRow key={track.id} track={track} index={idx + 1} onPlay={() => play(track.id)} />
          ))}
        </div>
      </section>

      {/* Recommended */}
      <section>
        <h2 className="text-2xl font-bold text-white mb-6">Recommended For You</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {recommendations.slice(0, 4).map(track => (
            <TrackSmallCard key={track.id} track={track} onPlay={() => play(track.id)} />
          ))}
        </div>
      </section>
    </div>
  );
};

// Track Card Component
const TrackCard = ({ track, onPlay }) => (
  <div className="group bg-blue-900/30 hover:bg-blue-900/50 rounded-lg p-4 transition-colors cursor-pointer">
    <div className="w-full aspect-square bg-blue-800 rounded-lg mb-4 flex items-center justify-center overflow-hidden">
      <img
        src={track.album?.imageUrl}
        alt={track.title}
        className="w-full h-full object-cover"
      />
    </div>
    <h3 className="font-semibold text-white text-sm mb-1 truncate">{track.title}</h3>
    <p className="text-blue-400 text-xs truncate">{track.artist?.name}</p>
    <button
      onClick={onPlay}
      className="mt-3 w-full py-2 bg-blue-600 text-white rounded-full text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2"
    >
      <Play className="w-4 h-4" fill="currentColor" />
      Play
    </button>
  </div>
);

// Track Row Component
const TrackRow = ({ track, index, onPlay }) => (
  <div className="group bg-blue-900/20 hover:bg-blue-900/40 rounded-lg p-3 flex items-center justify-between transition-colors">
    <div className="flex items-center gap-4 flex-1">
      <span className="text-blue-400 font-semibold text-sm min-w-[2rem]">{index}.</span>
      <div className="flex-1">
        <p className="text-white font-medium text-sm">{track.title}</p>
        <p className="text-blue-400 text-xs">{track.artist?.name}</p>
      </div>
    </div>
    <button
      onClick={onPlay}
      className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-blue-800 rounded-lg"
    >
      <Play className="w-5 h-5 text-blue-400" fill="currentColor" />
    </button>
  </div>
);

// Small Track Card
const TrackSmallCard = ({ track, onPlay }) => (
  <div
    className="group bg-blue-900/30 hover:bg-blue-900/50 rounded-lg p-3 transition-colors cursor-pointer"
    onClick={onPlay}
  >
    <div className="w-full aspect-square bg-blue-800 rounded-lg mb-3 flex items-center justify-center overflow-hidden">
      <img
        src={track.album?.imageUrl}
        alt={track.title}
        className="w-full h-full object-cover"
      />
    </div>
    <h3 className="font-semibold text-white text-xs mb-1 line-clamp-2">{track.title}</h3>
    <p className="text-blue-400 text-xs line-clamp-1">{track.artist?.name}</p>
  </div>
);

export default HomePage;