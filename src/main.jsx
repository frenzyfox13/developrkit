// ============================================================================
// Application Entry Point — DeveloprKit
// Mounts the root <App /> component and loads global Tailwind styles.
// ============================================================================

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);

