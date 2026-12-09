// ============================================================================
// Color Palettes Gallery — DeveloprKit (Chunk 2)
// Features:
//   - 12 hand-picked SaaS & Editorial palettes pinned first ("Curated Pro")
//   - Fetches 1,000 MIT palettes from jsDelivr nice-color-palettes and caches
//     them in sessionStorage for instant revisits
//   - Auto-computes Dark/Light and Warm/Cool tags from RGB luminance & hue
//   - Search by name or #HEX, filter pills, "UI Preview" vs "Swatches" toggle
//   - Click any swatch to copy #HEX, plus "Copy CSS" & "Copy AI Prompt"
//   - Clean pagination (36 per page + "Load More" button)
// Customize curated palettes in CURATED_PALETTES or templates in helpers below.
// ============================================================================

import { Fragment, useEffect, useMemo, useState } from 'react';
import NativeSponsorCard from '../components/NativeSponsorCard.jsx';
import {
  Search,
  LayoutTemplate,
  Columns,
  Copy,
  Sparkles,
  Check,
  RefreshCw,
  Plus,
} from 'lucide-react';

const PALETTES_CDN_URL =
  'https://cdn.jsdelivr.net/npm/nice-color-palettes@4.0.0/1000.json';
const SESSION_CACHE_KEY = 'developrkit-palettes-v1';
const PAGE_SIZE = 36;

const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'curated', label: 'Curated Pro' },
  { id: 'dark', label: 'Dark' },
  { id: 'light', label: 'Light' },
  { id: 'warm', label: 'Warm' },
  { id: 'cool', label: 'Cool' },
];

// ============================================================================
// 12 Curated SaaS & Editorial Starter Palettes
// Add, reorder, or tweak these 5-color arrays anytime to shape the top rows.
// ============================================================================
export const CURATED_PALETTES = [
  {
    id: 'curated-linear-dark',
    name: 'Linear Dark',
    colors: ['#09090B', '#18181B', '#F4F4F5', '#5E6AD2', '#27272A'],
    curated: true,
  },
  {
    id: 'curated-warm-editorial',
    name: 'Warm Editorial',
    colors: ['#FAF7F2', '#EFE9DF', '#1F1B18', '#C85A32', '#D8CFC2'],
    curated: true,
  },
  {
    id: 'curated-stripe-indigo',
    name: 'Stripe Indigo',
    colors: ['#F8FAFC', '#EEF2FF', '#0F172A', '#635BFF', '#CBD5E1'],
    curated: true,
  },
  {
    id: 'curated-emerald-fintech',
    name: 'Emerald Fintech',
    colors: ['#061311', '#0D231F', '#ECFDF5', '#10B981', '#163832'],
    curated: true,
  },
  {
    id: 'curated-brutalist-amber',
    name: 'Brutalist Amber',
    colors: ['#141413', '#232220', '#FFFBEB', '#F59E0B', '#3B3934'],
    curated: true,
  },
  {
    id: 'curated-nordic-mist',
    name: 'Nordic Mist',
    colors: ['#F4F7F8', '#E4ECEF', '#1D2B32', '#3B7A8C', '#CBD8DD'],
    curated: true,
  },
  {
    id: 'curated-vercel-mono',
    name: 'Vercel Mono',
    colors: ['#000000', '#111111', '#FAFAFA', '#0070F3', '#262626'],
    curated: true,
  },
  {
    id: 'curated-obsidian-rose',
    name: 'Obsidian Rose',
    colors: ['#110B11', '#1E141E', '#FDF2F8', '#E11D48', '#332133'],
    curated: true,
  },
  {
    id: 'curated-terracotta-studio',
    name: 'Terracotta Studio',
    colors: ['#FFF8F4', '#F9E8DF', '#2B1D17', '#D95D39', '#E6CCC0'],
    curated: true,
  },
  {
    id: 'curated-oceanic-slate',
    name: 'Oceanic Slate',
    colors: ['#0B1120', '#162033', '#F1F5F9', '#38BDF8', '#25334D'],
    curated: true,
  },
  {
    id: 'curated-mint-paper',
    name: 'Mint Paper',
    colors: ['#F5FBF8', '#E3F4EC', '#112A22', '#059669', '#C7E4D6'],
    curated: true,
  },
  {
    id: 'curated-cyber-cobalt',
    name: 'Cyber Cobalt',
    colors: ['#090D16', '#131A2B', '#E2E8F0', '#3B82F6', '#232E4A'],
    curated: true,
  },
];

