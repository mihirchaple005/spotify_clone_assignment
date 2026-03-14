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

import React, {useState} from 'react';
import Sidebar from '../components/Sidebar/Sidebar';
import Navbar from '../components/Navbar/Navbar';
import Player from '../components/Player/Player';

const MainLayout = ({ children }) => {
    // Mobile sidebar state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
 
  // Close sidebar when route changes or window resizes
  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(false);
      }
    };
 
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return (
    <div className="flex flex-col h-screen bg-blue-950 text-white">
      {/* Top Navigation Bar */}
      <Navbar
        onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        isMenuOpen={isSidebarOpen}
      />
 
      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
        />
 
        {/* Center Content */}
        <main
          className="
            flex-1 overflow-y-auto
            bg-gradient-to-b from-blue-900 to-blue-950
            pb-24
          "
        >
          {/* Page Content Padding */}
          <div className="p-6 sm:p-8 lg:p-10">
            {children}
          </div>
        </main>
      </div>
 
      {/* Bottom Player */}
      <Player />
    </div>
  );
};
 
export default MainLayout;