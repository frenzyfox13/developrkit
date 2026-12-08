// ============================================================================
// Root Application Shell — DeveloprKit
// Coordinates:
//   - Dark / Light theme state (persisted in localStorage)
//   - Global Ctrl+K / ⌘K shortcut for CommandSearch
//   - Sponsor info modal state shared between Navbar & SponsorStrip
//   - Active resource tab across all 6 galleries (Chunks 2–6 plug in below)
//   - Reusable bottom-right Toast feedback
// ============================================================================

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Palette,
  Type,
  Shapes,
  LayoutGrid,
  Sparkles,
  Radio,
} from 'lucide-react';

import Navbar from './components/Navbar.jsx';
import SponsorStrip from './components/SponsorStrip.jsx';
import CommandSearch from './components/CommandSearch.jsx';
import Toast from './components/Toast.jsx';
import ColorPalettesGallery from './galleries/ColorPalettesGallery.jsx';
import FontPairingsGallery from './galleries/FontPairingsGallery.jsx';
import SvgIconsGallery from './galleries/SvgIconsGallery.jsx';
import UiBlocksGallery from './galleries/UiBlocksGallery.jsx';
import FullThemesGallery from './galleries/FullThemesGallery.jsx';
import LiveRadarGallery from './galleries/LiveRadarGallery.jsx';
import { DIRECTORY_TABS } from './data/tabs.js';

const THEME_STORAGE_KEY = 'developrkit-theme';

// Map each tab ID to a crisp Lucide icon for the horizontal tab bar
const TAB_ICONS = {
  palettes: Palette,
  fonts: Type,
  icons: Shapes,
  blocks: LayoutGrid,
  themes: Sparkles,
  radar: Radio,
};

export default function App() {
  // --------------------------------------------------------------------------
  // Theme State (synced with <html> class and localStorage)
  // --------------------------------------------------------------------------
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains('dark')
  );

  const toggleTheme = useCallback(() => {
    setIsDark((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle('dark', next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light');
      } catch {
        // Ignore storage errors in private browsing modes
      }
      return next;
    });
  }, []);

  // --------------------------------------------------------------------------
  // Navigation, Search Modal & Sponsor Modal State
  // --------------------------------------------------------------------------
  const [activeTab, setActiveTab] = useState(DIRECTORY_TABS[0].id);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSponsorOpen, setIsSponsorOpen] = useState(false);

  // Global Ctrl+K / ⌘K listener to toggle CommandSearch anywhere in the app
  useEffect(() => {
    const handleGlobalKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  // --------------------------------------------------------------------------
  // Reusable Toast Feedback (auto-clears after 2.6 seconds)
  // --------------------------------------------------------------------------
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const currentTab =
    DIRECTORY_TABS.find((tab) => tab.id === activeTab) ?? DIRECTORY_TABS[0];

  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Sticky Top Navbar */}
      <Navbar
        isDark={isDark}
        onToggleTheme={toggleTheme}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenSponsor={() => setIsSponsorOpen(true)}
        onResetHome={() => setActiveTab(DIRECTORY_TABS[0].id)}
      />

      <main className="pb-16">
        {/* ------------------------------------------------------------------
            Compact Hero Section
            Sets a welcoming, zero-friction tone right at the top.
           ------------------------------------------------------------------ */}
        <section className="mx-auto max-w-6xl px-4 pb-6 pt-8 sm:px-6 sm:pt-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
              <span>100% browser-only</span>
              <span className="text-zinc-300 dark:text-zinc-700">/</span>
              <span>Zero login</span>
              <span className="text-zinc-300 dark:text-zinc-700">/</span>
              <span>MIT Open Source</span>
            </div>

            <h1 className="mt-3 text-xl font-semibold tracking-tight text-zinc-900 sm:text-2xl dark:text-zinc-100">
              DeveloprKit — Ready-made UI palettes, font pairings, icons, blocks &amp; live design radar. 100% free, zero login.
            </h1>
          </div>
        </section>

        {/* Horizontal JellyKit-Style Sponsor Strip */}
        <SponsorStrip
          isModalOpen={isSponsorOpen}
          onOpenModal={() => setIsSponsorOpen(true)}
          onCloseModal={() => setIsSponsorOpen(false)}
          onShowToast={showToast}
        />

        {/* ------------------------------------------------------------------
            Horizontal 6-Tab Resource Switcher
            Galleries from Chunks 2–6 will mount inside the active panel below.
           ------------------------------------------------------------------ */}
        <section
          aria-label="Design resource directories"
          className="mx-auto mt-8 max-w-6xl px-4 sm:px-6"
        >
          <div
            role="tablist"
            aria-label="Resource categories"
            className="flex items-center gap-1.5 overflow-x-auto border-b border-zinc-200 pb-3 dark:border-zinc-800"
          >
            {DIRECTORY_TABS.map((tab) => {
              const Icon = TAB_ICONS[tab.id];
              const isSelected = tab.id === activeTab;

              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                      : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5" />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* ----------------------------------------------------------------
              Active Tab Panel — All 6 Galleries Live
             ---------------------------------------------------------------- */}
          {activeTab === 'palettes' ? (
            <div role="tabpanel">
              <ColorPalettesGallery onShowToast={showToast} />
            </div>
          ) : activeTab === 'fonts' ? (
            <div role="tabpanel">
              <FontPairingsGallery onShowToast={showToast} />
            </div>
          ) : activeTab === 'icons' ? (
            <div role="tabpanel">
              <SvgIconsGallery onShowToast={showToast} />
            </div>
          ) : activeTab === 'blocks' ? (
            <div role="tabpanel">
              <UiBlocksGallery onShowToast={showToast} />
            </div>
          ) : activeTab === 'themes' ? (
            <div role="tabpanel">
              <FullThemesGallery onShowToast={showToast} />
            </div>
          ) : (
            <div role="tabpanel">
              <LiveRadarGallery />
            </div>
          )}
        </section>
      </main>

      {/* Subtle Footer */}
      <footer className="border-t border-zinc-200 py-6 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          DeveloprKit — Free, fast, browser-only UI toolkit. Press{' '}
          <kbd className="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] dark:border-zinc-800">
            Ctrl+K
          </kbd>{' '}
          anytime to jump sections.
        </div>
      </footer>

      {/* Global Ctrl+K Command Search Modal */}
      <CommandSearch
        isOpen={isSearchOpen}
        activeTab={activeTab}
        onClose={() => setIsSearchOpen(false)}
        onSelectTab={setActiveTab}
      />

      {/* Reusable Bottom-Right Copy Feedback Toast */}
      <Toast message={toastMessage} onDismiss={() => setToastMessage('')} />
    </div>
  );
}

