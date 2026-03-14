/**
 * NotFoundPage - 404 Error Page
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-blue-900 to-blue-950 text-white">
      <div className="text-center space-y-6">
        {/* 404 Number */}
        <div>
          <div className="text-9xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600 mb-4">
            404
          </div>
        </div>

        {/* Error Message */}
        <h1 className="text-4xl font-bold">Page Not Found</h1>
        <p className="text-blue-300 text-lg max-w-md">
          The page you're looking for doesn't exist. It might have been moved or deleted.
        </p>

        {/* Suggestions */}
        <div className="bg-blue-900/30 border border-blue-700 rounded-lg p-6 my-8 max-w-md">
          <h3 className="text-blue-300 font-semibold mb-3">What you can do:</h3>
          <ul className="text-blue-400 text-sm space-y-2 text-left">
            <li>• Go back to the previous page</li>
            <li>• Visit the home page</li>
            <li>• Use the search to find what you need</li>
            <li>• Check the navigation menu</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => window.history.back()}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Go Back
          </button>

          <Link
            to="/"
            className="px-6 py-3 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center gap-2"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </Link>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-6 border-t border-blue-700 text-blue-400 text-sm">
          <p>Need help? Check out our support page or contact us.</p>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;