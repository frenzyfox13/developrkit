// ============================================================================
// Root Application Shell — DeveloprKit
// Coordinates:
//   - Dark / Light theme state (persisted in localStorage)
//   - Global Ctrl+K / ⌘K shortcut for CommandSearch
//   - Sponsor info modal state shared between Navbar & SponsorStrip
//   - Active resource tab across all 6 galleries (Chunks 2–6 plug in below)
//   - Reusable bottom-right Toast feedback
// ============================================================================

import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import {
  Palette,
  Type,
  Shapes,
  LayoutGrid,
  Sparkles,
  Radio,
  Compass,
  Wrench,
  Bot,
} from 'lucide-react';

import Navbar from './components/Navbar.jsx';
import SponsorStrip from './components/SponsorStrip.jsx';
import AiDocsModal from './components/AiDocsModal.jsx';
import StarterKitDrawer from './components/StarterKitDrawer.jsx';
import SupportToast from './components/SupportToast.jsx';
import Toast from './components/Toast.jsx';
import ColorPalettesGallery from './galleries/ColorPalettesGallery.jsx';
import { DIRECTORY_TABS } from './data/tabs.js';

const CommandSearch = lazy(() => import('./components/CommandSearch.jsx'));
const FontPairingsGallery = lazy(() =>
  import('./galleries/FontPairingsGallery.jsx')
);
const SvgIconsGallery = lazy(() => import('./galleries/SvgIconsGallery.jsx'));
const UiBlocksGallery = lazy(() => import('./galleries/UiBlocksGallery.jsx'));
const FullThemesGallery = lazy(() =>
  import('./galleries/FullThemesGallery.jsx')
);
const LiveRadarGallery = lazy(() =>
  import('./galleries/LiveRadarGallery.jsx')
);
const DirectoryGallery = lazy(() => import('./galleries/DirectoryGallery.jsx'));
const AgentSkillsGallery = lazy(() =>
  import('./galleries/AgentSkillsGallery.jsx')
);
const ToolsGallery = lazy(() => import('./galleries/ToolsGallery.jsx'));

const THEME_STORAGE_KEY = 'developrkit-theme';
const STARTER_KIT_STORAGE_KEY = 'developrkit_starter_kit';
const EMPTY_STARTER_KIT = {
  theme: null,
  palette: null,
  font: null,
  icons: [],
  skills: [],
};

