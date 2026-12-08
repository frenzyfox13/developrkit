// ============================================================================
// Vite Configuration — DeveloprKit
// Configures the local dev server and React JSX bundling.
// Add plugins or path aliases here as the project grows.
// ============================================================================

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
});

