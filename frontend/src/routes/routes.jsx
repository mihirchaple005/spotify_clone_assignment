/* eslint-disable react-refresh/only-export-components */

/**
 * Route Configuration File
 * 
 * Purpose: Centralized route definitions for the entire app
 * 
 * Why:
 * 1. All routes in one place - easy to see app structure
 * 2. Lazy loading - pages load only when needed (better performance)
 * 3. Scalable - adding new routes is straightforward
 * 4. Maintainable - change routes in one place
 * 5. Clear distinction between public and protected routes
 * 
 * How it works:
 * - Routes are defined as objects with path, component, metadata
 * - ProtectedRoute wrapper checks authentication before allowing access
 * - Lazy loading defers component imports until route is accessed
 */

import { lazy, Suspense } from 'react';
import { Navigate } from 'react-router-dom';

// ============================================
// LAYOUTS
// ============================================
// Layouts are imported normally (not lazy) because they're needed immediately
import MainLayout from '../layouts/MainLayout';
import AuthLayout from '../layouts/AuthLayout';

// ============================================
// PAGE COMPONENTS - Lazy Loaded
// ============================================
// Using lazy() for code splitting - each page is a separate chunk
// This means Home.jsx won't be downloaded until user navigates there

// Auth Pages
const LoginPage = lazy(() => import('../pages/Login/LoginPage'));
const RegisterPage = lazy(() => import('../pages/Login/RegisterPage'));

// Main App Pages
const HomePage = lazy(() => import('../pages/Home/HomePage'));
// const PlaylistPage = lazy(() => import('../pages/playlist/PlaylistPage'));
// const SearchPage = lazy(() => import('../pages/search/SearchPage'));
// const LikedSongsPage = lazy(() => import('../pages/liked-songs/LikedSongsPage'));
// const NotFoundPage = lazy(() => import('../pages/404/NotFoundPage'));

// ============================================
// LOADING FALLBACK
// ============================================
// This component shows while lazy components are loading
const PageLoader = () => (
  <div className="flex items-center justify-center h-screen bg-gradient-to-b from-blue-950 to-blue-900">
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 border-4 border-blue-400 border-t-blue-200 rounded-full animate-spin"></div>
      <p className="text-blue-300 text-sm font-medium">Loading...</p>
    </div>
  </div>
);

// ============================================
// PROTECTED ROUTE WRAPPER
// ============================================
/**
 * ProtectedRoute Component
 * 
 * Purpose: Wraps routes that require authentication
 * 
 * How it works:
 * - Checks if user is authenticated (from localStorage or context)
 * - If authenticated: renders the page
 * - If not authenticated: redirects to login
 * 
 * Why:
 * - Prevents unauthorized access to protected pages
 * - Single place to manage authentication logic
 * - Easy to extend with more checks (role-based access, etc.)
 */
const ProtectedRoute = ({ children, isAuthenticated }) => {
  // Check if user has valid authentication token
  const token = localStorage.getItem('authToken');
  const isAuth = isAuthenticated || !!token;

  if (!isAuth) {
    // Redirect to login if not authenticated
    return <Navigate to="/login" replace />;
  }

  // Render protected page
  return children;
};

// ============================================
// ROUTE CONFIGURATION OBJECT
// ============================================
/**
 * Routes Structure:
 * - Each route has: path, element, layout, metadata
 * - layout determines which layout wrapper to use (MainLayout or AuthLayout)
 * - protected indicates if authentication is required
 * - metadata can include page title, breadcrumbs, etc.
 */

export const routeConfig = [
  // ============================================
  // PUBLIC ROUTES (Auth Layout - no sidebar/player)
  // ============================================
  {
    path: '/login',
    element: (
      <Suspense fallback={<PageLoader />}>
        <LoginPage />
      </Suspense>
    ),
    layout: AuthLayout,
    protected: false,
    metadata: {
      title: 'Login | Spotify Clone',
      description: 'Sign in to your account',
    },
  },

  {
    path: '/register',
    element: (
      <Suspense fallback={<PageLoader />}>
        <RegisterPage />
      </Suspense>
    ),
    layout: AuthLayout,
    protected: false,
    metadata: {
      title: 'Register | Spotify Clone',
      description: 'Create a new account',
    },
  },

  // ============================================
  // PROTECTED ROUTES (Main Layout - sidebar + player)
  // ============================================
  {
    path: '/',
    element: (
      <Suspense fallback={<PageLoader />}>
        <HomePage />
      </Suspense>
    ),
    layout: MainLayout,
    protected: true,
    metadata: {
      title: 'Home | Spotify Clone',
      description: 'Your personalized music',
    },
  },

  {
    path: '/playlist/:id',
    element: (
      <Suspense fallback={<PageLoader />}>
        <PlaylistPage />
      </Suspense>
    ),
    layout: MainLayout,
    protected: true,
    metadata: {
      title: 'Playlist | Spotify Clone',
      description: 'View playlist',
    },
  },

  {
    path: '/search',
    element: (
      <Suspense fallback={<PageLoader />}>
        <SearchPage />
      </Suspense>
    ),
    layout: MainLayout,
    protected: true,
    metadata: {
      title: 'Search | Spotify Clone',
      description: 'Search for songs and playlists',
    },
  },

  {
    path: '/liked',
    element: (
      <Suspense fallback={<PageLoader />}>
        <LikedSongsPage />
      </Suspense>
    ),
    layout: MainLayout,
    protected: true,
    metadata: {
      title: 'Liked Songs | Spotify Clone',
      description: 'Your favorite songs',
    },
  },

  // ============================================
  // 404 - Not Found Route
  // ============================================
  {
    path: '*',
    element: (
      <Suspense fallback={<PageLoader />}>
        <NotFoundPage />
      </Suspense>
    ),
    layout: AuthLayout,
    protected: false,
    metadata: {
      title: '404 - Not Found',
      description: 'Page not found',
    },
  },
];

// ============================================
// HELPER FUNCTION: Convert route config to React Router routes
// ============================================
/**
 * buildRoutes() function
 * 
 * Purpose: Convert our route configuration to React Router element structure
 * 
 * Process:
 * 1. Check if route is protected and user is authenticated
 * 2. If protected and not authenticated: show login redirect
 * 3. Otherwise: wrap page in its layout
 * 4. Return React Router compatible element
 */
export const buildRoutes = (isAuthenticated = false) => {
  return routeConfig.map((route) => {
    let element = route.element;

    // Wrap protected routes with protection check
    if (route.protected) {
      element = (
        <ProtectedRoute isAuthenticated={isAuthenticated}>
          {element}
        </ProtectedRoute>
      );
    }

    // Wrap all routes with their layout
    const Layout = route.layout;
    element = <Layout>{element}</Layout>;

    return {
      path: route.path,
      element,
    };
  });
};

// ============================================
// EXPORT
// ============================================
export default routeConfig;