/**
 * App.jsx - Updated with Context Providers
 * 
 * Wraps entire app with global state providers
 */

import React, { useState, useEffect, Suspense } from 'react';
import { BrowserRouter as Router, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PlayerProvider } from './context/PlayerContext';
import { PlaylistProvider } from './context/PlaylistContext';
import buildRoutes from './routes/routes';

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check if user has auth token
    const token = localStorage.getItem('authToken');
    setIsAuthenticated(!!token);
  }, []);

  return (
    <Router>
      <AuthProvider>
        <PlayerProvider>
          <PlaylistProvider>
            <Suspense fallback={<PageLoader />}>
              <Routes>{buildRoutes(isAuthenticated)}</Routes>
            </Suspense>
          </PlaylistProvider>
        </PlayerProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;