// ============================================================================
// Color Math & Accessibility Helpers
// Computes luminance, warmth, WCAG contrast, and realistic UI card role mapping.
// ============================================================================

function normalizeHex(hex) {
  if (typeof hex !== 'string') return '#000000';
  const clean = hex.trim().replace(/^#/, '');
  if (clean.length === 3) {
    return (
      '#' +
      clean
        .split('')
        .map((c) => c + c)
        .join('')
        .toUpperCase()
    );
  }
  return '#' + clean.slice(0, 6).toUpperCase();
}

function hexToRgb(hex) {
  const clean = normalizeHex(hex).slice(1);
  const num = parseInt(clean, 16);
  if (Number.isNaN(num)) return { r: 0, g: 0, b: 0 };
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

// Perceptual brightness between 0 (black) and 1 (white)
function getPerceptualLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

// WCAG relative luminance for accurate contrast ratio checks
function getRelativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  const toLinear = (channel) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function getContrastRatio(hexA, hexB) {
  const lumA = getRelativeLuminance(hexA);
  const lumB = getRelativeLuminance(hexB);
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

function getReadableText(backgroundHex) {
  return getContrastRatio('#FFFFFF', backgroundHex) >=
    getContrastRatio('#09090B', backgroundHex)
    ? '#FFFFFF'
    : '#09090B';
}

function getSaturationAndHue(hex) {
  const { r, g, b } = hexToRgb(hex);
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  if (delta === 0) return { hue: 0, sat: 0 };

  const light = (max + min) / 2;
  const sat = delta / (1 - Math.abs(2 * light - 1));

  let hue = 0;
  if (max === rn) hue = ((gn - bn) / delta) % 6;
  else if (max === gn) hue = (bn - rn) / delta + 2;
  else hue = (rn - gn) / delta + 4;

  hue = Math.round(hue * 60);
  if (hue < 0) hue += 360;

  return { hue, sat };
}

// Classifies a 5-color palette into Dark/Light and Warm/Cool automatically
function analyzePalette(colors) {
  const avgLum =
    colors.reduce((sum, hex) => sum + getPerceptualLuminance(hex), 0) /
    colors.length;

  let warmWeight = 0;
  let coolWeight = 0;

  colors.forEach((hex) => {
    const { hue, sat } = getSaturationAndHue(hex);
    if (sat < 0.08) return;
    // Reds, oranges, ambers, yellows, and warm pinks count as warm
    if (hue <= 68 || hue >= 285) {
      warmWeight += sat;
    } else {
      coolWeight += sat;
    }
  });

  const isDark = avgLum < 0.48;
  const isWarm = warmWeight >= coolWeight;

  return {
    isDark,
    isLight: !isDark,
    isWarm,
    isCool: !isWarm,
  };
}

// Picks crisp card surface, readable text, subtle border, and CTA accent
function getPreviewRoles(palette) {
  const colors = palette.colors;

  if (palette.curated) {
    // Curated palettes follow [bg, surface, text, accent, border]
    const [bg, surface, text, accent, border] = colors;
    return {
      cardBg: bg,
      innerSurface: surface,
      textPrimary:
        getContrastRatio(text, bg) >= 4.5 ? text : getReadableText(bg),
      accent,
      accentText: getReadableText(accent),
      borderColor: border,
    };
  }

  const sortedByLum = [...colors].sort(
    (a, b) => getPerceptualLuminance(a) - getPerceptualLuminance(b)
  );
  const darkPalette = palette.meta.isDark;

  const cardBg = darkPalette ? sortedByLum[0] : sortedByLum[4];
  const innerSurface = darkPalette ? sortedByLum[1] : sortedByLum[3];
  const candidateText = darkPalette ? sortedByLum[4] : sortedByLum[0];
  const textPrimary =
    getContrastRatio(candidateText, cardBg) >= 4.5
      ? candidateText
      : getReadableText(cardBg);

  // Pick the most saturated color with decent visibility as the accent CTA
  const accent = [...colors].sort((a, b) => {
    const scoreA =
      getSaturationAndHue(a).sat +
      (getContrastRatio(a, cardBg) >= 2.2 ? 0.4 : 0);
    const scoreB =
      getSaturationAndHue(b).sat +
      (getContrastRatio(b, cardBg) >= 2.2 ? 0.4 : 0);
    return scoreB - scoreA;
  })[0];

  return {
    cardBg,
    innerSurface,
    textPrimary,
    accent,
    accentText: getReadableText(accent),
    borderColor: darkPalette ? sortedByLum[1] : sortedByLum[3],
  };
}

// Formats CSS custom properties for one-click Copy CSS
function buildCssVariables(palette) {
  const roles = getPreviewRoles(palette);
  const lines = [
    `/* ${palette.name} — DeveloprKit */`,
    ':root {',
    ...palette.colors.map((hex, index) => `  --color-${index + 1}: ${hex};`),
    `  --surface-bg: ${roles.cardBg};`,
    `  --surface-card: ${roles.innerSurface};`,
    `  --text-primary: ${roles.textPrimary};`,
    `  --accent-primary: ${roles.accent};`,
    '}',
  ];
  return lines.join('\n');
}

// Formats a concise AI prompt for Cursor / Claude / Antigravity
function buildAiPrompt(palette) {
  const roles = getPreviewRoles(palette);
  return [
    `Apply the "${palette.name}" UI color system to this interface:`,
    `- Palette swatches: ${palette.colors.join(', ')}`,
    `- Page / card background: ${roles.cardBg}`,
    `- Elevated surface / badge background: ${roles.innerSurface}`,
    `- Primary text: ${roles.textPrimary}`,
    `- Primary CTA / accent: ${roles.accent} (button text: ${roles.accentText})`,
    `- Subtle 1px border: ${roles.borderColor}`,
    'Keep contrast accessible (WCAG AA+), preserve crisp 1px borders, and avoid muddy gradients.',
  ].join('\n');
}

function hydratePalette(raw) {
  const normalizedColors = raw.colors.map(normalizeHex);
  return {
    ...raw,
    colors: normalizedColors,
    meta: analyzePalette(normalizedColors),
  };
}

// ============================================================================
// Main Gallery Component
// ============================================================================
export default function ColorPalettesGallery({
  onShowToast,
  initialSearchSeed,
  starterKit,
  onPinPalette,
  onOpenSponsor,
}) {
  const [remotePalettes, setRemotePalettes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (initialSearchSeed?.query) {
      setSearchQuery(initialSearchSeed.query);
      setActiveFilter('all');
    }
  }, [initialSearchSeed]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [viewMode, setViewMode] = useState('preview'); // 'preview' | 'swatches'
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [copiedId, setCopiedId] = useState('');

  // Curated palettes are ready immediately with zero network wait
  const curatedList = useMemo(
    () => CURATED_PALETTES.map((item) => hydratePalette(item)),
    []
  );

  // Fetch 1,000 MIT palettes once per session and cache in sessionStorage
  const fetchPalettes = async (forceRefresh = false) => {
    setIsLoading(true);
    setLoadError('');

    try {
      if (!forceRefresh) {
        const cached = sessionStorage.getItem(SESSION_CACHE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setRemotePalettes(parsed.map((item) => hydratePalette(item)));
            setIsLoading(false);
            return;
          }
        }
      }

      const response = await fetch(PALETTES_CDN_URL);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error('Unexpected palette format');
      }

      const formatted = data
        .filter((item) => Array.isArray(item) && item.length >= 5)
        .map((colors, index) => ({
          id: `nice-${index + 1}`,
          name: `Palette #${String(index + 1).padStart(3, '0')}`,
          colors: colors.slice(0, 5).map(normalizeHex),
          curated: false,
        }));

      try {
        sessionStorage.setItem(SESSION_CACHE_KEY, JSON.stringify(formatted));
      } catch {
        // Ignore storage quota errors in restricted browsers
      }

      setRemotePalettes(formatted.map((item) => hydratePalette(item)));
    } catch {
      setLoadError(
        'Could not reach the palette CDN right now. Showing our 12 curated palettes.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPalettes(false);
  }, []);

  // Merge curated top picks + 1,000 fetched palettes
  const allPalettes = useMemo(
    () => [...curatedList, ...remotePalettes],
    [curatedList, remotePalettes]
  );

  // Filter by search query and active pill
  const filteredPalettes = useMemo(() => {
    const cleanQuery = searchQuery.trim().toLowerCase();

    return allPalettes.filter((palette) => {
      if (activeFilter === 'curated' && !palette.curated) return false;
      if (activeFilter === 'dark' && !palette.meta.isDark) return false;
      if (activeFilter === 'light' && !palette.meta.isLight) return false;
      if (activeFilter === 'warm' && !palette.meta.isWarm) return false;
      if (activeFilter === 'cool' && !palette.meta.isCool) return false;

      if (!cleanQuery) return true;

      const matchesName = palette.name.toLowerCase().includes(cleanQuery);
      const matchesHex = palette.colors.some((hex) =>
        hex.toLowerCase().includes(cleanQuery)
      );
      return matchesName || matchesHex;
    });
  }, [allPalettes, searchQuery, activeFilter]);

  // Reset pagination to 36 whenever filter or search changes
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [searchQuery, activeFilter]);

  const visiblePalettes = useMemo(
    () => filteredPalettes.slice(0, visibleCount),
    [filteredPalettes, visibleCount]
  );

  const remainingCount = Math.max(
    0,
    filteredPalettes.length - visiblePalettes.length
  );

  // Clipboard helper with instant Toast feedback
  const copyText = async (text, toastText, flashKey = '') => {
    try {
      await navigator.clipboard.writeText(text);
      onShowToast(toastText);
      if (flashKey) {
        setCopiedId(flashKey);
        setTimeout(() => {
          setCopiedId((current) => (current === flashKey ? '' : current));
        }, 1200);
      }
    } catch {
      onShowToast('Clipboard unavailable — please copy manually.');
    }
  };

  return (
    <div className="mt-5 space-y-5">
      {/* --------------------------------------------------------------------
          Gallery Top Controls Bar: Search, Filter Pills & View Toggle
         -------------------------------------------------------------------- */}
      <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-zinc-50/60 p-3 sm:p-4 dark:border-zinc-800 dark:bg-zinc-900/30">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          {/* Search Input (Name or Hex Code) */}
          <div className="relative w-full md:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search name or hex (e.g. Linear, #10B981)..."
              className="h-9 w-full rounded-lg border border-zinc-200 bg-white pl-8 pr-3 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600"
            />
          </div>

          {/* View Mode Toggle ("UI Preview" vs "Swatches") + Total Count */}
          <div className="flex flex-wrap items-center justify-between gap-2 md:justify-end">
            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              {filteredPalettes.length.toLocaleString()} palettes
              {isLoading ? ' (loading CDN...)' : ''}
            </span>

            <div
              role="group"
              aria-label="Palette view mode"
              className="inline-flex rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <button
                type="button"
                onClick={() => setViewMode('preview')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  viewMode === 'preview'
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <LayoutTemplate className="h-3.5 w-3.5" />
                <span>UI Preview</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('swatches')}
                className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                  viewMode === 'swatches'
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <Columns className="h-3.5 w-3.5" />
                <span>Swatches</span>
              </button>
            </div>
          </div>
        </div>

        {/* Filter Pills: All, Curated Pro, Dark, Light, Warm, Cool */}
        <div className="flex flex-wrap items-center gap-1.5">
          {FILTER_OPTIONS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {loadError && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-300">
            <span>{loadError}</span>
            <button
              type="button"
              onClick={() => fetchPalettes(true)}
              className="inline-flex items-center gap-1 font-medium underline underline-offset-2"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Retry</span>
            </button>
          </div>
        )}
      </div>

      {/* --------------------------------------------------------------------
          Empty State
         -------------------------------------------------------------------- */}
      {filteredPalettes.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-10 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/30 dark:text-zinc-400">
          No palettes match &ldquo;{searchQuery}&rdquo; under this filter. Try clearing the search or switching to All.
        </div>
      ) : (
        /* ------------------------------------------------------------------
            3-Column Responsive Palette Grid
           ------------------------------------------------------------------ */
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePalettes.map((palette, idx) => {
            const roles = getPreviewRoles(palette);
            const cssCopied = copiedId === `${palette.id}-css`;
            const promptCopied = copiedId === `${palette.id}-prompt`;

            return (
              <Fragment key={palette.id}>
                {visiblePalettes.length >= 6 && idx === 5 && (
                  <NativeSponsorCard
                    variant="directory"
                    onOpenSponsor={onOpenSponsor}
                  />
                )}

                <article className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700">
                {/* Card Header: Palette Name + Curated/Tone Tag + Pin to Kit */}
                <div className="flex items-center justify-between gap-2 border-b border-zinc-100 px-3.5 py-2.5 dark:border-zinc-900">
                  <div className="flex min-w-0 items-center gap-2">
                    <h3 className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      {palette.name}
                    </h3>
                    {palette.curated && (
                      <span className="shrink-0 rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                        Pro
                      </span>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="hidden font-mono text-[10px] text-zinc-400 sm:inline dark:text-zinc-500">
                      {palette.meta.isDark ? 'Dark' : 'Light'} ·{' '}
                      {palette.meta.isWarm ? 'Warm' : 'Cool'}
                    </span>

                    {onPinPalette && (() => {
                      const isPinned =
                        starterKit?.palette?.name === palette.name &&
                        JSON.stringify(starterKit?.palette?.colors) ===
                          JSON.stringify(palette.colors);
                      return (
                        <button
                          type="button"
                          onClick={() =>
                            onPinPalette({
                              id: palette.id,
                              name: palette.name,
                              colors: palette.colors,
                            })
                          }
                          className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-medium transition-colors ${
                            isPinned
                              ? 'border-emerald-500/60 bg-emerald-50 text-emerald-700 dark:border-emerald-500/50 dark:bg-emerald-950/50 dark:text-emerald-300'
                              : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                          }`}
                          title={isPinned ? 'Remove from Starter Kit' : 'Pin palette to Starter Kit'}
                        >
                          {isPinned ? (
                            <Check className="h-2.5 w-2.5" />
                          ) : (
                            <Plus className="h-2.5 w-2.5" />
                          )}
                          <span>{isPinned ? 'In Kit' : '+ Kit'}</span>
                        </button>
                      );
                    })()}
                  </div>
                </div>

                {/* Main Visual Area: Either "UI Preview" SaaS Mini-Card or "Swatches" */}
                {viewMode === 'preview' ? (
                  <div className="p-3">
                    <div
                      className="rounded-lg border p-3.5 transition-colors"
                      style={{
                        backgroundColor: roles.cardBg,
                        borderColor: roles.borderColor,
                        color: roles.textPrimary,
                      }}
                    >
                      <span
                        className="inline-block rounded-full px-2 py-0.5 text-[10px] font-medium"
                        style={{
                          backgroundColor: roles.innerSurface,
                          color: getReadableText(roles.innerSurface),
                          border: `1px solid ${roles.borderColor}`,
                        }}
                      >
                        New Release
                      </span>

                      <div className="mt-2.5 text-sm font-semibold leading-snug tracking-tight">
                        Ship faster with clean UI tokens
                      </div>

                      <p
                        className="mt-1 text-[11px] leading-relaxed opacity-80"
                      >
                        Live color contrast previewed on real components.
                      </p>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <span
                          className="inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-medium"
                          style={{
                            backgroundColor: roles.accent,
                            color: roles.accentText,
                          }}
                        >
                          Get Started
                        </span>

                        <span className="font-mono text-[10px] opacity-70">
                          {roles.accent}
                        </span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex h-36 w-full overflow-hidden border-b border-zinc-100 dark:border-zinc-900">
                    {palette.colors.map((hex, index) => (
                      <button
                        key={`${palette.id}-bar-${index}`}
                        type="button"
                        onClick={() =>
                          copyText(
                            hex,
                            `Copied ${hex} to clipboard.`,
                            `${palette.id}-hex-${index}`
                          )
                        }
                        style={{
                          backgroundColor: hex,
                          color: getReadableText(hex),
                        }}
                        className="group relative flex flex-1 flex-col items-center justify-end pb-2.5 transition-all hover:flex-[1.35] focus:outline-none"
                        title={`Copy ${hex}`}
                      >
                        <span className="rounded bg-black/20 px-1 py-0.5 font-mono text-[10px] font-medium opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                          {hex}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Clickable 5-Hex Swatch Strip (Available in Both View Modes) */}
                <div className="grid grid-cols-5 gap-1 px-3 pb-3 pt-1">
                  {palette.colors.map((hex, index) => {
                    const isHexCopied = copiedId === `${palette.id}-hex-${index}`;
                    return (
                      <button
                        key={`${palette.id}-chip-${index}`}
                        type="button"
                        onClick={() =>
                          copyText(
                            hex,
                            `Copied ${hex} to clipboard.`,
                            `${palette.id}-hex-${index}`
                          )
                        }
                        className="group flex flex-col items-center gap-1 rounded-md border border-zinc-100 p-1 transition-colors hover:border-zinc-300 dark:border-zinc-900 dark:hover:border-zinc-700"
                        title={`Click to copy ${hex}`}
                      >
                        <span
                          className="h-4 w-full rounded-sm border border-black/10 dark:border-white/10"
                          style={{ backgroundColor: hex }}
                        />
                        <span className="font-mono text-[9px] text-zinc-500 group-hover:text-zinc-900 dark:text-zinc-400 dark:group-hover:text-zinc-100">
                          {isHexCopied ? 'Copied' : hex.slice(1)}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Bottom Action Buttons: "Copy CSS" and "Copy AI Prompt" */}
                <div className="mt-auto grid grid-cols-2 gap-2 border-t border-zinc-100 bg-zinc-50/50 p-2.5 dark:border-zinc-900 dark:bg-zinc-900/20">
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        buildCssVariables(palette),
                        `Copied CSS variables for ${palette.name}.`,
                        `${palette.id}-css`
                      )
                    }
                    className="inline-flex h-8 items-center justify-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                  >
                    {cssCopied ? (
                      <Check className="h-3 w-3 text-emerald-500" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    <span>{cssCopied ? 'Copied CSS' : 'Copy CSS'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        buildAiPrompt(palette),
                        `Copied AI color prompt for ${palette.name}.`,
                        `${palette.id}-prompt`
                      )
                    }
                    className="inline-flex h-8 items-center justify-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                  >
                    {promptCopied ? (
                      <Check className="h-3 w-3 text-emerald-500" />
                    ) : (
                      <Sparkles className="h-3 w-3" />
                    )}
                    <span>{promptCopied ? 'Copied!' : 'Copy AI Prompt'}</span>
                  </button>
                </div>
              </article>
              </Fragment>
            );
          })}
        </div>
      )}

      {/* --------------------------------------------------------------------
          Pagination: "Load More" Button Showing Remaining Count
         -------------------------------------------------------------------- */}
      {remainingCount > 0 && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
          >
            <span>
              Load More ({remainingCount.toLocaleString()} remaining)
            </span>
          </button>
        </div>
      )}
    </div>
  );
}

