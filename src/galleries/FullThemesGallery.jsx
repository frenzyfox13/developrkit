// ============================================================================
// Full Themes Gallery — DeveloprKit (Themes 2.0 — 30 Starter Design Systems)
// Features:
//   - Industry filter pills with live counts (All 30, AI, Developer, SaaS,
//     Fintech, Commerce, Media, Studio) + Light / Dark mode filter
//   - Live mini-UI preview on every card using exact colors, fonts & radius
//     (mini navbar + headline + primary CTA button + badge)
//   - 3 one-click actions on each card: Copy DESIGN.md, Copy SKILL.md,
//     Copy CSS Vars (+ 5-tab Detail & Customizer modal)
// Add or edit design systems in src/data/themes.js.
// ============================================================================

import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Copy,
  Download,
  Check,
  Sparkles,
  FileCode2,
  Code2,
  Sun,
  Moon,
  X,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  ArrowRight,
  Layers,
  Terminal,
  Link2,
} from 'lucide-react';
import ViewModeToggle from '../components/ViewModeToggle.jsx';
import {
  THEME_INDUSTRIES,
  STARTER_THEMES,
  getReadableText,
  buildCssVars,
  buildTailwindV4Theme,
  buildThemeAiPrompt,
  buildDesignMarkdown,
  buildSkillMarkdown,
} from '../data/themes.js';

const MODE_FILTERS = [
  { id: 'all', label: 'All Modes' },
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
];

const MODAL_TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'tokens', label: 'Design Tokens' },
  { id: 'design', label: 'DESIGN.md' },
  { id: 'skill', label: 'SKILL.md' },
  { id: 'css-ai', label: 'CSS & AI' },
];

// Google Fonts used across the 18 themes (Inter & JetBrains Mono are in index.html)
const GOOGLE_THEME_FONTS = [
  'Plus Jakarta Sans',
  'Space Grotesk',
  'DM Sans',
  'Playfair Display',
  'Sora',
  'Outfit',
  'Newsreader',
  'Instrument Serif',
  'Cormorant Garamond',
  'Bricolage Grotesque',
  'Fraunces',
  'Manrope',
  'Fira Code',
  'IBM Plex Mono',
  'Space Mono',
];