// Map each tab ID to a crisp Lucide icon for the horizontal tab bar
const TAB_ICONS = {
  palettes: Palette,
  fonts: Type,
  icons: Shapes,
  blocks: LayoutGrid,
  themes: Sparkles,
  radar: Radio,
  directory: Compass,
  skills: Bot,
  tools: Wrench,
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
  // Navigation (?tab= Deep-Linking), Search Modal & Sponsor Modal State
  // --------------------------------------------------------------------------
  const [activeTab, setActiveTab] = useState(() => {
    try {
      const param = new URLSearchParams(window.location.search).get('tab');
      if (param && DIRECTORY_TABS.some((tab) => tab.id === param)) {
        return param;
      }
    } catch {
      // Ignore malformed query params
    }
    return DIRECTORY_TABS[0].id;
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [tabSearchSeed, setTabSearchSeed] = useState({
    tab: '',
    query: '',
    nonce: 0,
  });
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSponsorOpen, setIsSponsorOpen] = useState(false);
  const [isAiDocsOpen, setIsAiDocsOpen] = useState(false);
  const [isStarterKitOpen, setIsStarterKitOpen] = useState(false);

  // --------------------------------------------------------------------------
  // My Starter Kit State (persisted in localStorage)
  // --------------------------------------------------------------------------
  const [starterKit, setStarterKit] = useState(() => {
    try {
      const raw = localStorage.getItem(STARTER_KIT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          theme: parsed?.theme || null,
          palette: parsed?.palette || null,
          font: parsed?.font || null,
          icons: Array.isArray(parsed?.icons) ? parsed.icons.slice(0, 24) : [],
          skills: Array.isArray(parsed?.skills) ? parsed.skills : [],
        };
      }
    } catch {
      // Ignore storage parsing errors
    }
    return EMPTY_STARTER_KIT;
  });

  useEffect(() => {
    try {
      localStorage.setItem(STARTER_KIT_STORAGE_KEY, JSON.stringify(starterKit));
    } catch {
      // Ignore storage quota errors
    }
  }, [starterKit]);

  // Keep URL query param (?tab=<id>) cleanly synced without page reload
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.get('tab') !== activeTab) {
        window.history.replaceState(null, '', `?tab=${activeTab}`);
      }
    } catch {
      // Ignore history API restrictions
    }
  }, [activeTab]);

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

  // Starter Kit Pin / Remove Actions
  const pinTheme = useCallback(
    (theme) => {
      setStarterKit((prev) => {
        const removing = prev.theme?.id === theme.id;
        showToast(
          removing
            ? `Removed "${theme.name}" from Starter Kit.`
            : `Pinned "${theme.name}" theme to Starter Kit.`
        );
        return {
          ...prev,
          theme: removing
            ? null
            : {
                id: theme.id,
                slug: theme.slug,
                name: theme.name,
                category: theme.category,
                mode: theme.mode,
                colors: theme.colors,
                fonts: theme.fonts,
                radius: theme.radius,
                rules: theme.rules,
                skillMd: theme.skillMd,
              },
        };
      });
    },
    [showToast]
  );

  const pinPalette = useCallback(
    (palette) => {
      setStarterKit((prev) => {
        const removing =
          prev.palette?.name === palette.name &&
          JSON.stringify(prev.palette?.colors) ===
            JSON.stringify(palette.colors);
        showToast(
          removing
            ? `Removed "${palette.name}" from Starter Kit.`
            : `Pinned "${palette.name}" palette to Starter Kit.`
        );
        return {
          ...prev,
          palette: removing
            ? null
            : {
                id: palette.id,
                name: palette.name,
                colors: palette.colors,
              },
        };
      });
    },
    [showToast]
  );

  const pinFont = useCallback(
    (font) => {
      setStarterKit((prev) => {
        const removing =
          prev.font?.heading === font.heading &&
          prev.font?.body === font.body;
        showToast(
          removing
            ? `Removed "${font.heading} + ${font.body}" from Starter Kit.`
            : `Pinned "${font.heading} + ${font.body}" to Starter Kit.`
        );
        return {
          ...prev,
          font: removing
            ? null
            : {
                id: font.id,
                heading: font.heading,
                body: font.body,
                headingFallback: font.headingFallback,
                bodyFallback: font.bodyFallback,
                headingWeights: font.headingWeights,
                bodyWeights: font.bodyWeights,
                vibe: font.vibe,
              },
        };
      });
    },
    [showToast]
  );

  const toggleKitIcon = useCallback(
    (iconObj) => {
      setStarterKit((prev) => {
        const exists = prev.icons.some((item) => item.id === iconObj.id);
        if (exists) {
          showToast(`Removed "${iconObj.name}" from Starter Kit.`);
          return {
            ...prev,
            icons: prev.icons.filter((item) => item.id !== iconObj.id),
          };
        }
        if (prev.icons.length >= 24) {
          showToast('Starter Kit icon limit (24) reached — remove one first.');
          return prev;
        }
        showToast(`Pinned "${iconObj.name}" icon to Starter Kit.`);
        return {
          ...prev,
          icons: [
            ...prev.icons,
            {
              id: iconObj.id,
              prefix: iconObj.prefix,
              name: iconObj.name,
              svg: iconObj.svg,
            },
          ],
        };
      });
    },
    [showToast]
  );

  const toggleKitSkill = useCallback(
    (skill) => {
      setStarterKit((prev) => {
        const currentSkills = Array.isArray(prev.skills) ? prev.skills : [];
        const exists = currentSkills.some((item) => item.id === skill.id);
        if (exists) {
          showToast(`Removed "${skill.name}" skill from Starter Kit.`);
          return {
            ...prev,
            skills: currentSkills.filter((item) => item.id !== skill.id),
          };
        }
        showToast(`Pinned "${skill.name}" skill to Starter Kit.`);
        return {
          ...prev,
          skills: [
            ...currentSkills,
            {
              id: skill.id,
              name: skill.name,
              category: skill.category,
              summary: skill.summary,
              skillMd: skill.skillMd,
            },
          ],
        };
      });
    },
    [showToast]
  );

  const clearKit = useCallback(() => {
    setStarterKit(EMPTY_STARTER_KIT);
    showToast('Cleared your Starter Kit.');
  }, [showToast]);

  const kitCount =
    (starterKit.theme ? 1 : 0) +
    (starterKit.palette ? 1 : 0) +
    (starterKit.font ? 1 : 0) +
    starterKit.icons.length +
    (starterKit.skills?.length || 0);

  const currentTab =
    DIRECTORY_TABS.find((tab) => tab.id === activeTab) ?? DIRECTORY_TABS[0];

  return (
    <div className="min-h-screen bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      {/* Sticky Top Navbar */}
      <Navbar
        isDark={isDark}
        activeTab={activeTab}
        kitCount={kitCount}
        onToggleTheme={toggleTheme}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenSponsor={() => setIsSponsorOpen(true)}
        onOpenAiDocs={() => setIsAiDocsOpen(true)}
        onOpenStarterKit={() => setIsStarterKitOpen(true)}
        onOpenDirectory={() => {
          setSearchQuery('');
          setActiveTab('directory');
        }}
        onOpenSkills={() => {
          setSearchQuery('');
          setActiveTab('skills');
        }}
        onOpenTools={() => setActiveTab('tools')}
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
            Horizontal 7-Tab Resource Switcher
            Galleries from Chunks 2–7 mount inside the active panel below.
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
                  onClick={() => {
                    if (tab.id !== activeTab) {
                      setSearchQuery('');
                    }
                    setActiveTab(tab.id);
                  }}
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
              Active Tab Panel — All 7 Galleries Live
             ---------------------------------------------------------------- */}
          {activeTab === 'palettes' ? (
            <div role="tabpanel">
              <ColorPalettesGallery
                onShowToast={showToast}
                starterKit={starterKit}
                onPinPalette={pinPalette}
                initialSearchSeed={
                  tabSearchSeed.tab === 'palettes' ? tabSearchSeed : null
                }
              />
            </div>
          ) : (
            <Suspense
              fallback={
                <div className="mt-5 rounded-xl border border-zinc-200 bg-white p-8 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                  Loading gallery...
                </div>
              }
            >
              {activeTab === 'fonts' ? (
                <div role="tabpanel">
                  <FontPairingsGallery
                    onShowToast={showToast}
                    starterKit={starterKit}
                    onPinFont={pinFont}
                    initialSearchSeed={
                      tabSearchSeed.tab === 'fonts' ? tabSearchSeed : null
                    }
                  />
                </div>
              ) : activeTab === 'icons' ? (
                <div role="tabpanel">
                  <SvgIconsGallery
                    onShowToast={showToast}
                    starterKit={starterKit}
                    onToggleKitIcon={toggleKitIcon}
                    onOpenSponsor={() => setIsSponsorOpen(true)}
                  />
                </div>
              ) : activeTab === 'blocks' ? (
                <div role="tabpanel">
                  <UiBlocksGallery
                    onShowToast={showToast}
                    initialSearchSeed={
                      tabSearchSeed.tab === 'blocks' ? tabSearchSeed : null
                    }
                  />
                </div>
              ) : activeTab === 'themes' ? (
                <div role="tabpanel">
                  <FullThemesGallery
                    onShowToast={showToast}
                    starterKit={starterKit}
                    onPinTheme={pinTheme}
                    initialSearchSeed={
                      tabSearchSeed.tab === 'themes' ? tabSearchSeed : null
                    }
                  />
                </div>
              ) : activeTab === 'radar' ? (
                <div role="tabpanel">
                  <LiveRadarGallery />
                </div>
              ) : activeTab === 'directory' ? (
                <div role="tabpanel">
                  <DirectoryGallery
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    onOpenSponsor={() => setIsSponsorOpen(true)}
                    showToast={showToast}
                  />
                </div>
              ) : activeTab === 'skills' ? (
                <div role="tabpanel">
                  <AgentSkillsGallery
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    starterKit={starterKit}
                    onToggleKitSkill={toggleKitSkill}
                    showToast={showToast}
                  />
                </div>
              ) : (
                <div role="tabpanel">
                  <ToolsGallery
                    showToast={showToast}
                    initialSearchSeed={
                      tabSearchSeed.tab === 'tools' ? tabSearchSeed : null
                    }
                  />
                </div>
              )}
            </Suspense>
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
      {isSearchOpen && (
        <Suspense fallback={null}>
          <CommandSearch
            isOpen={isSearchOpen}
            activeTab={activeTab}
            onClose={() => setIsSearchOpen(false)}
            onSelectTab={(tabId) => {
              setSearchQuery('');
              setActiveTab(tabId);
            }}
            onSelectResource={(tabId, itemQuery) => {
              setActiveTab(tabId);
              if (tabId === 'directory' || tabId === 'skills') {
                setSearchQuery(itemQuery);
              } else {
                setTabSearchSeed((prev) => ({
                  tab: tabId,
                  query: itemQuery,
                  nonce: prev.nonce + 1,
                }));
              }
            }}
          />
        </Suspense>
      )}

      {/* AI Agent / llms.txt Modal */}
      <AiDocsModal
        isOpen={isAiDocsOpen}
        onClose={() => setIsAiDocsOpen(false)}
        showToast={showToast}
      />

      {/* My Starter Kit Slide-Over Drawer */}
      <StarterKitDrawer
        isOpen={isStarterKitOpen}
        starterKit={starterKit}
        onClose={() => setIsStarterKitOpen(false)}
        onRemoveTheme={() =>
          starterKit.theme && pinTheme(starterKit.theme)
        }
        onRemovePalette={() =>
          starterKit.palette && pinPalette(starterKit.palette)
        }
        onRemoveFont={() =>
          starterKit.font && pinFont(starterKit.font)
        }
        onRemoveIcon={(icon) => toggleKitIcon(icon)}
        onRemoveSkill={(skill) => toggleKitSkill(skill)}
        onClearKit={clearKit}
        onNavigateTab={(tabId) => setActiveTab(tabId)}
        showToast={showToast}
      />

      {/* Dismissible Support Card (45s delay) */}
      <SupportToast />

      {/* Reusable Bottom-Right Copy Feedback Toast */}
      <Toast message={toastMessage} onDismiss={() => setToastMessage('')} />
    </div>
  );
}

