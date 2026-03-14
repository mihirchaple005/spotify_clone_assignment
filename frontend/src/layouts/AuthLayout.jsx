/**
 * Main Layout Component
 * 
 * Purpose: Layout wrapper for authenticated pages
 * Contains: Sidebar (left) + Navbar (top) + Content (center) + Player (bottom)
 * 
 * Why separate:
 * - All authenticated pages share the same structure
 * - DRY principle - don't repeat layout code
 * - Easy to modify layout globally
 * 
 * Structure:
 * ┌─────────────────────────────────────────────┐
 * │             Navbar                          │
 * ├──────────────┬────────────────────────────────┤
 * │              │                                 │
 * │  Sidebar     │          Content                │
 * │              │         (Pages)                 │
 * │              │                                 │
 * ├──────────────┴────────────────────────────────┤
 * │               Player                          │
 * └─────────────────────────────────────────────┘
 */

import React from 'react';
import Sidebar from '../components/Navbar/Navbar';
import Navbar from '../components/Sidebar/Sidebar';
import Player from '../components/Player/Player';

const MainLayout = ({ children }) => {
  return (
    <div className="flex flex-col h-screen bg-blue-950 text-white">
      {/* Navigation Bar - Top */}
      <Navbar />

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar - Left */}
        <Sidebar />

        {/* Page Content - Center */}
        <main className="flex-1 overflow-y-auto bg-gradient-to-b from-blue-900 to-blue-950">
          {children}
        </main>
      </div>

      {/* Music Player - Bottom */}
      <Player />
    </div>
  );
};

export default MainLayout;