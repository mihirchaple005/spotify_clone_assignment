/**
 * main.jsx - Application Entry Point
 * 
 * Purpose: Renders the React app into the DOM
 * 
 * What happens here:
 * 1. Import React and ReactDOM
 * 2. Import App component
 * 3. Import global styles
 * 4. Mount App to DOM element with id="root"
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/globals.css';

// Render the App component into the DOM
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);