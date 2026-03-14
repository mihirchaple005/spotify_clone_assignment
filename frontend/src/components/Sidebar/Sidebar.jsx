/**
 * Sidebar Component
 * 
 * Purpose: Left navigation sidebar with menu and playlists
 * 
 * Features:
 * - Navigation menu (Home, Search, Liked Songs)
 * - Playlists section
 * - Create playlist button
 * - Scroll for many playlists
 * - Responsive collapse on mobile
 * 
 * Why separate:
 * - Complex component with multiple sections
 * - Reusable across all pages
 * - Handles navigation
 * - Manages playlist list
 * 
 * Architecture:
 * Sidebar
 * ├── Logo/Branding
 * ├── Navigation Menu
 * │   ├── Home
 * │   ├── Search
 * │   └── Liked Songs
 * └── Playlists Section
 *     ├── Create Playlist Button
 *     ├── Playlist 1
 *     ├── Playlist 2
 *     └── ...more playlists
 */

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Search, 
  Heart, 
  Plus, 
  Music,
  ChevronDown
} from 'lucide-react';

const Sidebar = ({ isOpen = true, onClose }) => {
  const location = useLocation();
  const [playlists, setPlaylists] = useState([]);
  const [isLoadingPlaylists, setIsLoadingPlaylists] = useState(false);

  // Simulate fetching playlists (will be replaced with real API in Step 5)
  useEffect(() => {
    // Mock playlists for now
    const mockPlaylists = [
      { id: 1, name: 'Workout Mix', songs: 45 },
      { id: 2, name: 'Chill Vibes', songs: 38 },
      { id: 3, name: 'Road Trip', songs: 52 },
      { id: 4, name: 'Study Focus', songs: 31 },
      { id: 5, name: '80s Classics', songs: 67 },
      { id: 6, name: 'New Discoveries', songs: 25 },
      { id: 7, name: 'Party Anthems', samples: 89 },
    ];
    setPlaylists(mockPlaylists);
  }, []);

  // Check if current route is active
  const isActive = (path) => location.pathname === path;

  // Navigation menu items
  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Search, label: 'Search', path: '/search' },
    { icon: Heart, label: 'Liked Songs', path: '/liked' },
  ];

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 lg:hidden z-30"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`
          fixed lg:relative
          left-0 top-0 bottom-0
          w-64 bg-blue-950 border-r border-blue-800
          transform transition-transform duration-300 ease-in-out
          lg:translate-x-0 z-40
          flex flex-col h-screen lg:h-[calc(100vh-6rem)]
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
          overflow-hidden
        `}
      >
        {/* Header */}
        <div className="p-6 border-b border-blue-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
              <Music className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-xl font-bold text-white leading-none">
                Spotify
              </h1>
              <p className="text-xs text-blue-300 mt-1">Clone</p>
            </div>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 overflow-y-auto">
          {/* Menu Section */}
          <div className="px-4 py-6 space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg
                    transition-all duration-200
                    group
                    ${
                      active
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'text-blue-300 hover:text-white hover:bg-blue-900/50'
                    }
                  `}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="font-medium">{item.label}</span>
                  {active && (
                    <div className="ml-auto w-1 h-6 bg-blue-300 rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Playlists Section */}
          <div className="px-4 py-4 border-t border-blue-800">
            {/* Section Header */}
            <div className="flex items-center justify-between mb-4 px-2">
              <h2 className="text-xs font-bold text-blue-200 uppercase tracking-wider">
                Your Playlists
              </h2>
              <button
                className={`
                  p-1.5 rounded-md
                  bg-blue-900/50 text-blue-300
                  hover:bg-blue-800 hover:text-white
                  transition-all duration-200
                  group
                `}
                title="Create new playlist"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Playlists List */}
            <div className="space-y-1">
              {playlists.length === 0 ? (
                <div className="text-center py-8 text-blue-400 text-sm">
                  <p>No playlists yet</p>
                  <p className="text-xs text-blue-500 mt-2">Create one to get started!</p>
                </div>
              ) : (
                playlists.map((playlist) => (
                  <Link
                    key={playlist.id}
                    to={`/playlist/${playlist.id}`}
                    onClick={onClose}
                    className={`
                      flex items-center justify-between
                      px-3 py-2.5 rounded-lg
                      transition-all duration-200
                      group
                      ${
                        isActive(`/playlist/${playlist.id}`)
                          ? 'bg-blue-600 text-white'
                          : 'text-blue-300 hover:text-white hover:bg-blue-900/50'
                      }
                    `}
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {playlist.name}
                      </p>
                      <p className="text-xs text-blue-400 opacity-70">
                        {playlist.songs || 0} songs
                      </p>
                    </div>
                  </Link>
                ))
              )}
            </div>
          </div>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-blue-800 bg-blue-900/30">
          <button className="w-full px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors">
            Upgrade
          </button>
          <p className="text-xs text-blue-400 mt-3 text-center">
            Get premium features
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;