function ensureThemeFontsLoaded() {
  GOOGLE_THEME_FONTS.forEach((family) => {
    const selector = `link[data-dk-font="${CSS.escape(family)}"]`;
    if (document.head.querySelector(selector)) return;

    const encoded = encodeURIComponent(family).replace(/%20/g, '+');
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?family=${encoded}&display=swap`;
    link.setAttribute('data-dk-font', family);
    document.head.appendChild(link);
  });
}

export default function FullThemesGallery({
  showToast,
  onShowToast,
  initialSearchSeed,
  starterKit,
  onPinTheme,
}) {
  const notify = showToast || onShowToast || (() => { });

  const [searchQuery, setSearchQuery] = useState('');
  const [activeIndustry, setActiveIndustry] = useState('All');
  const [activeMode, setActiveMode] = useState('all'); // 'all' | 'light' | 'dark'
  const [viewMode, setViewMode] = useState('grid');

  useEffect(() => {
    if (initialSearchSeed?.query) {
      setSearchQuery(initialSearchSeed.query);
      setActiveIndustry('All');
      setActiveMode('all');
    }
  }, [initialSearchSeed]);
  const [copiedId, setCopiedId] = useState('');
  const [inspectedTheme, setInspectedTheme] = useState(() => {
    try {
      const pathMatch = window.location.pathname.match(/^\/themes\/([^/]+)\/?$/i);
      const param =
        (pathMatch && pathMatch[1] ? decodeURIComponent(pathMatch[1]).trim() : '') ||
        new URLSearchParams(window.location.search).get('theme');
      return param ? STARTER_THEMES.find((t) => t.id === param) || null : null;
    } catch {
      return null;
    }
  });

  // Sync inspected theme to clean canonical path (/themes/<slug>) for X sharing
  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      if (inspectedTheme) {
        const next = `/themes/${encodeURIComponent(inspectedTheme.id)}`;
        if (window.location.pathname !== next) {
          window.history.replaceState(null, '', next);
        }
      } else if (/^\/themes\/[^/]+/i.test(window.location.pathname)) {
        window.history.replaceState(null, '', '/?tab=themes');
      } else {
        url.searchParams.delete('theme');
        window.history.replaceState(null, '', `${url.pathname}${url.search}`);
      }
    } catch {
      // Ignore history restrictions
    }
  }, [inspectedTheme]);

  const handleCopyThemeLink = async (theme) => {
    const shareUrl = `https://developrkit.netlify.app/themes/${encodeURIComponent(theme.id)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(`${theme.id}-link`);
      if (onShowToast) onShowToast(`Copied direct link to ${theme.name}!`);
      setTimeout(() => setCopiedId(''), 1400);
    } catch {
      if (onShowToast) onShowToast('Clipboard unavailable.');
    }
  };
  const [modalDocTab, setModalDocTab] = useState('overview'); // 'overview' | 'tokens' | 'design' | 'skill' | 'css-ai'
  const [showCustomizer, setShowCustomizer] = useState(false);
  const [customColors, setCustomColors] = useState(null);
  const [customRadiusPx, setCustomRadiusPx] = useState(8);

  useEffect(() => {
    ensureThemeFontsLoaded();
  }, []);

  useEffect(() => {
    if (!inspectedTheme) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setInspectedTheme(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inspectedTheme]);

  // Live theme counts per industry for filter pills
  const industryCounts = useMemo(() => {
    const counts = { All: STARTER_THEMES.length };
    THEME_INDUSTRIES.forEach((industry) => {
      counts[industry] = 0;
    });
    STARTER_THEMES.forEach((theme) => {
      if (counts[theme.industry] !== undefined) {
        counts[theme.industry] += 1;
      }
    });
    return counts;
  }, []);

  const filteredThemes = useMemo(() => {
    const clean = searchQuery.trim().toLowerCase();

    return STARTER_THEMES.filter((theme) => {
      if (activeIndustry !== 'All' && theme.industry !== activeIndustry) {
        return false;
      }
      if (activeMode !== 'all' && theme.mode !== activeMode) {
        return false;
      }
      if (!clean) return true;

      return (
        theme.name.toLowerCase().includes(clean) ||
        theme.tagline.toLowerCase().includes(clean) ||
        theme.category.toLowerCase().includes(clean) ||
        theme.industry.toLowerCase().includes(clean) ||
        theme.fonts.heading.toLowerCase().includes(clean) ||
        theme.fonts.body.toLowerCase().includes(clean)
      );
    });
  }, [searchQuery, activeIndustry, activeMode]);

  const copyText = async (text, toastText, flashKey) => {
    try {
      await navigator.clipboard.writeText(text);
      notify(toastText);
      setCopiedId(flashKey);
      setTimeout(() => {
        setCopiedId((current) => (current === flashKey ? '' : current));
      }, 1200);
    } catch {
      notify('Clipboard unavailable — please copy manually.');
    }
  };

  const handleDownloadFile = (content, filename) => {
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);

    notify(`Downloaded ${filename}`);
  };

  const openInspectModal = (theme, defaultTab = 'overview') => {
    setModalDocTab(defaultTab);
    setShowCustomizer(false);
    setCustomColors({ ...theme.colors });
    const parsedRadius = parseInt(theme.radius, 10);
    setCustomRadiusPx(Number.isNaN(parsedRadius) ? 8 : parsedRadius);
    setInspectedTheme(theme);
  };

  const resetCustomTheme = () => {
    if (!inspectedTheme) return;
    setCustomColors({ ...inspectedTheme.colors });
    const parsedRadius = parseInt(inspectedTheme.radius, 10);
    setCustomRadiusPx(Number.isNaN(parsedRadius) ? 8 : parsedRadius);
    notify(`Reset ${inspectedTheme.name} customizations.`);
  };

  // Builds a live customized theme object reflecting real-time picker & slider edits
  const customizedTheme = useMemo(() => {
    if (!inspectedTheme) return null;
    const activeColors = customColors || inspectedTheme.colors;
    const nextRadius = `${customRadiusPx}px`;
    const isCustomized =
      customRadiusPx !== (parseInt(inspectedTheme.radius, 10) || 0) ||
      activeColors.primary !== inspectedTheme.colors.primary ||
      activeColors.accent !== inspectedTheme.colors.accent ||
      activeColors.bg !== inspectedTheme.colors.bg ||
      activeColors.surface !== inspectedTheme.colors.surface;

    const merged = {
      ...inspectedTheme,
      name: isCustomized ? `${inspectedTheme.name} (Custom)` : inspectedTheme.name,
      radius: nextRadius,
      colors: {
        ...activeColors,
        text:
          activeColors.bg !== inspectedTheme.colors.bg
            ? getReadableText(activeColors.bg)
            : activeColors.text,
      },
    };
    return {
      ...merged,
      cssVars: buildCssVars(merged),
      tailwindTheme: buildTailwindV4Theme(merged),
      aiPrompt: buildThemeAiPrompt(merged),
      designMd: buildDesignMarkdown(merged),
      skillMd: buildSkillMarkdown(merged),
    };
  }, [inspectedTheme, customColors, customRadiusPx]);

  return (
    <div className="mt-5 space-y-5">
      {/* --------------------------------------------------------------------
          Top Controls Bar: Search, Light/Dark Mode Filter & Category Pills
         -------------------------------------------------------------------- */}
      <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-zinc-50/60 p-3 sm:p-4 dark:border-zinc-800 dark:bg-zinc-900/30">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search 30 themes (e.g. ElevenLabs, Cursor, Mercury, Warm Paper)..."
              className="h-9 w-full rounded-lg border border-zinc-200 bg-white pl-8 pr-8 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              {filteredThemes.length} of {STARTER_THEMES.length} themes
            </span>

            {/* Light / Dark Mode Filter */}
            <div
              role="group"
              aria-label="Filter by theme mode"
              className="inline-flex rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-950"
            >
              {MODE_FILTERS.map((mode) => (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setActiveMode(mode.id)}
                  className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors ${activeMode === mode.id
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                >
                  {mode.id === 'light' && <Sun className="h-3 w-3" />}
                  {mode.id === 'dark' && <Moon className="h-3 w-3" />}
                  <span>{mode.label}</span>
                </button>
              ))}
            </div>

            <ViewModeToggle
              viewMode={viewMode}
              onChange={setViewMode}
              label="Full Themes layout view"
            />
          </div>
        </div>

        {/* Industry Filter Pills with Live Counts */}
        <div className="flex flex-wrap items-center gap-1.5">
          {['All', ...THEME_INDUSTRIES].map((industry) => {
            const isActive = activeIndustry === industry;
            return (
              <button
                key={industry}
                type="button"
                onClick={() => setActiveIndustry(industry)}
                className={`inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-2.5 text-xs font-medium transition-colors ${isActive
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                  }`}
              >
                <span>{industry}</span>
                <span
                  className={`font-mono text-[10px] ${
                    isActive
                      ? 'text-zinc-300 dark:text-zinc-600'
                      : 'text-zinc-400 dark:text-zinc-500'
                  }`}
                >
                  {industryCounts[industry] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* --------------------------------------------------------------------
          Themes Grid
         -------------------------------------------------------------------- */}
      {filteredThemes.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-10 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/30 dark:text-zinc-400">
          No themes match your current filters. Try clearing the search or choosing All.
        </div>
      ) : viewMode === 'list' ? (
        <div className="divide-y divide-zinc-100 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:divide-zinc-900 dark:border-zinc-800 dark:bg-zinc-950">
          {filteredThemes.map((theme) => {
            const isDesignCopied = copiedId === `${theme.id}-md`;
            const isPinned = starterKit?.theme?.id === theme.id;
            const { colors, fonts } = theme;
            const swatches = [
              colors.bg,
              colors.surface,
              colors.primary,
              colors.accent,
            ];

            return (
              <div
                key={theme.id}
                onClick={() => openInspectModal(theme, 'overview')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openInspectModal(theme, 'overview');
                  }
                }}
                role="button"
                tabIndex={0}
                className="flex cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-zinc-50/80 focus:outline-none focus:bg-zinc-50 dark:hover:bg-zinc-900/40 dark:focus:bg-zinc-900/40"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  {/* Tiny Color Dots */}
                  <div className="flex shrink-0 items-center gap-1" aria-hidden="true">
                    {swatches.map((hex, i) => (
                      <span
                        key={`${theme.id}-dot-${i}`}
                        className="h-3 w-3 rounded-full border border-black/15 dark:border-white/15"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>

                  <span className="shrink-0 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {theme.name}
                  </span>

                  <span className="hidden truncate font-mono text-[11px] text-zinc-500 md:inline dark:text-zinc-400">
                    {fonts.heading} + {fonts.body}
                  </span>

                  <span className="hidden rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 lg:inline-block dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                    {theme.industry} · {theme.mode}
                  </span>
                </div>

                <div
                  className="flex shrink-0 items-center gap-1.5"
                  onClick={(e) => e.stopPropagation()}
                >
                  {onPinTheme && (
                    <button
                      type="button"
                      onClick={() => onPinTheme(theme)}
                      className={`inline-flex h-7 items-center gap-1 whitespace-nowrap rounded-lg border px-2 text-[11px] font-medium transition-colors ${
                        isPinned
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300'
                          : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                      }`}
                    >
                      {isPinned ? (
                        <Check className="h-3 w-3 shrink-0" />
                      ) : (
                        <Plus className="h-3 w-3 shrink-0" />
                      )}
                      <span>{isPinned ? 'In Kit' : 'Kit'}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        theme.designMd,
                        `Copied DESIGN.md for ${theme.name}.`,
                        `${theme.id}-md`
                      )
                    }
                    className="inline-flex h-7 items-center gap-1 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                  >
                    {isDesignCopied ? (
                      <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                    ) : (
                      <Copy className="h-3 w-3 shrink-0" />
                    )}
                    <span>{isDesignCopied ? 'Copied' : 'DESIGN.md'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredThemes.map((theme) => {
            const isDesignCopied = copiedId === `${theme.id}-md`;
            const isSkillCopied = copiedId === `${theme.id}-skill`;
            const isCssCopied = copiedId === `${theme.id}-css`;
            const { colors, fonts } = theme;
            const primaryInk = getReadableText(colors.primary);
            const accentInk = getReadableText(colors.accent);
            const swatches = [
              colors.bg,
              colors.surface,
              colors.text,
              colors.primary,
              colors.accent,
            ];

            return (
              <article
                key={theme.id}
                className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
              >
                {/* Card Header */}
                <div className="flex flex-col gap-2 border-b border-zinc-100 px-4 py-3 dark:border-zinc-900">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      {theme.name}
                    </h3>

                    <div className="flex shrink-0 items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openInspectModal(theme, 'overview')}
                        className="inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded border border-zinc-200 bg-white px-2 text-[10px] font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                        title="Open 5-tab Detail Modal & Live Customizer"
                      >
                        <FileCode2 className="h-3 w-3 shrink-0" />
                        <span>Inspect</span>
                      </button>
                      {onPinTheme && (() => {
                        const isPinned = starterKit?.theme?.id === theme.id;
                        return (
                          <button
                            type="button"
                            onClick={() => onPinTheme(theme)}
                            className={`inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded border px-2 text-[10px] font-medium transition-colors ${
                              isPinned
                                ? 'border-emerald-500/60 bg-emerald-50 text-emerald-700 dark:border-emerald-500/50 dark:bg-emerald-950/50 dark:text-emerald-300'
                                : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                            }`}
                            title={isPinned ? 'Remove theme from Starter Kit' : 'Pin theme to Starter Kit'}
                          >
                            {isPinned ? (
                              <Check className="h-3 w-3 shrink-0" />
                            ) : (
                              <Plus className="h-3 w-3 shrink-0" />
                            )}
                            <span>{isPinned ? 'In Kit' : '+ Kit'}</span>
                          </button>
                        );
                      })()}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="shrink-0 rounded border border-indigo-200 bg-indigo-50/70 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/40 dark:text-indigo-300">
                      {theme.industry}
                    </span>
                    <span className="shrink-0 rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                      {theme.category}
                    </span>
                    <span className="shrink-0 rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                      {theme.radius}
                    </span>
                  </div>

                  <p className="truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                    {theme.tagline}
                  </p>
                </div>

                {/* Live Mini-UI Preview (Navbar + Headline + Badge + Primary CTA) */}
                <div className="p-3.5">
                  <div
                    className="overflow-hidden p-4 transition-all"
                    style={{
                      backgroundColor: colors.bg,
                      color: colors.text,
                      borderRadius: theme.radius,
                      border: theme.borderStyle,
                      boxShadow: theme.shadow,
                      fontFamily: `'${fonts.body}', ${theme.bodyFallback}`,
                    }}
                  >
                    {/* Mini Navbar */}
                    <div
                      className="flex items-center justify-between pb-3"
                      style={{ borderBottom: `1px solid ${colors.border}` }}
                    >
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: colors.primary }}
                        />
                        <span>{theme.name}</span>
                      </div>
                      <div
                        className="flex items-center gap-2.5 text-[10px]"
                        style={{ color: colors.muted }}
                      >
                        <span>Docs</span>
                        <span>Blocks</span>
                        <span
                          className="px-2 py-0.5 font-semibold"
                          style={{
                            backgroundColor: colors.primary,
                            color: primaryInk,
                            borderRadius: theme.radius,
                          }}
                        >
                          Start
                        </span>
                      </div>
                    </div>

                    {/* Mini Hero + Surface Card */}
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-5 sm:items-center">
                      <div className="sm:col-span-3">
                        <span
                          className="inline-block px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider"
                          style={{
                            backgroundColor: colors.accent,
                            color: accentInk,
                            borderRadius: theme.radius,
                          }}
                        >
                          {theme.mode} system
                        </span>

                        <div
                          className="mt-2 text-base font-bold leading-snug tracking-tight"
                          style={{
                            fontFamily: `'${fonts.heading}', ${theme.headingFallback}`,
                          }}
                        >
                          Build interfaces with calm precision.
                        </div>

                        <p
                          className="mt-1 text-[11px] leading-relaxed"
                          style={{ color: colors.muted }}
                        >
                          Ready-made tokens, typography, and surface contrast.
                        </p>

                        <div className="mt-3 flex items-center gap-2">
                          <span
                            className="inline-block px-2.5 py-1 text-[10px] font-semibold"
                            style={{
                              backgroundColor: colors.primary,
                              color: primaryInk,
                              borderRadius: theme.radius,
                              border:
                                theme.id === 'neo-brutalist'
                                  ? '2px solid #000000'
                                  : 'none',
                              boxShadow:
                                theme.id === 'duolingo-playful'
                                  ? '0 3px 0 #46A302'
                                  : undefined,
                            }}
                          >
                            Primary CTA
                          </span>
                          <span
                            className="inline-block px-2.5 py-1 text-[10px] font-medium"
                            style={{
                              backgroundColor: colors.surface,
                              color: colors.text,
                              borderRadius: theme.radius,
                              border: theme.borderStyle,
                            }}
                          >
                            Secondary
                          </span>
                        </div>
                      </div>

                      {/* Mini Surface Card */}
                      <div
                        className="p-3 sm:col-span-2"
                        style={{
                          backgroundColor: colors.surface,
                          borderRadius: theme.radius,
                          border: theme.borderStyle,
                        }}
                      >
                        <div
                          className="font-mono text-[9px] uppercase tracking-wider"
                          style={{
                            color: colors.muted,
                            fontFamily: `'${fonts.mono}', monospace`,
                          }}
                        >
                          Type Pair
                        </div>
                        <div className="mt-1 text-xs font-semibold">
                          {fonts.heading}
                        </div>
                        <div
                          className="mt-0.5 text-[10px]"
                          style={{ color: colors.muted }}
                        >
                          {fonts.body} &middot; {fonts.mono}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Clickable Color Swatches & Font Summary */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 pb-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {swatches.map((hex, index) => (
                      <button
                        key={`${theme.id}-swatch-${index}`}
                        type="button"
                        onClick={() =>
                          copyText(
                            hex,
                            `Copied ${hex} from ${theme.name}.`,
                            `${theme.id}-hex-${index}`
                          )
                        }
                        className="group flex items-center gap-1 rounded border border-zinc-200 px-1.5 py-0.5 transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600"
                        title={`Click to copy ${hex}`}
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-sm border border-black/15 dark:border-white/15"
                          style={{ backgroundColor: hex }}
                        />
                        <span className="font-mono text-[9px] text-zinc-500 group-hover:text-zinc-900 dark:text-zinc-400 dark:group-hover:text-zinc-100">
                          {hex}
                        </span>
                      </button>
                    ))}
                  </div>

                  <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                    {fonts.heading} / {fonts.body}
                  </span>
                </div>

                {/* 3 One-Click Actions: Copy DESIGN.md, Copy SKILL.md, Copy CSS Vars */}
                <div className="mt-auto grid grid-cols-3 gap-1.5 border-t border-zinc-100 bg-zinc-50/50 p-2.5 dark:border-zinc-900 dark:bg-zinc-900/20">
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        theme.designMd,
                        `Copied DESIGN.md for ${theme.name}.`,
                        `${theme.id}-md`
                      )
                    }
                    className="inline-flex h-8 items-center justify-center gap-1 rounded-md border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                  >
                    {isDesignCopied ? (
                      <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                    ) : (
                      <Copy className="h-3 w-3 shrink-0" />
                    )}
                    <span className="truncate">
                      {isDesignCopied ? 'Copied!' : 'Copy DESIGN.md'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        theme.skillMd,
                        `Copied SKILL.md for ${theme.name}.`,
                        `${theme.id}-skill`
                      )
                    }
                    className="inline-flex h-8 items-center justify-center gap-1 rounded-md border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                  >
                    {isSkillCopied ? (
                      <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                    ) : (
                      <Sparkles className="h-3 w-3 shrink-0" />
                    )}
                    <span className="truncate">
                      {isSkillCopied ? 'Copied!' : 'Copy SKILL.md'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        theme.cssVars,
                        `Copied CSS variables for ${theme.name}.`,
                        `${theme.id}-css`
                      )
                    }
                    className="inline-flex h-8 items-center justify-center gap-1 rounded-md border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                  >
                    {isCssCopied ? (
                      <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                    ) : (
                      <Code2 className="h-3 w-3 shrink-0" />
                    )}
                    <span className="truncate">
                      {isCssCopied ? 'Copied!' : 'Copy CSS Vars'}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* --------------------------------------------------------------------
          5-Tab Theme Detail & Live Customizer Modal
          Tabs: Overview | Design Tokens | DESIGN.md | SKILL.md | CSS & AI
         -------------------------------------------------------------------- */}
      {customizedTheme && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/55 p-3 sm:p-4 backdrop-blur-sm"
          onClick={() => setInspectedTheme(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="theme-docs-modal-title"
        >
          <div
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex flex-col gap-3 border-b border-zinc-200 px-5 py-3.5 dark:border-zinc-800">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      id="theme-docs-modal-title"
                      className="text-sm font-semibold text-zinc-900 dark:text-zinc-100"
                    >
                      {customizedTheme.name}
                    </h3>
                    <span className="rounded border border-indigo-200 bg-indigo-50 px-1.5 py-0.5 text-[10px] font-medium text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/50 dark:text-indigo-300">
                      {customizedTheme.industry}
                    </span>
                    <span className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                      {customizedTheme.mode} mode
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                    {customizedTheme.tagline}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyThemeLink(inspectedTheme)}
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                    title="Copy direct share link"
                  >
                    {copiedId === `${inspectedTheme.id}-link` ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    ) : (
                      <Link2 className="h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>{copiedId === `${inspectedTheme.id}-link` ? 'Copied' : 'Link'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowCustomizer((open) => !open)}
                    className={`inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                      showCustomizer
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900'
                    }`}
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" />
                    <span>{showCustomizer ? 'Hide Editor' : 'Customize Tokens'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setInspectedTheme(null)}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                    aria-label="Close theme modal"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* 5-Tab Bar */}
              <div
                role="tablist"
                aria-label="Theme detail sections"
                className="flex flex-wrap items-center gap-1 rounded-lg border border-zinc-200 bg-zinc-50 p-1 dark:border-zinc-800 dark:bg-zinc-900"
              >
                {MODAL_TABS.map((tab) => {
                  const isActive = modalDocTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setModalDocTab(tab.id)}
                      className={`inline-flex h-7 shrink-0 items-center whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors ${
                        isActive
                          ? 'bg-zinc-900 text-white shadow-sm dark:bg-zinc-100 dark:text-zinc-900'
                          : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Scrollable Modal Content */}
            <div className="flex-1 space-y-4 overflow-y-auto bg-zinc-50/70 p-4 sm:p-5 dark:bg-zinc-900/40">
              {/* Collapsible Live Color & Radius Customizer */}
              {showCustomizer && (
                <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      Live Color &amp; Radius Editor
                    </span>
                    <button
                      type="button"
                      onClick={resetCustomTheme}
                      className="inline-flex items-center gap-1 whitespace-nowrap rounded px-2 py-0.5 text-[11px] font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                    >
                      <RotateCcw className="h-3 w-3 shrink-0" />
                      <span>Reset</span>
                    </button>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                    {[
                      { key: 'primary', label: 'Primary' },
                      { key: 'accent', label: 'Accent' },
                      { key: 'bg', label: 'Background' },
                      { key: 'surface', label: 'Surface' },
                    ].map((field) => (
                      <label
                        key={field.key}
                        className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50/70 px-2.5 py-1.5 dark:border-zinc-800 dark:bg-zinc-900/50"
                      >
                        <input
                          type="color"
                          value={customizedTheme.colors[field.key]}
                          onChange={(event) =>
                            setCustomColors((prev) => ({
                              ...prev,
                              [field.key]: event.target.value.toUpperCase(),
                            }))
                          }
                          className="h-6 w-6 shrink-0 cursor-pointer rounded border-0 bg-transparent p-0"
                          aria-label={`${field.label} color`}
                        />
                        <div className="min-w-0">
                          <div className="text-[10px] font-medium text-zinc-500 dark:text-zinc-400">
                            {field.label}
                          </div>
                          <div className="truncate font-mono text-[10px] font-semibold text-zinc-900 dark:text-zinc-100">
                            {customizedTheme.colors[field.key]}
                          </div>
                        </div>
                      </label>
                    ))}

                    <div className="col-span-2 flex flex-col justify-center rounded-lg border border-zinc-200 bg-zinc-50/70 px-3 py-1.5 sm:col-span-1 dark:border-zinc-800 dark:bg-zinc-900/50">
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="font-medium text-zinc-500 dark:text-zinc-400">
                          Radius
                        </span>
                        <span className="font-mono font-semibold text-zinc-900 dark:text-zinc-100">
                          {customRadiusPx}px
                        </span>
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={24}
                        step={2}
                        value={customRadiusPx}
                        onChange={(event) =>
                          setCustomRadiusPx(Number(event.target.value))
                        }
                        className="mt-1.5 w-full accent-zinc-900 dark:accent-zinc-100"
                        aria-label="Theme border radius"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ============================================================
                  TAB 1: OVERVIEW
                 ============================================================ */}
              {modalDocTab === 'overview' && (
                <div className="space-y-4">
                  {/* Live Mini-UI Preview */}
                  <div
                    className="overflow-hidden p-5 transition-all"
                    style={{
                      backgroundColor: customizedTheme.colors.bg,
                      color: customizedTheme.colors.text,
                      borderRadius: customizedTheme.radius,
                      border: customizedTheme.borderStyle,
                      boxShadow: customizedTheme.shadow,
                      fontFamily: `'${customizedTheme.fonts.body}', ${customizedTheme.bodyFallback}`,
                    }}
                  >
                    <div
                      className="flex items-center justify-between pb-3"
                      style={{ borderBottom: `1px solid ${customizedTheme.colors.border}` }}
                    >
                      <div className="flex items-center gap-2 text-xs font-semibold">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: customizedTheme.colors.primary }}
                        />
                        <span>{customizedTheme.name}</span>
                      </div>
                      <div
                        className="flex items-center gap-3 text-[11px]"
                        style={{ color: customizedTheme.colors.muted }}
                      >
                        <span>Overview</span>
                        <span>Tokens</span>
                        <span
                          className="px-2.5 py-0.5 font-semibold"
                          style={{
                            backgroundColor: customizedTheme.colors.primary,
                            color: getReadableText(customizedTheme.colors.primary),
                            borderRadius: customizedTheme.radius,
                          }}
                        >
                          Get Started
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-5 sm:items-center">
                      <div className="sm:col-span-3">
                        <span
                          className="inline-block px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
                          style={{
                            backgroundColor: customizedTheme.colors.accent,
                            color: getReadableText(customizedTheme.colors.accent),
                            borderRadius: customizedTheme.radius,
                          }}
                        >
                          {customizedTheme.industry} · {customizedTheme.mode}
                        </span>
                        <h4
                          className="mt-2.5 text-lg font-bold leading-snug tracking-tight"
                          style={{
                            fontFamily: `'${customizedTheme.fonts.heading}', ${customizedTheme.headingFallback}`,
                          }}
                        >
                          Ship crisp interfaces without guessing colors or type.
                        </h4>
                        <p
                          className="mt-1.5 text-xs leading-relaxed"
                          style={{ color: customizedTheme.colors.muted }}
                        >
                          {customizedTheme.tagline}
                        </p>
                        <div className="mt-3.5 flex flex-wrap items-center gap-2">
                          <span
                            className="inline-block px-3 py-1.5 text-xs font-semibold"
                            style={{
                              backgroundColor: customizedTheme.colors.primary,
                              color: getReadableText(customizedTheme.colors.primary),
                              borderRadius: customizedTheme.radius,
                              boxShadow:
                                customizedTheme.id === 'duolingo-playful'
                                  ? '0 3px 0 #46A302'
                                  : undefined,
                            }}
                          >
                            Primary Action
                          </span>
                          <span
                            className="inline-block px-3 py-1.5 text-xs font-medium"
                            style={{
                              backgroundColor: customizedTheme.colors.surface,
                              color: customizedTheme.colors.text,
                              borderRadius: customizedTheme.radius,
                              border: customizedTheme.borderStyle,
                            }}
                          >
                            Secondary Card
                          </span>
                        </div>
                      </div>

                      <div
                        className="p-3.5 sm:col-span-2"
                        style={{
                          backgroundColor: customizedTheme.colors.surface,
                          borderRadius: customizedTheme.radius,
                          border: customizedTheme.borderStyle,
                        }}
                      >
                        <div
                          className="font-mono text-[10px] uppercase tracking-wider"
                          style={{ color: customizedTheme.colors.muted }}
                        >
                          Font Pairing
                        </div>
                        <div className="mt-1 text-sm font-semibold">
                          {customizedTheme.fonts.heading}
                        </div>
                        <div
                          className="mt-0.5 text-xs"
                          style={{ color: customizedTheme.colors.muted }}
                        >
                          Body: {customizedTheme.fonts.body}
                        </div>
                        <div
                          className="mt-2 font-mono text-[11px]"
                          style={{ color: customizedTheme.colors.muted }}
                        >
                          Mono: {customizedTheme.fonts.mono}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Best Suited For Summary */}
                  <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      Best suited for
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {customizedTheme.bestFor || customizedTheme.tagline}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                      {customizedTheme.rules.map((rule, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400 dark:bg-zinc-600" />
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* 1-Click shadcn CLI Install Bar */}
                  <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        <Terminal className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                        <span>Install via shadcn CLI</span>
                      </span>
                      <span className="font-mono text-[10px] text-zinc-400">
                        static registry JSON
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 rounded-lg bg-zinc-950 px-3 py-2 text-zinc-100">
                      <code className="overflow-x-auto whitespace-nowrap font-mono text-[11px]">
                        {`npx shadcn@latest add https://developrkit.netlify.app/r/theme-${customizedTheme.slug}.json`}
                      </code>
                      <button
                        type="button"
                        onClick={() =>
                          copyText(
                            `npx shadcn@latest add https://developrkit.netlify.app/r/theme-${customizedTheme.slug}.json`,
                            `Copied shadcn install command for ${customizedTheme.name}`,
                            'overview-cli'
                          )
                        }
                        className="inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded border border-zinc-800 bg-zinc-900 px-2.5 text-[11px] font-medium text-zinc-200 hover:bg-zinc-800"
                      >
                        {copiedId === 'overview-cli' ? (
                          <Check className="h-3 w-3 shrink-0 text-emerald-400" />
                        ) : (
                          <Copy className="h-3 w-3 shrink-0" />
                        )}
                        <span>{copiedId === 'overview-cli' ? 'Copied' : 'Copy CLI'}</span>
                      </button>
                    </div>
                  </div>

                  {/* 4-Step "Where to start" Quick Guide */}
                  <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      Where to start
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                      {[
                        {
                          step: '1',
                          title: 'Read DESIGN.md',
                          desc: 'Review full layout & contrast rules.',
                          targetTab: 'design',
                        },
                        {
                          step: '2',
                          title: 'Check Tokens',
                          desc: 'Click any hex swatch or font family.',
                          targetTab: 'tokens',
                        },
                        {
                          step: '3',
                          title: 'Copy CSS',
                          desc: 'Paste :root vars or Tailwind @theme.',
                          targetTab: 'css-ai',
                        },
                        {
                          step: '4',
                          title: 'Run AI Prompt',
                          desc: 'Guide Cursor, Claude or Antigravity.',
                          targetTab: 'css-ai',
                        },
                      ].map((item) => (
                        <button
                          key={item.step}
                          type="button"
                          onClick={() => setModalDocTab(item.targetTab)}
                          className="group flex flex-col justify-between rounded-lg border border-zinc-200 bg-zinc-50/70 p-3 text-left transition-colors hover:border-zinc-400 hover:bg-white dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
                        >
                          <div>
                            <div className="flex items-center justify-between">
                              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-zinc-900 font-mono text-[10px] font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">
                                {item.step}
                              </span>
                              <ArrowRight className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-zinc-700 dark:group-hover:text-zinc-200" />
                            </div>
                            <div className="mt-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                              {item.title}
                            </div>
                            <div className="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                              {item.desc}
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* ============================================================
                  TAB 2: DESIGN TOKENS (Click-to-copy Swatches, Fonts & Shape)
                 ============================================================ */}
              {modalDocTab === 'tokens' && (
                <div className="space-y-4">
                  {/* Color Swatches */}
                  <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        Color Palette Tokens
                      </span>
                      <span className="font-mono text-[10px] text-zinc-400">
                        Click any swatch to copy HEX
                      </span>
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                      {[
                        { key: 'bg', label: 'Background (--color-bg)', usage: 'Main page canvas' },
                        { key: 'surface', label: 'Surface (--color-surface)', usage: 'Cards & containers' },
                        { key: 'text', label: 'Primary Text (--color-text)', usage: 'Headings & body copy' },
                        { key: 'muted', label: 'Muted Text (--color-muted)', usage: 'Labels & secondary text' },
                        { key: 'primary', label: 'Primary CTA (--color-primary)', usage: 'Buttons & active focus' },
                        { key: 'accent', label: 'Accent (--color-accent)', usage: 'Badges & highlights' },
                        { key: 'border', label: 'Border (--color-border)', usage: '1px dividers & strokes' },
                      ].map((token) => {
                        const hex = customizedTheme.colors[token.key];
                        const isCopied = copiedId === `token-${token.key}`;
                        return (
                          <button
                            key={token.key}
                            type="button"
                            onClick={() =>
                              copyText(hex, `Copied ${hex} (${token.key})`, `token-${token.key}`)
                            }
                            className="flex items-center gap-3 rounded-lg border border-zinc-200 bg-zinc-50/70 p-2.5 text-left transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-600"
                          >
                            <span
                              className="h-9 w-9 shrink-0 rounded-md border border-black/15 dark:border-white/15"
                              style={{ backgroundColor: hex }}
                            />
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                                {token.label}
                              </div>
                              <div className="truncate text-[10px] text-zinc-500 dark:text-zinc-400">
                                {token.usage}
                              </div>
                              <div className="mt-0.5 flex items-center gap-1 font-mono text-[11px] font-medium text-zinc-700 dark:text-zinc-300">
                                <span>{hex}</span>
                                {isCopied && <Check className="h-3 w-3 text-emerald-500" />}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Typography Stack */}
                  <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      Typography Stack
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {[
                        {
                          role: 'Heading Font',
                          family: customizedTheme.fonts.heading,
                          fallback: customizedTheme.headingFallback,
                          sample: 'Build calm interfaces',
                        },
                        {
                          role: 'Body & UI Font',
                          family: customizedTheme.fonts.body,
                          fallback: customizedTheme.bodyFallback,
                          sample: 'Clear contrast & readable copy.',
                        },
                        {
                          role: 'Monospace Font',
                          family: customizedTheme.fonts.mono,
                          fallback: 'monospace',
                          sample: '--radius: ' + customizedTheme.radius,
                        },
                      ].map((fontItem) => {
                        const cssRule = `'${fontItem.family}', ${fontItem.fallback}`;
                        const isCopied = copiedId === `font-${fontItem.role}`;
                        return (
                          <button
                            key={fontItem.role}
                            type="button"
                            onClick={() =>
                              copyText(cssRule, `Copied ${cssRule}`, `font-${fontItem.role}`)
                            }
                            className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3 text-left transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-600"
                          >
                            <div className="flex items-center justify-between text-[10px] text-zinc-500 dark:text-zinc-400">
                              <span>{fontItem.role}</span>
                              {isCopied ? (
                                <Check className="h-3 w-3 text-emerald-500" />
                              ) : (
                                <Copy className="h-3 w-3" />
                              )}
                            </div>
                            <div
                              className="mt-1.5 truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100"
                              style={{ fontFamily: cssRule }}
                            >
                              {fontItem.sample}
                            </div>
                            <div className="mt-1 truncate font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                              {cssRule}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Shape & Elevation */}
                  <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      Radius, Borders &amp; Shadows
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {[
                        { label: 'Border Radius', value: customizedTheme.radius, key: 'radius' },
                        { label: 'Border Style', value: customizedTheme.borderStyle, key: 'border' },
                        { label: 'Card Shadow', value: customizedTheme.shadow, key: 'shadow' },
                      ].map((shape) => {
                        const isCopied = copiedId === `shape-${shape.key}`;
                        return (
                          <button
                            key={shape.key}
                            type="button"
                            onClick={() =>
                              copyText(shape.value, `Copied ${shape.label}: ${shape.value}`, `shape-${shape.key}`)
                            }
                            className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3 text-left transition-colors hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/50 dark:hover:border-zinc-600"
                          >
                            <div className="flex items-center justify-between text-[10px] text-zinc-500 dark:text-zinc-400">
                              <span>{shape.label}</span>
                              {isCopied ? (
                                <Check className="h-3 w-3 text-emerald-500" />
                              ) : (
                                <Copy className="h-3 w-3" />
                              )}
                            </div>
                            <div className="mt-1 truncate font-mono text-[11px] font-medium text-zinc-900 dark:text-zinc-100">
                              {shape.value}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              {/* ============================================================
                  TAB 3: DESIGN.md
                 ============================================================ */}
              {modalDocTab === 'design' && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                      Complete structured <code className="font-mono">DESIGN.md</code> specification
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          copyText(
                            customizedTheme.designMd,
                            `Copied ${customizedTheme.slug}-DESIGN.md`,
                            'tab-design-copy'
                          )
                        }
                        className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                      >
                        {copiedId === 'tab-design-copy' ? (
                          <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400 dark:text-emerald-600" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 shrink-0" />
                        )}
                        <span>Copy DESIGN.md</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleDownloadFile(
                            customizedTheme.designMd,
                            `${customizedTheme.slug}-DESIGN.md`
                          )
                        }
                        className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                      >
                        <Download className="h-3.5 w-3.5 shrink-0" />
                        <span>Download .md</span>
                      </button>
                    </div>
                  </div>

                  <pre className="overflow-x-auto rounded-xl border border-zinc-200 bg-zinc-950 p-4 font-mono text-[11px] leading-relaxed text-zinc-100 dark:border-zinc-800">
                    <code>{customizedTheme.designMd}</code>
                  </pre>
                </div>
              )}

              {/* ============================================================
                  TAB 4: SKILL.md
                 ============================================================ */}
              {modalDocTab === 'skill' && (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                      Portable Agent <code className="font-mono">SKILL.md</code> rulebook for AI coding tools
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          copyText(
                            customizedTheme.skillMd,
                            `Copied ${customizedTheme.slug}-SKILL.md`,
                            'tab-skill-copy'
                          )
                        }
                        className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                      >
                        {copiedId === 'tab-skill-copy' ? (
                          <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400 dark:text-emerald-600" />
                        ) : (
                          <Sparkles className="h-3.5 w-3.5 shrink-0" />
                        )}
                        <span>Copy SKILL.md</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleDownloadFile(
                            customizedTheme.skillMd,
                            `${customizedTheme.slug}-SKILL.md`
                          )
                        }
                        className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                      >
                        <Download className="h-3.5 w-3.5 shrink-0" />
                        <span>Download .md</span>
                      </button>
                    </div>
                  </div>

                  <pre className="overflow-x-auto rounded-xl border border-zinc-200 bg-zinc-950 p-4 font-mono text-[11px] leading-relaxed text-zinc-100 dark:border-zinc-800">
                    <code>{customizedTheme.skillMd}</code>
                  </pre>
                </div>
              )}

              {/* ============================================================
                  TAB 5: CSS & AI (:root Vars + Tailwind v4 @theme + AI Prompt)
                 ============================================================ */}
              {modalDocTab === 'css-ai' && (
                <div className="space-y-4">
                  {/* 1-Click shadcn CLI Install Bar */}
                  <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        <Terminal className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                        <span>Install via shadcn CLI</span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          copyText(
                            `npx shadcn@latest add https://developrkit.netlify.app/r/theme-${customizedTheme.slug}.json`,
                            `Copied shadcn CLI command for ${customizedTheme.name}`,
                            'tab-shadcn-cli'
                          )
                        }
                        className="inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                      >
                        {copiedId === 'tab-shadcn-cli' ? (
                          <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                        ) : (
                          <Copy className="h-3 w-3 shrink-0" />
                        )}
                        <span>Copy CLI</span>
                      </button>
                    </div>
                    <pre className="overflow-x-auto rounded-lg bg-zinc-950 p-3 font-mono text-[11px] text-zinc-100">
                      <code>{`npx shadcn@latest add https://developrkit.netlify.app/r/theme-${customizedTheme.slug}.json`}</code>
                    </pre>
                  </div>

                  {/* :root CSS Variables */}
                  <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        <Code2 className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                        <span>CSS Custom Properties (:root)</span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          copyText(
                            customizedTheme.cssVars,
                            `Copied :root CSS vars for ${customizedTheme.name}`,
                            'tab-css-vars'
                          )
                        }
                        className="inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                      >
                        {copiedId === 'tab-css-vars' ? (
                          <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                        ) : (
                          <Copy className="h-3 w-3 shrink-0" />
                        )}
                        <span>Copy CSS Vars</span>
                      </button>
                    </div>
                    <pre className="overflow-x-auto rounded-lg bg-zinc-950 p-3.5 font-mono text-[11px] leading-relaxed text-zinc-100">
                      <code>{customizedTheme.cssVars}</code>
                    </pre>
                  </div>

                  {/* Tailwind v4 @theme Snippet */}
                  <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        <Layers className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                        <span>Tailwind v4 @theme Snippet</span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          copyText(
                            customizedTheme.tailwindTheme,
                            `Copied Tailwind v4 @theme for ${customizedTheme.name}`,
                            'tab-tw-theme'
                          )
                        }
                        className="inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                      >
                        {copiedId === 'tab-tw-theme' ? (
                          <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                        ) : (
                          <Copy className="h-3 w-3 shrink-0" />
                        )}
                        <span>Copy @theme</span>
                      </button>
                    </div>
                    <pre className="overflow-x-auto rounded-lg bg-zinc-950 p-3.5 font-mono text-[11px] leading-relaxed text-zinc-100">
                      <code>{customizedTheme.tailwindTheme}</code>
                    </pre>
                  </div>

                  {/* Ready-to-Paste AI Coding Prompt */}
                  <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
                    <div className="mb-2.5 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        <Terminal className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                        <span>Use with Cursor / Claude / Antigravity</span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          copyText(
                            customizedTheme.aiPrompt,
                            `Copied AI prompt for ${customizedTheme.name}`,
                            'tab-ai-prompt'
                          )
                        }
                        className="inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md bg-zinc-900 px-2.5 text-[11px] font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                      >
                        {copiedId === 'tab-ai-prompt' ? (
                          <Check className="h-3 w-3 shrink-0 text-emerald-400 dark:text-emerald-600" />
                        ) : (
                          <Sparkles className="h-3 w-3 shrink-0" />
                        )}
                        <span>Copy AI Prompt</span>
                      </button>
                    </div>
                    <pre className="overflow-x-auto whitespace-pre-wrap rounded-lg bg-zinc-950 p-3.5 font-mono text-[11px] leading-relaxed text-zinc-100">
                      <code>{customizedTheme.aiPrompt}</code>
                    </pre>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer + Attribution Disclaimer */}
            <div className="flex flex-col gap-2.5 border-t border-zinc-200 px-5 py-3 dark:border-zinc-800">
              <div className="flex flex-wrap items-center justify-between gap-2">
                {onPinTheme ? (
                  <button
                    type="button"
                    onClick={() => onPinTheme(customizedTheme)}
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                  >
                    {starterKit?.theme?.id === customizedTheme.id &&
                    starterKit?.theme?.radius === customizedTheme.radius &&
                    starterKit?.theme?.colors?.primary ===
                      customizedTheme.colors.primary ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                    ) : (
                      <Plus className="h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>Pin Theme to Starter Kit</span>
                  </button>
                ) : (
                  <span />
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        modalDocTab === 'skill'
                          ? customizedTheme.skillMd
                          : modalDocTab === 'css-ai'
                            ? customizedTheme.cssVars
                            : customizedTheme.designMd,
                        `Copied ${customizedTheme.name} spec to clipboard.`,
                        `footer-${modalDocTab}`
                      )
                    }
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                  >
                    {copiedId === `footer-${modalDocTab}` ? (
                      <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400 dark:text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>
                      {modalDocTab === 'skill'
                        ? 'Copy SKILL.md'
                        : modalDocTab === 'css-ai'
                          ? 'Copy CSS Vars'
                          : 'Copy DESIGN.md'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleDownloadFile(
                        modalDocTab === 'skill'
                          ? customizedTheme.skillMd
                          : customizedTheme.designMd,
                        modalDocTab === 'skill'
                          ? `${customizedTheme.slug}-SKILL.md`
                          : `${customizedTheme.slug}-DESIGN.md`
                      )
                    }
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                  >
                    <Download className="h-3.5 w-3.5 shrink-0" />
                    <span>Download .md</span>
                  </button>
                </div>
              </div>

              <p className="text-center text-[11px] text-zinc-400 dark:text-zinc-500">
                Independently analyzed design reference inspired by public UI patterns. Not affiliated with any brand.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
