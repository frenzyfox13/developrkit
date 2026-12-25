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
  ChevronRight,
  Compass,
  Wrench,
  Bot,
  Eye,
  Cpu,
  AtSign,
  ArrowLeftRight,
} from 'lucide-react';

import Navbar from './components/Navbar.jsx';
import SponsorStrip from './components/SponsorStrip.jsx';
import LiveRadarTicker from './components/LiveRadarTicker.jsx';
import FeaturedStrip from './components/FeaturedStrip.jsx';
import AiDocsModal from './components/AiDocsModal.jsx';
import StarterKitDrawer from './components/StarterKitDrawer.jsx';
import SupportToast from './components/SupportToast.jsx';
import Toast from './components/Toast.jsx';
import AgentSkillsGallery from './galleries/AgentSkillsGallery.jsx';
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
const LiveRadarDrawer = lazy(() => import('./components/LiveRadarDrawer.jsx'));
const DirectoryGallery = lazy(() => import('./galleries/DirectoryGallery.jsx'));
const ColorPalettesGallery = lazy(() =>
  import('./galleries/ColorPalettesGallery.jsx')
);
const ToolsGallery = lazy(() => import('./galleries/ToolsGallery.jsx'));
const InteractiveLabGallery = lazy(() =>
  import('./galleries/InteractiveLabGallery.jsx')
);
// const CuratedXGallery = lazy(() => import('./galleries/CuratedXGallery.jsx')); // Hidden until verified X post links are ready
const AlternativesGallery = lazy(() =>
  import('./galleries/AlternativesGallery.jsx')
);
const DropGatePage = lazy(() => import('./components/DropGatePage.jsx'));
const MakeDropPage = lazy(() => import('./components/MakeDropPage.jsx'));

const THEME_STORAGE_KEY = 'developrkit-theme';
const STARTER_KIT_STORAGE_KEY = 'developrkit_starter_kit';
const VISIT_SESSION_KEY = 'developrkit_visit_session_v1';
const ABACUS_HIT_URL = 'https://abacus.jasoncameron.dev/hit/developrkit-app/visits';
const ABACUS_GET_URL = 'https://abacus.jasoncameron.dev/get/developrkit-app/visits';
const EMPTY_STARTER_KIT = {
  theme: null,
  palette: null,
  font: null,
  icons: [],
  skills: [],
  labComponents: [],
};

