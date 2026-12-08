// ============================================================================
// Tailwind CSS v3 Configuration — DeveloprKit
// Uses class-based dark mode ('class') toggled from the Navbar.
// Add custom colors, spacing, or font families inside theme.extend below.
// ============================================================================

/** @type {import('tailwindcss').Config} */
export default {
  // Toggles dark theme whenever <html class="dark"> is present
  darkMode: 'class',

  // Files scanned for Tailwind utility classes
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],

  theme: {
    extend: {
      // Typography loaded from Google Fonts in index.html
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },

  plugins: [],
};

