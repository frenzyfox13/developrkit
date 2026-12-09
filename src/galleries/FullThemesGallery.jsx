// ============================================================================
// Full Themes Gallery — DeveloprKit (18 Starter Design Systems)
// Features:
//   - Category filter pills (All, SaaS & Tech, AI & Productivity,
//     Editorial & Luxury, Indie & Bold) + Light / Dark mode filter
//   - Live mini-UI preview on every card using exact colors, fonts & radius
//     (mini navbar + headline + primary CTA button + badge)
//   - 3 one-click actions on each card: Copy DESIGN.md, Copy SKILL.md,
//     Copy CSS Vars (+ Docs inspect modal with Download .md)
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
} from 'lucide-react';
import {
  THEME_CATEGORIES,
  STARTER_THEMES,
  getReadableText,
  buildCssVars,
  buildDesignMarkdown,
  buildSkillMarkdown,
} from '../data/themes.js';

const MODE_FILTERS = [
  { id: 'all', label: 'All Modes' },
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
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
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeMode, setActiveMode] = useState('all'); // 'all' | 'light' | 'dark'

  useEffect(() => {
    if (initialSearchSeed?.query) {
      setSearchQuery(initialSearchSeed.query);
      setActiveCategory('All');
      setActiveMode('all');
    }
  }, [initialSearchSeed]);
  const [copiedId, setCopiedId] = useState('');
  const [inspectedTheme, setInspectedTheme] = useState(null);
  const [modalDocTab, setModalDocTab] = useState('design'); // 'design' | 'skill' | 'css'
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

  const filteredThemes = useMemo(() => {
    const clean = searchQuery.trim().toLowerCase();

    return STARTER_THEMES.filter((theme) => {
      if (activeCategory !== 'All' && theme.category !== activeCategory) {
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
        theme.fonts.heading.toLowerCase().includes(clean) ||
        theme.fonts.body.toLowerCase().includes(clean)
      );
    });
  }, [searchQuery, activeCategory, activeMode]);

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

  const openInspectModal = (theme, defaultTab = 'design') => {
    setModalDocTab(defaultTab);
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
      designMd: buildDesignMarkdown(merged),
      skillMd: buildSkillMarkdown(merged),
    };
  }, [inspectedTheme, customColors, customRadiusPx]);

  const modalContent = customizedTheme
    ? modalDocTab === 'skill'
      ? customizedTheme.skillMd
      : modalDocTab === 'css'
        ? customizedTheme.cssVars
        : customizedTheme.designMd
    : '';

  const modalFilename = customizedTheme
    ? modalDocTab === 'skill'
      ? `${customizedTheme.slug}-SKILL.md`
      : modalDocTab === 'css'
        ? `${customizedTheme.slug}-tokens.css`
        : `${customizedTheme.slug}-DESIGN.md`
    : '';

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
              placeholder="Search 18 themes (e.g. Linear, Warm Paper, Brutalist)..."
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
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {['All', ...THEME_CATEGORIES].map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${isActive
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                  }`}
              >
                {category}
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
                <div className="flex items-center justify-between gap-2 border-b border-zinc-100 px-4 py-3 dark:border-zinc-900">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {theme.name}
                      </h3>
                      <span className="shrink-0 rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 text-[10px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                        {theme.category}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                      {theme.tagline}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                      {theme.radius}
                    </span>
                    <button
                      type="button"
                      onClick={() => openInspectModal(theme, 'design')}
                      className="inline-flex items-center gap-1 rounded border border-zinc-200 bg-white px-2 py-0.5 text-[10px] font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                      title="Inspect DESIGN.md, SKILL.md, and Download .md"
                    >
                      <FileCode2 className="h-3 w-3" />
                      <span>Inspect</span>
                    </button>
                    {onPinTheme && (() => {
                      const isPinned = starterKit?.theme?.id === theme.id;
                      return (
                        <button
                          type="button"
                          onClick={() => onPinTheme(theme)}
                          className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                            isPinned
                              ? 'border-emerald-500/60 bg-emerald-50 text-emerald-700 dark:border-emerald-500/50 dark:bg-emerald-950/50 dark:text-emerald-300'
                              : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                          }`}
                          title={isPinned ? 'Remove theme from Starter Kit' : 'Pin theme to Starter Kit'}
                        >
                          {isPinned ? (
                            <Check className="h-3 w-3" />
                          ) : (
                            <Plus className="h-3 w-3" />
                          )}
                          <span>{isPinned ? 'In Kit' : '+ Kit'}</span>
                        </button>
                      );
                    })()}
                  </div>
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
          Inspect & Live Customizer Modal
          Edit Colors & Radius + Live Mini Preview + DESIGN.md | SKILL.md | CSS Vars
         -------------------------------------------------------------------- */}
      {customizedTheme && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-sm"
          onClick={() => setInspectedTheme(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="theme-docs-modal-title"
        >
          <div
            className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-5 py-3.5 dark:border-zinc-800">
              <div>
                <h3
                  id="theme-docs-modal-title"
                  className="text-sm font-semibold text-zinc-900 dark:text-zinc-100"
                >
                  {customizedTheme.name} — Live Editor &amp; Specs
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {customizedTheme.category} &middot; {customizedTheme.mode} mode
                </p>
              </div>

              <div className="flex items-center gap-2">
                <div
                  role="tablist"
                  aria-label="Theme specification format"
                  className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900"
                >
                  {[
                    { id: 'design', label: 'DESIGN.md' },
                    { id: 'skill', label: 'SKILL.md' },
                    { id: 'css', label: 'CSS Vars' },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={modalDocTab === tab.id}
                      onClick={() => setModalDocTab(tab.id)}
                      className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${modalDocTab === tab.id
                          ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                          : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                        }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setInspectedTheme(null)}
                  className="rounded-md border border-zinc-200 p-1 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                  aria-label="Close theme modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Scrollable Body: Edit Colors & Radius + Live Mini Preview + Markdown/CSS */}
            <div className="flex-1 space-y-4 overflow-y-auto bg-zinc-50/70 p-4 dark:bg-zinc-900/40">
              {/* Edit Colors & Radius Panel */}
              <div className="rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    Edit Colors &amp; Radius
                  </span>
                  <button
                    type="button"
                    onClick={resetCustomTheme}
                    className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Reset</span>
                  </button>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-5">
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

                  {/* Border Radius Slider (0px - 24px) */}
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

                {/* Live Mini Preview of Customized Theme */}
                <div
                  className="mt-3 flex flex-wrap items-center justify-between gap-3 p-3.5 transition-all"
                  style={{
                    backgroundColor: customizedTheme.colors.bg,
                    color: customizedTheme.colors.text,
                    borderRadius: customizedTheme.radius,
                    border: customizedTheme.borderStyle,
                    fontFamily: `'${customizedTheme.fonts.body}', ${customizedTheme.bodyFallback}`,
                  }}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider"
                        style={{
                          backgroundColor: customizedTheme.colors.accent,
                          color: getReadableText(customizedTheme.colors.accent),
                          borderRadius: customizedTheme.radius,
                        }}
                      >
                        Live Preview
                      </span>
                      <span
                        className="text-xs font-bold"
                        style={{
                          fontFamily: `'${customizedTheme.fonts.heading}', ${customizedTheme.headingFallback}`,
                        }}
                      >
                        {customizedTheme.name}
                      </span>
                    </div>
                    <p
                      className="mt-1 text-[11px]"
                      style={{ color: customizedTheme.colors.muted }}
                    >
                      Every token below updates in real time as you tweak colors and radius.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span
                      className="px-2.5 py-1 text-[11px] font-semibold"
                      style={{
                        backgroundColor: customizedTheme.colors.primary,
                        color: getReadableText(customizedTheme.colors.primary),
                        borderRadius: customizedTheme.radius,
                      }}
                    >
                      Primary CTA
                    </span>
                    <span
                      className="px-2.5 py-1 text-[11px] font-medium"
                      style={{
                        backgroundColor: customizedTheme.colors.surface,
                        color: customizedTheme.colors.text,
                        borderRadius: customizedTheme.radius,
                        border: customizedTheme.borderStyle,
                      }}
                    >
                      Surface Card
                    </span>
                  </div>
                </div>
              </div>

              {/* Live Generated Source Code */}
              <pre className="overflow-x-auto rounded-lg border border-zinc-200 bg-zinc-950 p-4 font-mono text-[11px] leading-relaxed text-zinc-100 dark:border-zinc-800">
                <code>{modalContent}</code>
              </pre>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200 px-5 py-3 dark:border-zinc-800">
              {onPinTheme ? (
                <button
                  type="button"
                  onClick={() => onPinTheme(customizedTheme)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                >
                  {starterKit?.theme?.id === customizedTheme.id &&
                  starterKit?.theme?.radius === customizedTheme.radius &&
                  starterKit?.theme?.colors?.primary ===
                    customizedTheme.colors.primary ? (
                    <Check className="h-3.5 w-3.5 text-emerald-500" />
                  ) : (
                    <Plus className="h-3.5 w-3.5" />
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
                      modalContent,
                      `Copied ${modalFilename} to clipboard.`,
                      `modal-${modalDocTab}`
                    )
                  }
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                >
                  {copiedId === `modal-${modalDocTab}` ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-600" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>Copy</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDownloadFile(modalContent, modalFilename)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download .md</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