// UTF-8 safe base64url helpers for ?kit= shareable Starter Kit links
function encodeKitBase64Url(payload) {
  const json = JSON.stringify(payload);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  bytes.forEach((b) => {
    binary += String.fromCharCode(b);
  });
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function decodeKitBase64Url(encoded) {
  const normalized = String(encoded).replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized.padEnd(
    normalized.length + ((4 - (normalized.length % 4)) % 4),
    '='
  );
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

// Resolve clean SEO path routes (/alternatives/:slug, /themes/:slug, /skills/:slug, /lab/:slug)
function resolveCleanSectionRoute() {
  try {
    const pathname = window.location.pathname || '/';
    const match = pathname.match(/^\/(alternatives|themes|skills|lab)(?:\/([^/]+))?\/?$/i);
    if (match) {
      return {
        tab: match[1].toLowerCase(),
        slug: match[2] ? decodeURIComponent(match[2]) : '',
      };
    }
  } catch {
    // Ignore malformed paths
  }
  return { tab: '', slug: '' };
}

// Resolve standalone /make-drop, /drop/:slug, or /drop?d=... routes cleanly
function resolveDropRouteFromLocation() {
  try {
    const pathname = window.location.pathname || '/';
    const params = new URLSearchParams(window.location.search);

    if (/^\/make-drop\/?$/i.test(pathname) || params.has('make-drop')) {
      return { mode: 'make', slug: '', encodedDrop: '' };
    }

    const encodedDrop = (params.get('d') || '').trim();
    const pathMatch = pathname.match(/^\/drop\/([^/]+)\/?$/i);
    if (pathMatch && pathMatch[1]) {
      return {
        mode: 'gate',
        slug: decodeURIComponent(pathMatch[1]),
        encodedDrop,
      };
    }

    const queryDrop = (params.get('drop') || '').trim();
    if (/^\/drop\/?$/i.test(pathname) || queryDrop || encodedDrop) {
      return {
        mode: 'gate',
        slug: queryDrop,
        encodedDrop,
      };
    }
  } catch {
    // Ignore malformed URL values
  }
  return { mode: 'gallery', slug: '', encodedDrop: '' };
}

// Map each tab ID to a crisp Lucide icon for the horizontal tab bar
const TAB_ICONS = {
  palettes: Palette,
  fonts: Type,
  icons: Shapes,
  blocks: LayoutGrid,
  themes: Sparkles,
  directory: Compass,
  skills: Bot,
  tools: Wrench,
  lab: Cpu,
  alternatives: ArrowLeftRight,
  'curated-x': AtSign,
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
  // Standalone /make-drop, /drop/:slug & Navigation (?tab= Deep-Linking) State
  // --------------------------------------------------------------------------
  const [dropRoute, setDropRoute] = useState(() =>
    resolveDropRouteFromLocation()
  );

  useEffect(() => {
    const handlePopState = () => {
      setDropRoute(resolveDropRouteFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const [activeTab, setActiveTab] = useState(() => {
    try {
      const cleanRoute = resolveCleanSectionRoute();
      if (cleanRoute.tab && DIRECTORY_TABS.some((tab) => tab.id === cleanRoute.tab)) {
        return cleanRoute.tab;
      }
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
  const [isRadarOpen, setIsRadarOpen] = useState(() => {
    try {
      return new URLSearchParams(window.location.search).get('tab') === 'radar';
    } catch {
      return false;
    }
  });
  const [visitCount, setVisitCount] = useState(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(VISIT_SESSION_KEY) || 'null');
      return typeof saved?.count === 'number' ? saved.count : null;
    } catch {
      return null;
    }
  });

  // Track 1 real visit per browser session via Abacus (zero signup / CORS JSON)
  useEffect(() => {
    let alreadyCounted = false;
    try {
      const saved = JSON.parse(sessionStorage.getItem(VISIT_SESSION_KEY) || 'null');
      alreadyCounted = Boolean(saved?.counted);
    } catch {
      // Ignore storage errors
    }

    const controller = new AbortController();
    const endpoint = alreadyCounted ? ABACUS_GET_URL : ABACUS_HIT_URL;

    fetch(endpoint, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (typeof data?.value === 'number') {
          setVisitCount(data.value);
          try {
            sessionStorage.setItem(
              VISIT_SESSION_KEY,
              JSON.stringify({ count: data.value, counted: true })
            );
          } catch {
            // Ignore storage quota errors
          }
        }
      })
      .catch(() => {
        // Silent fallback when offline or blocked by ad blockers
      });

    return () => controller.abort();
  }, []);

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
          labComponents: Array.isArray(parsed?.labComponents)
            ? parsed.labComponents
            : [],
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

  // Keep URL query param (?tab=<id>) cleanly synced without overwriting ?kit=
  const initialKitParamRef = useRef(
    (() => {
      try {
        return new URLSearchParams(window.location.search).get('kit') || '';
      } catch {
        return '';
      }
    })()
  );

  useEffect(() => {
    if (dropRoute.mode !== 'gallery') return;
    try {
      const url = new URL(window.location.href);
      const cleanRoute = resolveCleanSectionRoute();
      // Preserve clean SEO path URLs like /alternatives/figma-penpot on initial load
      if (cleanRoute.tab === activeTab && cleanRoute.slug) {
        return;
      }
      if (url.searchParams.get('tab') !== activeTab) {
        url.searchParams.set('tab', activeTab);
        if (activeTab !== 'lab') url.searchParams.delete('c');
        if (activeTab !== 'skills') url.searchParams.delete('skill');
        if (activeTab !== 'themes') url.searchParams.delete('theme');
        if (!['alternatives', 'lab', 'tools'].includes(activeTab)) {
          url.searchParams.delete('item');
        }
        const nextPath = cleanRoute.tab ? '/' : url.pathname;
        window.history.replaceState(null, '', `${nextPath}${url.search}`);
      }
    } catch {
      // Ignore history API restrictions
    }
  }, [activeTab, dropRoute.mode]);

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

  const toggleKitLab = useCallback(
    (component) => {
      setStarterKit((prev) => {
        const currentLab = Array.isArray(prev.labComponents)
          ? prev.labComponents
          : [];
        const exists = currentLab.some((item) => item.id === component.id);
        if (exists) {
          showToast(`Removed "${component.name}" from Starter Kit.`);
          return {
            ...prev,
            labComponents: currentLab.filter(
              (item) => item.id !== component.id
            ),
          };
        }
        showToast(`Pinned "${component.name}" to Starter Kit.`);
        return {
          ...prev,
          labComponents: [
            ...currentLab,
            {
              id: component.id,
              name: component.name,
              category: component.category,
              fileName: component.fileName,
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

  // Hydrate Starter Kit automatically if ?kit=<base64url> is present on mount
  useEffect(() => {
    const rawKit = initialKitParamRef.current;
    if (!rawKit) return undefined;

    let cancelled = false;
    (async () => {
      try {
        const decoded = decodeKitBase64Url(rawKit);
        if (!decoded || typeof decoded !== 'object') return;

        const [themesMod, skillsMod, fontsMod, labMod] = await Promise.all([
          import('./data/themes.js'),
          import('./data/agentSkills.js'),
          import('./galleries/FontPairingsGallery.jsx'),
          import('./data/labComponents.js'),
        ]);

        if (cancelled) return;

        const themesList = themesMod.STARTER_THEMES || [];
        const skillsList = skillsMod.AGENT_SKILLS || [];
        const fontsList = fontsMod.STARTER_PAIRINGS || [];
        const labList = labMod.LAB_COMPONENTS || [];

        const matchedTheme = decoded.t
          ? themesList.find(
              (th) => th.id === decoded.t || th.slug === decoded.t
            )
          : null;

        const matchedPalette =
          decoded.p &&
          typeof decoded.p === 'object' &&
          Array.isArray(decoded.p.colors) &&
          decoded.p.colors.length > 0
            ? {
                id: decoded.p.id || 'shared-palette',
                name: decoded.p.name || 'Shared Palette',
                colors: decoded.p.colors,
              }
            : null;

        let matchedFont = null;
        if (decoded.f) {
          if (typeof decoded.f === 'object' && decoded.f.heading) {
            matchedFont = {
              id: decoded.f.id || decoded.f.heading.toLowerCase(),
              heading: decoded.f.heading,
              body: decoded.f.body || 'Inter',
              headingFallback: decoded.f.headingFallback || 'sans-serif',
              bodyFallback: decoded.f.bodyFallback || 'sans-serif',
              headingWeights: decoded.f.headingWeights,
              bodyWeights: decoded.f.bodyWeights,
              vibe: decoded.f.vibe || 'Custom',
            };
          } else {
            const key = String(decoded.f).toLowerCase();
            const foundFont = fontsList.find(
              (pair) =>
                pair.id === decoded.f ||
                pair.heading.toLowerCase() === key ||
                `${pair.heading} + ${pair.body}`.toLowerCase() === key
            );
            matchedFont = foundFont
              ? {
                  id: foundFont.id,
                  heading: foundFont.heading,
                  body: foundFont.body,
                  headingFallback: foundFont.headingFallback,
                  bodyFallback: foundFont.bodyFallback,
                  headingWeights: foundFont.headingWeights,
                  bodyWeights: foundFont.bodyWeights,
                  vibe: foundFont.vibe,
                }
              : {
                  id: String(decoded.f),
                  heading: String(decoded.f),
                  body: 'Inter',
                  headingFallback: 'sans-serif',
                  bodyFallback: 'sans-serif',
                  vibe: 'Shared',
                };
          }
        }

        const matchedSkills = Array.isArray(decoded.s)
          ? skillsList
              .filter((sk) => decoded.s.includes(sk.id))
              .map((sk) => ({
                id: sk.id,
                name: sk.name,
                category: sk.category,
                summary: sk.summary,
                skillMd: sk.skillMd,
              }))
          : [];

        const matchedLab = Array.isArray(decoded.l)
          ? labList
              .filter((item) => decoded.l.includes(item.id))
              .map((item) => ({
                id: item.id,
                name: item.name,
                category: item.category,
                fileName: item.fileName,
              }))
          : [];

        if (
          matchedTheme ||
          matchedPalette ||
          matchedFont ||
          matchedSkills.length > 0 ||
          matchedLab.length > 0
        ) {
          setStarterKit((prev) => ({
            theme: matchedTheme
              ? {
                  id: matchedTheme.id,
                  slug: matchedTheme.slug,
                  name: matchedTheme.name,
                  category: matchedTheme.category,
                  mode: matchedTheme.mode,
                  colors: matchedTheme.colors,
                  fonts: matchedTheme.fonts,
                  radius: matchedTheme.radius,
                  rules: matchedTheme.rules,
                  skillMd: matchedTheme.skillMd,
                }
              : null,
            palette: matchedPalette,
            font: matchedFont,
            icons: Array.isArray(prev.icons) ? prev.icons : [],
            skills: matchedSkills,
            labComponents: matchedLab,
          }));
          setIsStarterKitOpen(true);
          showToast('Loaded shared Starter Kit!');
        }

        try {
          const url = new URL(window.location.href);
          url.searchParams.delete('kit');
          window.history.replaceState(
            null,
            '',
            `${url.pathname}${url.search}`
          );
        } catch {
          // Ignore history API restrictions
        }
      } catch {
        // Ignore malformed ?kit= payloads safely
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [showToast]);

  const getShareableKitUrl = useCallback(() => {
    const payload = {
      t: starterKit.theme?.id || null,
      p: starterKit.palette
        ? {
            id: starterKit.palette.id,
            name: starterKit.palette.name,
            colors: starterKit.palette.colors,
          }
        : null,
      f: starterKit.font
        ? starterKit.font.id || starterKit.font.heading
        : null,
      s: (starterKit.skills || []).map((sk) => sk.id),
      l: (starterKit.labComponents || []).map((lb) => lb.id),
    };
    const encoded = encodeKitBase64Url(payload);
    return `${window.location.origin}/?kit=${encoded}`;
  }, [starterKit]);

  const kitCount =
    (starterKit.theme ? 1 : 0) +
    (starterKit.palette ? 1 : 0) +
    (starterKit.font ? 1 : 0) +
    starterKit.icons.length +
    (starterKit.skills?.length || 0) +
    (starterKit.labComponents?.length || 0);

  const currentTab =
    DIRECTORY_TABS.find((tab) => tab.id === activeTab) ?? DIRECTORY_TABS[0];

  const handleNavigateHomeFromDrop = useCallback(() => {
    setDropRoute({ mode: 'gallery', slug: '', encodedDrop: '' });
    try {
      window.history.pushState(null, '', `/?tab=${activeTab}`);
    } catch {
      window.location.href = '/';
    }
  }, [activeTab]);

  const handleOpenDropPreview = useCallback((encoded) => {
    if (!encoded) return;
    setDropRoute({ mode: 'gate', slug: '', encodedDrop: encoded });
    try {
      window.history.pushState(null, '', `/drop?d=${encoded}`);
    } catch {
      window.location.href = `/drop?d=${encoded}`;
    }
  }, []);

  // Render phone-friendly /make-drop link generator or /drop gate when matched
  if (dropRoute.mode === 'make') {
    return (
      <>
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center bg-white text-xs text-zinc-500 dark:bg-zinc-950 dark:text-zinc-400">
              Loading Drop Maker...
            </div>
          }
        >
          <MakeDropPage
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onNavigateHome={handleNavigateHomeFromDrop}
            onOpenDropPreview={handleOpenDropPreview}
            showToast={showToast}
          />
        </Suspense>
        <Toast message={toastMessage} onDismiss={() => setToastMessage('')} />
      </>
    );
  }

  if (dropRoute.mode === 'gate') {
    return (
      <>
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center bg-white text-xs text-zinc-500 dark:bg-zinc-950 dark:text-zinc-400">
              Loading drop gate...
            </div>
          }
        >
          <DropGatePage
            slug={dropRoute.slug}
            encodedDrop={dropRoute.encodedDrop}
            isDark={isDark}
            onToggleTheme={toggleTheme}
            onNavigateHome={handleNavigateHomeFromDrop}
            showToast={showToast}
          />
        </Suspense>
        <Toast message={toastMessage} onDismiss={() => setToastMessage('')} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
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
        onOpenLab={() => {
          setSearchQuery('');
          setActiveTab('lab');
        }}
        onResetHome={() => setActiveTab(DIRECTORY_TABS[0].id)}
      />

      <main className="pb-16">
        {/* ------------------------------------------------------------------
            Warm Editorial Hero Section (ResourceHive-inspired calm layout)
            Centered headline with italic serif accent + 1 clear CTA + quiet
            attribution/status links. Modify copy or primary action below.
           ------------------------------------------------------------------ */}
        <section className="mx-auto max-w-4xl px-4 pb-8 pt-12 text-center sm:px-6 sm:pb-10 sm:pt-16">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setIsRadarOpen(true)}
              className="inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-full border border-emerald-200/90 bg-emerald-50/80 px-3 text-[11px] font-medium text-emerald-800 transition-colors hover:border-emerald-300 hover:bg-emerald-100/80 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300 dark:hover:border-emerald-800 dark:hover:bg-emerald-950/70"
              title="Open WorldMonitor-style Live Design Radar Newsroom"
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
              <span>Live Radar</span>
              <ChevronRight className="h-3 w-3 shrink-0 opacity-75" />
            </button>

            {visitCount !== null && (
              <div
                className="inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-full border border-zinc-200/80 bg-white/80 px-3 font-mono text-[11px] font-medium tabular-nums text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
                title="Total sessions recorded across DeveloprKit"
              >
                <Eye className="h-3 w-3 shrink-0 text-zinc-400 dark:text-zinc-500" />
                <span>{visitCount.toLocaleString()}</span>
                <span className="font-sans">views</span>
              </div>
            )}
          </div>

          <h1 className="mx-auto mt-5 max-w-3xl text-balance text-3xl font-semibold leading-[1.08] tracking-tight text-zinc-900 sm:text-5xl dark:text-zinc-50">
            UI kits worth your time,{' '}
            <span className="font-serif-accent whitespace-nowrap text-[1.12em] font-normal text-zinc-800 dark:text-zinc-200">
              ready to ship.
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm text-zinc-600 sm:text-base dark:text-zinc-400">
            AI skills, interactive motion components, icons, palettes, and themes — free, browser-local, and zero login.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveTab('lab');
              }}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-sky-200 bg-sky-50 px-5 text-sm font-medium text-sky-900 shadow-sm transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-100/90 hover:shadow dark:border-sky-900 dark:bg-sky-950/60 dark:text-sky-100 dark:hover:bg-sky-900/70"
            >
              <span>Explore Interactive Lab</span>
              <ChevronRight className="h-4 w-4" />
            </button>

            <a
              href="https://x.com/mujebolnedo"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2 rounded-full border border-zinc-900 bg-zinc-900 px-5 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-zinc-800 hover:shadow dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              <span aria-hidden="true" className="text-sm leading-none">𝕏</span>
              <span>Follow @mujebolnedo</span>
            </a>
          </div>
        </section>

        {/* Slim Auto-Scrolling Live Design Radar Bar (opens full WorldMonitor board) */}
        <LiveRadarTicker onOpenRadar={() => setIsRadarOpen(true)} />

        {/* Compact 3-Card Spotlight Row (Interactive Lab, AI Skills, Latest Drop) */}
        <FeaturedStrip
          onOpenLab={() => {
            setSearchQuery('');
            setActiveTab('lab');
          }}
          onOpenSkills={() => {
            setSearchQuery('');
            setActiveTab('skills');
          }}
        />

        {/* Sponsor Strip hidden above the fold — modal stays accessible from Navbar */}
        <SponsorStrip
          hideStrip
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
            className="dk-no-scrollbar flex items-center gap-1 overflow-x-auto border-b border-zinc-200 pb-3 dark:border-zinc-800"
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
                  className={`inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                    isSelected
                      ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                      : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {Icon && <Icon className="h-3.5 w-3.5 shrink-0" />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* ----------------------------------------------------------------
              Active Tab Panel — Eager Landing Tab (AI Skills) + Lazy Galleries
             ---------------------------------------------------------------- */}
          {activeTab === 'skills' ? (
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
                    initialSearchSeed={
                      tabSearchSeed.tab === 'icons' ? tabSearchSeed : null
                    }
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
              ) : activeTab === 'directory' ? (
                <div role="tabpanel">
                  <DirectoryGallery
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    onOpenSponsor={() => setIsSponsorOpen(true)}
                    showToast={showToast}
                  />
                </div>
              ) : activeTab === 'palettes' ? (
                <div role="tabpanel">
                  <ColorPalettesGallery
                    onShowToast={showToast}
                    starterKit={starterKit}
                    onPinPalette={pinPalette}
                    onOpenSponsor={() => setIsSponsorOpen(true)}
                    initialSearchSeed={
                      tabSearchSeed.tab === 'palettes' ? tabSearchSeed : null
                    }
                  />
                </div>
              ) : activeTab === 'tools' ? (
                <div role="tabpanel">
                  <ToolsGallery
                    showToast={showToast}
                    initialSearchSeed={
                      tabSearchSeed.tab === 'tools' ? tabSearchSeed : null
                    }
                  />
                </div>
              ) : activeTab === 'alternatives' ? (
                <div role="tabpanel">
                  <AlternativesGallery
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    initialSearchSeed={
                      tabSearchSeed.tab === 'alternatives'
                        ? tabSearchSeed
                        : null
                    }
                    showToast={showToast}
                  />
                </div>
              ) : (
                // CuratedXGallery hidden for now — re-enable in tabs.js & here once direct X post URLs are ready
                <div role="tabpanel">
                  <InteractiveLabGallery
                    searchQuery={searchQuery}
                    onSearchChange={setSearchQuery}
                    initialSearchSeed={
                      tabSearchSeed.tab === 'lab' ? tabSearchSeed : null
                    }
                    starterKit={starterKit}
                    onToggleKitLab={toggleKitLab}
                    showToast={showToast}
                  />
                </div>
              )}
            </Suspense>
          )}
        </section>
      </main>

      {/* Clean 3-Column Editorial Footer */}
      <footer className="border-t border-zinc-200/80 bg-white/50 py-10 text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-4 sm:px-6">
          <div className="space-y-2">
            <div className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              DeveloprKit
            </div>
            <p className="max-w-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
              Free, browser-local UI kits, AI skills, interactive motion components, and live design radar.
            </p>
          </div>

          <div className="space-y-2">
            <div className="text-[10px] font-semibold uppercase tracking-[0.1em] text-zinc-400">
              Explore
            </div>
            <ul className="space-y-1.5">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveTab('lab')}
                  className="hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  Interactive Lab
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveTab('skills')}
                  className="hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  AI Skills &amp; MCP
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveTab('themes')}
                  className="hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  Full Themes
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <div className="text-[10px] font-semibold uppercase tracking-[0.1em] text-zinc-400">
              Build
            </div>
            <ul className="space-y-1.5">
              <li>
                <a href="/llms.txt" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                  llms.txt
                </a>
              </li>
              <li>
                <a href="/r/index.json" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                  shadcn Registry
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setIsSponsorOpen(true)}
                  className="hover:text-zinc-900 dark:hover:text-zinc-100"
                >
                  Sponsor DeveloprKit
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <div className="text-[10px] font-semibold uppercase tracking-[0.1em] text-zinc-400">
              Connect
            </div>
            <ul className="space-y-1.5">
              <li>
                <a href="https://x.com/mujebolnedo" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                  𝕏 @mujebolnedo
                </a>
              </li>
              <li>
                <a href="https://github.com/frenzyfox13/developrkit" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-900 dark:hover:text-zinc-100">
                  GitHub Repository
                </a>
              </li>
              <li>
                <span className="text-[11px] text-zinc-400">
                  Press <kbd className="rounded border border-zinc-200 px-1 py-0.5 font-mono text-[10px] dark:border-zinc-800">Ctrl+K</kbd> to jump
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-8 flex max-w-6xl flex-wrap items-center justify-between gap-2 border-t border-zinc-200/70 px-4 pt-5 text-[11px] text-zinc-400 sm:px-6 dark:border-zinc-800/70">
          <span>DeveloprKit · MIT Open Source</span>
          <span>
            Curated by{' '}
            <a
              href="https://x.com/mujebolnedo"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white"
            >
              @mujebolnedo
            </a>
          </span>
        </div>
      </footer>

      {/* Global Ctrl+K Command Search Modal */}
      {isSearchOpen && (
        <Suspense fallback={null}>
          <CommandSearch
            isOpen={isSearchOpen}
            activeTab={activeTab}
            onClose={() => setIsSearchOpen(false)}
            onOpenRadar={() => setIsRadarOpen(true)}
            onSelectTab={(tabId) => {
              setSearchQuery('');
              setActiveTab(tabId);
            }}
            onSelectResource={(tabId, itemQuery) => {
              setActiveTab(tabId);
              if (
                tabId === 'directory' ||
                tabId === 'skills' ||
                tabId === 'alternatives' ||
                tabId === 'curated-x'
              ) {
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

      {/* WorldMonitor-Style Live Radar Newsroom Drawer */}
      {isRadarOpen && (
        <Suspense fallback={null}>
          <LiveRadarDrawer
            isOpen={isRadarOpen}
            onClose={() => setIsRadarOpen(false)}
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
        onRemoveLab={(item) => toggleKitLab(item)}
        onClearKit={clearKit}
        onGetShareUrl={getShareableKitUrl}
        onNavigateTab={(tabId) => setActiveTab(tabId)}
        showToast={showToast}
      />

      {/* Dismissible Support Card (45s delay, lifted clear of bottom badges) */}
      <SupportToast />

      {/* Reusable Bottom-Right Copy Feedback Toast */}
      <Toast message={toastMessage} onDismiss={() => setToastMessage('')} />
    </div>
  );
}

