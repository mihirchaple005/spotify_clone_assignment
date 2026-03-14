/**
 * PlaylistPage Component
 */
import React from 'react';
import { useParams } from 'react-router-dom';
import { Music, Play } from 'lucide-react';

export const PlaylistPage = () => {
  const { id } = useParams();

  return (
    <div>
      <div className="mb-8 bg-gradient-to-b from-blue-600 to-blue-900 rounded-lg p-8">
        <div className="flex items-end gap-6">
          <div className="w-40 h-40 rounded-lg bg-blue-800 flex items-center justify-center flex-shrink-0">
            <Music className="w-20 h-20 text-blue-600" />
          </div>
          <div>
            <p className="text-blue-300 text-sm mb-2">PLAYLIST</p>
            <h1 className="text-5xl font-bold text-white mb-4">Playlist {id}</h1>
            <p className="text-blue-300 mb-4">Created by Spotify Clone</p>
            <button className="flex items-center gap-2 px-8 py-3 rounded-full bg-blue-500 text-white font-semibold hover:bg-blue-600">
              <Play className="w-5 h-5" fill="currentColor" />
              Play
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="group bg-blue-900/20 hover:bg-blue-900/40 rounded p-3 flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <span className="text-blue-400 min-w-[2rem]">{i}</span>
              <div>
                <p className="text-white font-medium">Song {i}</p>
                <p className="text-blue-400 text-xs">Artist • Album</p>
              </div>
            </div>
            <button className="opacity-0 group-hover:opacity-100">
              <Play className="w-5 h-5 text-blue-400" fill="currentColor" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * SearchPage Component
 */
export const SearchPage = () => {
  return (
    <div>
      <h1 className="text-4xl font-bold text-white mb-8">Search</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {['Trending', 'Recently Played', 'Liked Songs', 'Top Artists', 'New Releases', 'Recommended', 'Playlists', 'Podcasts'].map((category, i) => (
          <div
            key={i}
            className="group bg-gradient-to-br from-blue-600 to-blue-900 rounded-lg p-6 hover:from-blue-500 hover:to-blue-800 transition-all cursor-pointer"
          >
            <h3 className="text-white font-bold text-lg">{category}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * LikedSongsPage Component
 */
export const LikedSongsPage = () => {
  return (
    <div>
      <div className="mb-8 bg-gradient-to-b from-red-600 to-blue-900 rounded-lg p-8">
        <div className="flex items-end gap-6">
          <div className="w-40 h-40 rounded-lg bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center flex-shrink-0">
            <span className="text-5xl">❤️</span>
          </div>
          <div>
            <p className="text-red-200 text-sm mb-2">PLAYLIST</p>
            <h1 className="text-5xl font-bold text-white mb-4">Liked Songs</h1>
            <p className="text-red-200 mb-4">Your personal collection</p>
            <button className="flex items-center gap-2 px-8 py-3 rounded-full bg-red-500 text-white font-semibold hover:bg-red-600">
              <Play className="w-5 h-5" fill="currentColor" />
              Play
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="group bg-blue-900/20 hover:bg-blue-900/40 rounded p-3 flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <span className="text-blue-400 min-w-[2rem]">{i}</span>
              <div>
                <p className="text-white font-medium">Liked Song {i}</p>
                <p className="text-blue-400 text-xs">Artist • Album</p>
              </div>
            </div>
            <button className="opacity-0 group-hover:opacity-100">
              <Play className="w-5 h-5 text-blue-400" fill="currentColor" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

/**
 * NotFoundPage Component
 */
export const NotFoundPage = () => {
  // eslint-disable-next-line no-undef
  const { useNavigate } = require('react-router-dom');
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <div className="text-8xl font-bold text-blue-400 mb-4">404</div>
      <h1 className="text-3xl font-bold text-white mb-2">Page Not Found</h1>
      <p className="text-blue-300 mb-8">The page you're looking for doesn't exist.</p>
      <button
        onClick={() => navigate('/')}
        className="px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600"
      >
        Back to Home
      </button>
    </div>
  );
};

// export default <Pagecompoent></Pagecompoent>;