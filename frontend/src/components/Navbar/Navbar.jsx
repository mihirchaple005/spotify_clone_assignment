/**
 * Navbar Component
 * 
 * Purpose: Top navigation bar with search functionality and user profile
 * 
 * Features:
 * - Search input with real-time search
 * - User profile dropdown menu
 * - Notification bell
 * - Settings access
 * - Responsive mobile menu toggle
 * - Sticky positioning
 * 
 * Why separate:
 * - Complex component with search and user menu
 * - Reusable across all pages
 * - Handles search logic
 * - Manages user profile dropdown
 * 
 * Data Flow:
 * 1. User types in search
 * 2. Search input updates state
 * 3. onChange callback triggers
 * 4. Parent component handles search
 * 5. Results displayed elsewhere
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Bell, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  User
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ onMenuToggle, isMenuOpen }) => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef(null);
  const searchInputRef = useRef(null);

  // User profile (mock data - replace with real auth in Step 4)
  const user = {
    name: 'John Doe',
    email: 'john@example.com',
    avatar: null,
  };

  // Close profile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setIsProfileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle search submission
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setIsSearchFocused(false);
    }
  };

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('authToken');
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 bg-gradient-to-b from-blue-900 to-blue-900/95 border-b border-blue-800 backdrop-blur-sm">
      <div className="px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Left: Mobile Menu Toggle */}
          <button
            onClick={onMenuToggle}
            className="lg:hidden p-2 text-blue-300 hover:text-white hover:bg-blue-800 rounded-lg transition-colors"
            aria-label="Toggle sidebar"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>

          {/* Center: Search Bar */}
          <div className="flex-1 max-w-2xl">
            <form onSubmit={handleSearch} className="relative">
              <div
                className={`
                  flex items-center gap-3 px-4 py-2.5 rounded-full
                  bg-blue-800/50 border border-blue-700
                  transition-all duration-200
                  ${isSearchFocused ? 'bg-blue-800 border-blue-500 shadow-lg shadow-blue-500/20' : ''}
                `}
              >
                <Search
                  className={`
                    w-5 h-5 flex-shrink-0 transition-colors
                    ${isSearchFocused ? 'text-blue-300' : 'text-blue-400'}
                  `}
                />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search songs, artists, playlists..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  className="
                    flex-1 bg-transparent outline-none
                    text-white placeholder:text-blue-400
                    text-sm
                  "
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-blue-400 hover:text-blue-300 transition-colors"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Search Suggestions (Optional - expandable later) */}
              {isSearchFocused && searchQuery && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-blue-900 border border-blue-700 rounded-lg shadow-lg">
                  <div className="p-3 text-sm text-blue-300 text-center">
                    Press Enter to search
                  </div>
                </div>
              )}
            </form>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Notifications */}
            <button
              className="
                p-2 text-blue-300 hover:text-white
                hover:bg-blue-800 rounded-lg
                transition-colors relative
              "
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
            </button>

            {/* Settings */}
            <button
              className="
                hidden sm:flex p-2 text-blue-300 hover:text-white
                hover:bg-blue-800 rounded-lg
                transition-colors
              "
              aria-label="Settings"
            >
              <Settings className="w-5 h-5" />
            </button>

            {/* User Profile Menu */}
            <div className="relative" ref={profileMenuRef}>
              <button
                onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                className="
                  flex items-center gap-2 px-3 py-2 rounded-lg
                  hover:bg-blue-800 transition-colors
                "
              >
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-6 h-6 rounded-full"
                  />
                ) : (
                  <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                    <User className="w-3.5 h-3.5 text-white" />
                  </div>
                )}
                <span className="hidden sm:inline text-sm font-medium text-white">
                  {user.name.split(' ')[0]}
                </span>
              </button>

              {/* Profile Dropdown Menu */}
              {isProfileMenuOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-blue-900 border border-blue-700 rounded-lg shadow-xl overflow-hidden z-50">
                  {/* Profile Info */}
                  <div className="p-4 border-b border-blue-800 bg-blue-800/50">
                    <p className="text-sm font-semibold text-white">{user.name}</p>
                    <p className="text-xs text-blue-300">{user.email}</p>
                  </div>

                  {/* Menu Items */}
                  <div className="py-2">
                    <button className="w-full text-left px-4 py-2 text-sm text-blue-300 hover:text-white hover:bg-blue-800 transition-colors flex items-center gap-3">
                      <User className="w-4 h-4" />
                      View Profile
                    </button>
                    <button className="w-full text-left px-4 py-2 text-sm text-blue-300 hover:text-white hover:bg-blue-800 transition-colors flex items-center gap-3">
                      <Settings className="w-4 h-4" />
                      Settings
                    </button>
                  </div>

                  {/* Logout */}
                  <div className="border-t border-blue-800 p-2">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-900/20 transition-colors flex items-center gap-3 rounded-md"
                    >
                      <LogOut className="w-4 h-4" />
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;