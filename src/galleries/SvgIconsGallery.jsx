// ============================================================================
// SVG Icons & Brand Logos Gallery — DeveloprKit (Chunk 8)
// Features:
//   - Top view switch: "UI Icons" vs "Brand Logos (SVGL)" + "★ Favorites" filter
//   - 6 on-demand Iconify packs cached in memory (Lucide, Tabler, Phosphor,
//     Solar, Heroicons, Pixelarticons) with 120-per-page pagination
//   - EveryIcon-style toolbar:
//       * Instant Click Mode: Inspect | SVG | JSX
//       * Card Density Toggle: S | M | L
//       * Filters & Preview Popover (Color swatches + custom hex picker +
//         16px-64px size slider + Reset)
//   - Hover Copy & Star (★) actions persisted to localStorage (developrkit_fav_icons)
//   - Inspect modal with large preview, Copy SVG, Copy React JSX, Download .svg
//   - SVGL Brand Logos mode with sessionStorage cache, search, Copy SVG, Download .svg
// Add more Iconify packs in ICON_PACKS or color swatches in COLOR_SWATCHES below.
// ============================================================================

import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import NativeSponsorCard from '../components/NativeSponsorCard.jsx';
import {
  Search,
  SlidersHorizontal,
  Copy,
  Star,
  Download,
  Code2,
  Check,
  RefreshCw,
  X,
  RotateCcw,
  Shapes,
  Sparkles,
  Plus,
} from 'lucide-react';

// ============================================================================
// Configuration & Constants
// ============================================================================
const ICONIFY_PAGE_SIZE = 120;
const SVGL_PAGE_SIZE = 60;
const FAV_STORAGE_KEY = 'developrkit_fav_icons';
const SVGL_SESSION_KEY = 'developrkit_svgl_cache_v1';
const SVGL_API_URL = 'https://api.svgl.app';

const DEFAULT_ICON_SIZE = 26;
const DEFAULT_ICON_COLOR = 'currentColor';

// Add or reorder Iconify JSON packs here
const ICON_PACKS = [
  { prefix: 'lucide', label: 'Lucide' },
  { prefix: 'tabler', label: 'Tabler Icons' },
  { prefix: 'ph', label: 'Phosphor' },
  { prefix: 'solar', label: 'Solar' },
  { prefix: 'heroicons', label: 'Heroicons' },
  { prefix: 'pixelarticons', label: 'Pixelarticons' },
];

const CLICK_MODES = [
  { id: 'inspect', label: 'Inspect' },
  { id: 'svg', label: 'SVG' },
  { id: 'jsx', label: 'JSX' },
];

const CARD_DENSITIES = {
  S: 'grid-cols-3 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10',
  M: 'grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8',
  L: 'grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5',
};

const COLOR_SWATCHES = [
  { value: 'currentColor', label: 'currentColor (auto)' },
  { value: '#6366F1', label: 'Indigo' },
  { value: '#06B6D4', label: 'Cyan' },
  { value: '#10B981', label: 'Emerald' },
  { value: '#F59E0B', label: 'Amber' },
  { value: '#F43F5E', label: 'Rose' },
];

// ============================================================================
// Module-Level Memory Caches (instant switching across packs & tabs)
// ============================================================================
const iconPackCache = new Map();
let svglListCache = null;
const svglSvgTextCache = new Map();

// ============================================================================
// SVG, JSX & Storage Helpers
// ============================================================================

function sanitizeSvgBody(rawBody) {
  return String(rawBody || '')
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/\son\w+="[^"]*"/gi, '');
}

function isStrokeIconBody(body) {
  return body.includes('stroke=') && !body.includes('fill="currentColor"');
}

// Bakes a custom hex color into Iconify body markup when not using currentColor
function applyColorToBody(rawBody, color) {
  const clean = sanitizeSvgBody(rawBody);
  if (!color || color === 'currentColor') return clean;
  return clean.replace(/currentColor/gi, color);
}

function buildCleanSvg(icon, size, color) {
  const inner = applyColorToBody(icon.body, color);
  const w = icon.width || 24;
  const h = icon.height || 24;
  const strokeBased = isStrokeIconBody(icon.body);
  const resolvedColor = color === 'currentColor' ? 'currentColor' : color;

  const extraAttrs = strokeBased
    ? ` fill="none" stroke="${resolvedColor}" stroke-linecap="round" stroke-linejoin="round"`
    : ` fill="${resolvedColor}"`;

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${w} ${h}"${extraAttrs}>`,
    `  ${inner}`,
    '</svg>',
  ].join('\n');
}

function toPascalCase(kebabName) {
  return String(kebabName || 'Icon')
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function bodyToJsx(rawBody, color) {
  return applyColorToBody(rawBody, color)
    .replace(/stroke-width="([^"]*)"/g, 'strokeWidth={$1}')
    .replace(/stroke-linecap=/g, 'strokeLinecap=')
    .replace(/stroke-linejoin=/g, 'strokeLinejoin=')
    .replace(/stroke-dasharray=/g, 'strokeDasharray=')
    .replace(/stroke-dashoffset=/g, 'strokeDashoffset=')
    .replace(/stroke-miterlimit=/g, 'strokeMiterlimit=')
    .replace(/stroke-opacity=/g, 'strokeOpacity=')
    .replace(/fill-rule=/g, 'fillRule=')
    .replace(/clip-rule=/g, 'clipRule=')
    .replace(/clip-path=/g, 'clipPath=')
    .replace(/fill-opacity=/g, 'fillOpacity=');
}

function buildReactJsx(icon, size, color) {
  const componentName = `${toPascalCase(icon.name)}Icon`;
  const jsxInner = bodyToJsx(icon.body, color);
  const w = icon.width || 24;
  const h = icon.height || 24;
  const strokeBased = isStrokeIconBody(icon.body);
  const resolvedColor = color === 'currentColor' ? 'currentColor' : color;

  const attrLines = strokeBased
    ? [
        '      fill="none"',
        `      stroke="${resolvedColor}"`,
        '      strokeLinecap="round"',
        '      strokeLinejoin="round"',
      ]
    : [`      fill="${resolvedColor}"`];

  return [
    `export function ${componentName}({ className = 'shrink-0', ...props }) {`,
    '  return (',
    '    <svg',
    '      xmlns="http://www.w3.org/2000/svg"',
    `      width={${size}}`,
    `      height={${size}}`,
    `      viewBox="0 0 ${w} ${h}"`,
    ...attrLines,
    '      className={className}',
    '      {...props}',
    '    >',
    `      ${jsxInner}`,
    '    </svg>',
    '  );',
    '}',
  ].join('\n');
}

function loadSavedFavorites() {
  try {
    const raw = localStorage.getItem(FAV_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && item.id && item.body);
  } catch {
    return [];
  }
}

function resolveSvglRoute(route) {
  if (!route) return '';
  if (typeof route === 'string') return route;
  if (typeof route === 'object') {
    const isDarkDoc = document.documentElement.classList.contains('dark');
    return isDarkDoc
      ? route.dark || route.light || ''
      : route.light || route.dark || '';
  }
  return '';
}

function normalizeSvglCategory(category) {
  if (Array.isArray(category)) return category.join(', ');
  return String(category || 'Brand');
}

// ============================================================================
// Main Gallery Component
// ============================================================================
export default function SvgIconsGallery({
  showToast,
  onShowToast,
  starterKit,
  onToggleKitIcon,
  onOpenSponsor,
}) {
  const notify = showToast || onShowToast || (() => {});

  // Top-level mode: 'icons' | 'svgl'
  const [viewMode, setViewMode] = useState('icons');
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  // UI Icons state
  const [activePack, setActivePack] = useState('lucide');
  const [packIcons, setPackIcons] = useState(
    () => iconPackCache.get('lucide') || []
  );
  const [isPackLoading, setIsPackLoading] = useState(
    () => !iconPackCache.has('lucide')
  );
  const [packError, setPackError] = useState('');

  // EveryIcon-style toolbar state
  const [searchQuery, setSearchQuery] = useState('');
  const [clickMode, setClickMode] = useState('inspect'); // 'inspect' | 'svg' | 'jsx'
  const [cardDensity, setCardDensity] = useState('M'); // 'S' | 'M' | 'L'
  const [iconColor, setIconColor] = useState(DEFAULT_ICON_COLOR);
  const [iconSize, setIconSize] = useState(DEFAULT_ICON_SIZE);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);

  // Pagination & Inspect modal
  const [visibleCount, setVisibleCount] = useState(ICONIFY_PAGE_SIZE);
  const [inspectedIcon, setInspectedIcon] = useState(null);
  const [copiedKey, setCopiedKey] = useState('');

  // Persistent favorites stored in localStorage
  const [favorites, setFavorites] = useState(loadSavedFavorites);

  // Brand Logos (SVGL) state
  const [svglLogos, setSvglLogos] = useState(() => svglListCache || []);
  const [isSvglLoading, setIsSvglLoading] = useState(false);
  const [svglError, setSvglError] = useState('');
  const [svglVisibleCount, setSvglVisibleCount] = useState(SVGL_PAGE_SIZE);

  const filtersPopoverRef = useRef(null);

  // Persist favorites whenever updated
  useEffect(() => {
    try {
      localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  const favoriteIds = useMemo(
    () => new Set(favorites.map((item) => item.id)),
    [favorites]
  );

  const kitIconIds = useMemo(
    () => new Set((starterKit?.icons || []).map((item) => item.id)),
    [starterKit?.icons]
  );

  // Close Filters popover on outside click or Escape
  useEffect(() => {
    if (!isFiltersOpen) return undefined;

    const handlePointerDown = (event) => {
      if (
        filtersPopoverRef.current &&
        !filtersPopoverRef.current.contains(event.target)
      ) {
        setIsFiltersOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') setIsFiltersOpen(false);
    };

    document.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isFiltersOpen]);

  // Close Inspect modal on Escape
  useEffect(() => {
    if (!inspectedIcon) return undefined;
    const handleEscape = (event) => {
      if (event.key === 'Escape') setInspectedIcon(null);
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [inspectedIcon]);

  // --------------------------------------------------------------------------
  // On-Demand Iconify Pack Loader (Cached in Memory)
  // --------------------------------------------------------------------------
  const loadIconPack = async (prefix, forceRefresh = false) => {
    if (!forceRefresh && iconPackCache.has(prefix)) {
      setPackIcons(iconPackCache.get(prefix));
      setIsPackLoading(false);
      setPackError('');
      return;
    }

    setIsPackLoading(true);
    setPackError('');

    try {
      const url = `https://cdn.jsdelivr.net/npm/@iconify-json/${prefix}/icons.json`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      const rawIcons = data?.icons || {};
      const defaultWidth = data?.width || 24;
      const defaultHeight = data?.height || 24;

      const parsed = Object.entries(rawIcons)
        .filter(([, value]) => value && typeof value.body === 'string')
        .map(([name, value]) => ({
          id: `${prefix}:${name}`,
          prefix,
          name,
          body: value.body,
          width: value.width || defaultWidth,
          height: value.height || defaultHeight,
        }))
        .sort((a, b) => a.name.localeCompare(b.name));

      iconPackCache.set(prefix, parsed);
      setPackIcons(parsed);
    } catch {
      setPackIcons([]);
      setPackError(
        `Could not load the "${prefix}" icon pack from jsDelivr right now.`
      );
    } finally {
      setIsPackLoading(false);
    }
  };

  useEffect(() => {
    if (viewMode === 'icons' && !favoritesOnly) {
      loadIconPack(activePack, false);
    }
  }, [activePack, viewMode, favoritesOnly]);

  // --------------------------------------------------------------------------
  // SVGL Brand Logos Loader (Fetched on Switch + Cached in sessionStorage)
  // --------------------------------------------------------------------------
  const loadSvglLogos = async (forceRefresh = false) => {
    if (!forceRefresh && svglListCache) {
      setSvglLogos(svglListCache);
      return;
    }

    if (!forceRefresh) {
      try {
        const cached = sessionStorage.getItem(SVGL_SESSION_KEY);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (Array.isArray(parsed) && parsed.length > 0) {
            svglListCache = parsed;
            setSvglLogos(parsed);
            return;
          }
        }
      } catch {
        // Ignore invalid cache
      }
    }

    setIsSvglLoading(true);
    setSvglError('');

    try {
      const response = await fetch(SVGL_API_URL);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      if (!Array.isArray(data)) {
        throw new Error('Unexpected SVGL response');
      }

      svglListCache = data;
      setSvglLogos(data);

      try {
        sessionStorage.setItem(SVGL_SESSION_KEY, JSON.stringify(data));
      } catch {
        // Ignore storage quota errors
      }
    } catch {
      setSvglError(
        'Could not reach https://api.svgl.app right now. Please check your connection or retry.'
      );
    } finally {
      setIsSvglLoading(false);
    }
  };

  useEffect(() => {
    if (viewMode === 'svgl') {
      loadSvglLogos(false);
    }
  }, [viewMode]);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(ICONIFY_PAGE_SIZE);
    setSvglVisibleCount(SVGL_PAGE_SIZE);
  }, [searchQuery, activePack, favoritesOnly, viewMode]);

  // Active icon dataset (either saved Favorites across packs or current pack)
  const sourceIcons = favoritesOnly ? favorites : packIcons;

  const filteredIcons = useMemo(() => {
    const clean = searchQuery.trim().toLowerCase();
    if (!clean) return sourceIcons;
    return sourceIcons.filter(
      (icon) =>
        icon.name.toLowerCase().includes(clean) ||
        icon.prefix.toLowerCase().includes(clean)
    );
  }, [sourceIcons, searchQuery]);

  const visibleIcons = useMemo(
    () => filteredIcons.slice(0, visibleCount),
    [filteredIcons, visibleCount]
  );

  const remainingIconsCount = Math.max(
    0,
    filteredIcons.length - visibleIcons.length
  );

  // Filtered SVGL brand logos
  const filteredLogos = useMemo(() => {
    const clean = searchQuery.trim().toLowerCase();
    if (!clean) return svglLogos;
    return svglLogos.filter((logo) => {
      const title = String(logo.title || '').toLowerCase();
      const cat = normalizeSvglCategory(logo.category).toLowerCase();
      return title.includes(clean) || cat.includes(clean);
    });
  }, [svglLogos, searchQuery]);

  const visibleLogos = useMemo(
    () => filteredLogos.slice(0, svglVisibleCount),
    [filteredLogos, svglVisibleCount]
  );

  const remainingLogosCount = Math.max(
    0,
    filteredLogos.length - visibleLogos.length
  );

  // --------------------------------------------------------------------------
  // Clipboard, Download & Favorite Handlers
  // --------------------------------------------------------------------------
  const copyText = async (text, toastText, flashKey = '') => {
    try {
      await navigator.clipboard.writeText(text);
      notify(toastText);
      if (flashKey) {
        setCopiedKey(flashKey);
        setTimeout(() => {
          setCopiedKey((current) => (current === flashKey ? '' : current));
        }, 1200);
      }
    } catch {
      notify('Clipboard unavailable — please copy manually.');
    }
  };

  const toggleFavorite = (event, icon) => {
    if (event) event.stopPropagation();
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === icon.id);
      if (exists) {
        notify(`Removed ${icon.name} from favorites.`);
        return prev.filter((item) => item.id !== icon.id);
      }
      notify(`Saved ${icon.name} to favorites.`);
      return [icon, ...prev];
    });
  };

  const handleIconCardClick = (icon) => {
    if (clickMode === 'svg') {
      copyText(
        buildCleanSvg(icon, iconSize, iconColor),
        `Copied <svg> for ${icon.name} (${iconSize}px).`,
        `${icon.id}-card`
      );
    } else if (clickMode === 'jsx') {
      copyText(
        buildReactJsx(icon, iconSize, iconColor),
        `Copied React JSX for ${icon.name}.`,
        `${icon.id}-card`
      );
    } else {
      setInspectedIcon(icon);
    }
  };

  const handleDownloadIconSvg = (icon) => {
    const svgContent = buildCleanSvg(icon, iconSize, iconColor);
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${icon.name}.svg`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);

    notify(`Downloaded ${icon.name}.svg`);
  };

  // Fetches raw SVG from SVGL route URL (cached per URL)
  const fetchSvglRawSvg = async (logoUrl) => {
    if (svglSvgTextCache.has(logoUrl)) {
      return svglSvgTextCache.get(logoUrl);
    }
    const response = await fetch(logoUrl);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const text = await response.text();
    svglSvgTextCache.set(logoUrl, text);
    return text;
  };

  const handleCopySvgl = async (logo) => {
    const logoUrl = resolveSvglRoute(logo.route);
    if (!logoUrl) {
      notify('No SVG route found for this brand.');
      return;
    }

    try {
      const rawSvg = await fetchSvglRawSvg(logoUrl);
      await copyText(rawSvg, `Copied ${logo.title} SVG.`, `svgl-${logo.id}`);
    } catch {
      notify(`Could not fetch ${logo.title} SVG directly — try opening SVGL.`);
    }
  };

  const handleDownloadSvgl = async (logo) => {
    const logoUrl = resolveSvglRoute(logo.route);
    if (!logoUrl) return;

    try {
      const rawSvg = await fetchSvglRawSvg(logoUrl);
      const blob = new Blob([rawSvg], { type: 'image/svg+xml;charset=utf-8' });
      const blobUrl = URL.createObjectURL(blob);
      const slug = String(logo.title || 'logo')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-');

      const anchor = document.createElement('a');
      anchor.href = blobUrl;
      anchor.download = `${slug}.svg`;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(blobUrl);

      notify(`Downloaded ${slug}.svg`);
    } catch {
      notify(`Could not download ${logo.title}.svg directly.`);
    }
  };

  const resetPreviewControls = () => {
    setIconColor(DEFAULT_ICON_COLOR);
    setIconSize(DEFAULT_ICON_SIZE);
    notify('Reset preview color and size.');
  };

  const activePackLabel =
    ICON_PACKS.find((p) => p.prefix === activePack)?.label || activePack;

  return (
    <div className="mt-5 space-y-5">
      {/* --------------------------------------------------------------------
          Top Controls Bar:
          Row 1: View Switch (UI Icons | Brand Logos SVGL) + ★ Favorites Pill
          Row 2: Search + EveryIcon Controls (Click Mode, S/M/L, Filters Popover)
          Row 3: Pack Selector Pills (in UI Icons mode)
         -------------------------------------------------------------------- */}
      <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-zinc-50/60 p-3 sm:p-4 dark:border-zinc-800 dark:bg-zinc-900/30">
        {/* Row 1: View Switch & Favorites Pill */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <div
              role="tablist"
              aria-label="Icon gallery mode"
              className="inline-flex rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'icons'}
                onClick={() => setViewMode('icons')}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === 'icons'
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <Shapes className="h-3.5 w-3.5" />
                <span>UI Icons</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'svgl'}
                onClick={() => {
                  setViewMode('svgl');
                  setFavoritesOnly(false);
                }}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  viewMode === 'svgl'
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Brand Logos (SVGL)</span>
              </button>
            </div>

            {viewMode === 'icons' && (
              <button
                type="button"
                onClick={() => setFavoritesOnly((prev) => !prev)}
                aria-pressed={favoritesOnly}
                className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                  favoritesOnly
                    ? 'border-amber-500 bg-amber-50 text-amber-800 dark:border-amber-500/70 dark:bg-amber-950/50 dark:text-amber-300'
                    : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                }`}
              >
                <Star
                  className={`h-3.5 w-3.5 ${
                    favoritesOnly
                      ? 'fill-amber-500 text-amber-500'
                      : 'text-amber-500'
                  }`}
                />
                <span>Favorites ({favorites.length})</span>
              </button>
            )}
          </div>

          <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
            {viewMode === 'svgl'
              ? isSvglLoading
                ? 'Loading SVGL logos...'
                : `${filteredLogos.length.toLocaleString()} brand logos`
              : isPackLoading && !favoritesOnly
                ? `Loading ${activePackLabel}...`
                : `${filteredIcons.length.toLocaleString()} icons`}
          </span>
        </div>

        {/* Row 2: Search + EveryIcon Controls */}
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder={
                viewMode === 'svgl'
                  ? 'Search brand logos (e.g. React, Stripe, Vercel)...'
                  : `Search ${favoritesOnly ? 'favorites' : activePackLabel} (e.g. arrow, mail, sparkles)...`
              }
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

          {/* UI Icons Toolbar: Click Mode (Inspect | SVG | JSX), Density (S | M | L), Filters Popover */}
          {viewMode === 'icons' && (
            <div className="flex flex-wrap items-center gap-2">
              {/* Instant Click Mode */}
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Click
                </span>
                <div
                  role="group"
                  aria-label="Instant click mode"
                  className="inline-flex rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  {CLICK_MODES.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setClickMode(mode.id)}
                      className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
                        clickMode === mode.id
                          ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                          : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                      }`}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Card Size Toggle (S | M | L) */}
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                  Grid
                </span>
                <div
                  role="group"
                  aria-label="Card size density"
                  className="inline-flex rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-950"
                >
                  {Object.keys(CARD_DENSITIES).map((sizeKey) => (
                    <button
                      key={sizeKey}
                      type="button"
                      onClick={() => setCardDensity(sizeKey)}
                      className={`rounded-md px-2 py-1 font-mono text-[11px] font-medium transition-colors ${
                        cardDensity === sizeKey
                          ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                          : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                      }`}
                    >
                      {sizeKey}
                    </button>
                  ))}
                </div>
              </div>

              {/* Filters & Preview Popover */}
              <div className="relative" ref={filtersPopoverRef}>
                <button
                  type="button"
                  onClick={() => setIsFiltersOpen((prev) => !prev)}
                  aria-expanded={isFiltersOpen}
                  className="inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-zinc-500 dark:text-zinc-400" />
                  <span>Filters</span>
                  {iconColor === 'currentColor' ? (
                    <span
                      className="h-3.5 w-3.5 shrink-0 rounded-full border border-zinc-300 dark:border-zinc-600"
                      style={{
                        background:
                          'linear-gradient(135deg, #18181b 50%, #ffffff 50%)',
                      }}
                      title="currentColor"
                    />
                  ) : (
                    <span
                      className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15 dark:border-white/20"
                      style={{ backgroundColor: iconColor }}
                      title={iconColor}
                    />
                  )}
                  <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    {iconSize}px
                  </span>
                </button>

                {isFiltersOpen && (
                  <>
                    {/* Mobile-only backdrop for clean sheet dismissal */}
                    <div
                      className="fixed inset-0 z-40 bg-zinc-950/40 backdrop-blur-[1px] sm:hidden"
                      onClick={() => setIsFiltersOpen(false)}
                      aria-hidden="true"
                    />

                    {/* Centered bottom sheet on mobile (< 640px), anchored popover on sm+ */}
                    <div className="fixed inset-x-4 bottom-4 z-50 rounded-2xl border border-zinc-200 bg-white p-4 shadow-2xl sm:absolute sm:inset-auto sm:right-0 sm:top-11 sm:z-40 sm:w-72 sm:rounded-xl sm:shadow-xl dark:border-zinc-800 dark:bg-zinc-950">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                          Preview &amp; Export Settings
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={resetPreviewControls}
                            className="inline-flex h-6 shrink-0 items-center gap-1 whitespace-nowrap rounded px-1.5 text-[11px] font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                          >
                            <RotateCcw className="h-3 w-3 shrink-0" />
                            <span>Reset</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setIsFiltersOpen(false)}
                            aria-label="Close settings"
                            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-zinc-200 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 sm:hidden dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Color Swatches + Custom Color Picker */}
                      <div className="mt-3.5">
                        <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                          <span>Icon Color</span>
                          <span className="font-mono">{iconColor}</span>
                        </div>

                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          {COLOR_SWATCHES.map((swatch) => {
                            const isSelected =
                              iconColor.toLowerCase() ===
                              swatch.value.toLowerCase();
                            const isCurrent = swatch.value === 'currentColor';

                            return (
                              <button
                                key={swatch.value}
                                type="button"
                                onClick={() => setIconColor(swatch.value)}
                                title={swatch.label}
                                aria-label={swatch.label}
                                className={`h-7 w-7 rounded-full border transition-transform hover:scale-110 sm:h-6 sm:w-6 ${
                                  isSelected
                                    ? 'ring-2 ring-zinc-900 ring-offset-2 dark:ring-zinc-100 dark:ring-offset-zinc-950'
                                    : 'border-zinc-300 dark:border-zinc-700'
                                }`}
                                style={
                                  isCurrent
                                    ? {
                                        background:
                                          'linear-gradient(135deg, #18181b 50%, #ffffff 50%)',
                                      }
                                    : { backgroundColor: swatch.value }
                                }
                              />
                            );
                          })}

                          {/* Custom Hex Color Picker */}
                          <label
                            className="relative flex h-7 w-7 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-dashed border-zinc-400 text-[10px] font-bold text-zinc-600 transition-transform hover:scale-110 sm:h-6 sm:w-6 dark:border-zinc-600 dark:text-zinc-300"
                            title="Pick custom hex color"
                          >
                            <span>+</span>
                            <input
                              type="color"
                              value={
                                iconColor === 'currentColor'
                                  ? '#6366F1'
                                  : iconColor
                              }
                              onChange={(event) =>
                                setIconColor(event.target.value.toUpperCase())
                              }
                              className="absolute inset-0 cursor-pointer opacity-0"
                              aria-label="Custom icon color picker"
                            />
                          </label>
                        </div>
                      </div>

                      {/* Icon Size Slider (16px to 64px) */}
                      <div className="mt-4 border-t border-zinc-100 pt-3.5 dark:border-zinc-900">
                        <div className="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                          <span>Icon Size</span>
                          <span className="font-mono font-medium text-zinc-900 dark:text-zinc-100">
                            {iconSize}px
                          </span>
                        </div>
                        <input
                          type="range"
                          min={16}
                          max={64}
                          step={2}
                          value={iconSize}
                          onChange={(event) =>
                            setIconSize(Number(event.target.value))
                          }
                          className="mt-2 w-full accent-zinc-900 dark:accent-zinc-100"
                        />
                        <div className="mt-1 flex justify-between font-mono text-[10px] text-zinc-400">
                          <span>16px</span>
                          <span>26px</span>
                          <span>64px</span>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Row 3: 6 Iconify Pack Selector Pills (hidden when viewing Favorites or SVGL) */}
        {viewMode === 'icons' && !favoritesOnly && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/70 pt-2.5 dark:border-zinc-800/80">
            <div className="flex flex-wrap items-center gap-1.5">
              {ICON_PACKS.map((pack) => {
                const isActive = activePack === pack.prefix;
                return (
                  <button
                    key={pack.prefix}
                    type="button"
                    onClick={() => setActivePack(pack.prefix)}
                    className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                      isActive
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                        : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                    }`}
                  >
                    {pack.label}
                  </button>
                );
              })}
            </div>

            <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
              {clickMode === 'inspect'
                ? 'Click icon to inspect & export'
                : clickMode === 'svg'
                  ? 'Click icon to copy <svg>'
                  : 'Click icon to copy React JSX'}
            </span>
          </div>
        )}

        {/* Friendly Error Banners */}
        {viewMode === 'icons' && !favoritesOnly && packError && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-300">
            <span>{packError}</span>
            <button
              type="button"
              onClick={() => loadIconPack(activePack, true)}
              className="inline-flex items-center gap-1 font-medium underline underline-offset-2"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Retry</span>
            </button>
          </div>
        )}

        {viewMode === 'svgl' && svglError && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-300">
            <span>{svglError}</span>
            <button
              type="button"
              onClick={() => loadSvglLogos(true)}
              className="inline-flex items-center gap-1 font-medium underline underline-offset-2"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Retry</span>
            </button>
          </div>
        )}
      </div>

      {/* --------------------------------------------------------------------
          MODE A: UI Icons Grid (Multi-Pack Iconify + Favorites)
         -------------------------------------------------------------------- */}
      {viewMode === 'icons' ? (
        isPackLoading && !favoritesOnly && packIcons.length === 0 ? (
          <div className={`grid gap-2.5 ${CARD_DENSITIES[cardDensity]}`}>
            {Array.from({ length: 24 }).map((_, idx) => (
              <div
                key={idx}
                className="h-24 animate-pulse rounded-xl border border-zinc-200 bg-zinc-100/70 dark:border-zinc-800 dark:bg-zinc-900/50"
              />
            ))}
          </div>
        ) : filteredIcons.length === 0 ? (
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-10 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/30 dark:text-zinc-400">
            {favoritesOnly
              ? 'No favorite icons yet. Hover any icon card and click ★ to save it here.'
              : `No icons match "${searchQuery}" in ${activePackLabel}.`}
          </div>
        ) : (
          <>
            <div className={`grid gap-2.5 ${CARD_DENSITIES[cardDensity]}`}>
              {visibleIcons.map((icon, idx) => {
                const isFav = favoriteIds.has(icon.id);
                const isInKit = kitIconIds.has(icon.id);
                const isCardCopied = copiedKey === `${icon.id}-card`;
                const isHoverCopied = copiedKey === `${icon.id}-hover`;
                const previewMarkup = applyColorToBody(icon.body, iconColor);
                const strokeBased = isStrokeIconBody(icon.body);

                const iconTile = (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => handleIconCardClick(icon)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' || event.key === ' ') {
                        event.preventDefault();
                        handleIconCardClick(icon);
                      }
                    }}
                    className={`group relative flex cursor-pointer flex-col items-center justify-between rounded-xl border border-zinc-200 bg-white text-center transition-colors hover:border-zinc-400 hover:bg-zinc-50/70 focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-600 dark:hover:bg-zinc-900/60 ${
                      cardDensity === 'S'
                        ? 'p-2'
                        : cardDensity === 'L'
                          ? 'p-4'
                          : 'p-3'
                    }`}
                    title={icon.name}
                  >
                    {/* Hover Top-Left Pin to Starter Kit */}
                    {onToggleKitIcon && (
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          onToggleKitIcon({
                            id: icon.id,
                            prefix: icon.prefix,
                            name: icon.name,
                            svg: buildCleanSvg(icon, iconSize, iconColor),
                          });
                        }}
                        className={`absolute left-1.5 top-1.5 inline-flex h-6 items-center gap-0.5 rounded-md border px-1.5 text-[10px] font-medium transition-opacity focus:opacity-100 ${
                          isInKit
                            ? 'border-emerald-500/60 bg-emerald-50 text-emerald-700 opacity-100 dark:border-emerald-500/50 dark:bg-emerald-950/70 dark:text-emerald-300'
                            : 'border-zinc-200 bg-white/95 text-zinc-500 opacity-0 hover:border-zinc-300 hover:text-zinc-900 group-hover:opacity-100 dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-400 dark:hover:text-zinc-100'
                        }`}
                        title={isInKit ? 'Remove from Starter Kit' : 'Pin to Starter Kit'}
                        aria-label={isInKit ? `Remove ${icon.name} from Starter Kit` : `Pin ${icon.name} to Starter Kit`}
                      >
                        {isInKit ? (
                          <Check className="h-2.5 w-2.5" />
                        ) : (
                          <Plus className="h-2.5 w-2.5" />
                        )}
                      </button>
                    )}

                    {/* Hover Top-Right Quick Actions: Copy & Star */}
                    <div className="absolute right-1.5 top-1.5 flex items-center gap-1">
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          copyText(
                            buildCleanSvg(icon, iconSize, iconColor),
                            `Copied <svg> for ${icon.name}.`,
                            `${icon.id}-hover`
                          );
                        }}
                        className="flex h-6 w-6 items-center justify-center rounded-md border border-zinc-200 bg-white/95 text-zinc-500 opacity-0 transition-opacity hover:border-zinc-300 hover:text-zinc-900 focus:opacity-100 group-hover:opacity-100 dark:border-zinc-700 dark:bg-zinc-900/95 dark:text-zinc-400 dark:hover:text-zinc-100"
                        title="Copy SVG"
                        aria-label={`Copy SVG for ${icon.name}`}
                      >
                        {isHoverCopied ? (
                          <Check className="h-3 w-3 text-emerald-500" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={(event) => toggleFavorite(event, icon)}
                        className={`flex h-6 w-6 items-center justify-center rounded-md border border-zinc-200 bg-white/95 transition-opacity hover:border-zinc-300 focus:opacity-100 dark:border-zinc-700 dark:bg-zinc-900/95 ${
                          isFav
                            ? 'text-amber-500 opacity-100'
                            : 'text-zinc-400 opacity-0 hover:text-amber-500 group-hover:opacity-100'
                        }`}
                        title={
                          isFav ? 'Remove from favorites' : 'Save to favorites'
                        }
                        aria-label={
                          isFav
                            ? `Remove ${icon.name} from favorites`
                            : `Favorite ${icon.name}`
                        }
                      >
                        <Star
                          className={`h-3 w-3 ${isFav ? 'fill-amber-500' : ''}`}
                        />
                      </button>
                    </div>

                    {/* Live Icon Preview */}
                    <div
                      className="flex items-center justify-center py-2 text-zinc-800 dark:text-zinc-100"
                      style={{
                        minHeight: Math.max(48, iconSize + 16),
                        color:
                          iconColor === 'currentColor' ? undefined : iconColor,
                      }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width={iconSize}
                        height={iconSize}
                        viewBox={`0 0 ${icon.width} ${icon.height}`}
                        fill={strokeBased ? 'none' : 'currentColor'}
                        stroke={strokeBased ? 'currentColor' : undefined}
                        strokeLinecap={strokeBased ? 'round' : undefined}
                        strokeLinejoin={strokeBased ? 'round' : undefined}
                        dangerouslySetInnerHTML={{ __html: previewMarkup }}
                      />
                    </div>

                    {/* Icon Name + Pack label when viewing Favorites */}
                    <div className="mt-1 w-full">
                      <div className="truncate font-mono text-[10px] text-zinc-500 group-hover:text-zinc-900 dark:text-zinc-400 dark:group-hover:text-zinc-100">
                        {isCardCopied ? 'Copied!' : icon.name}
                      </div>
                      {favoritesOnly && (
                        <div className="truncate font-mono text-[9px] text-zinc-400 dark:text-zinc-500">
                          {icon.prefix}
                        </div>
                      )}
                    </div>
                  </div>
                );

                return (
                  <Fragment key={icon.id}>
                    {idx === 7 && (
                      <NativeSponsorCard
                        variant="icon"
                        cardDensity={cardDensity}
                        onOpenSponsor={onOpenSponsor}
                      />
                    )}
                    {iconTile}
                  </Fragment>
                );
              })}
            </div>

            {remainingIconsCount > 0 && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((prev) => prev + ICONIFY_PAGE_SIZE)
                  }
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                >
                  <span>
                    Load more ({remainingIconsCount.toLocaleString()} remaining)
                  </span>
                </button>
              </div>
            )}
          </>
        )
      ) : /* ------------------------------------------------------------------
             MODE B: Brand Logos (SVGL)
            ------------------------------------------------------------------ */
      isSvglLoading && svglLogos.length === 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {Array.from({ length: 18 }).map((_, idx) => (
            <div
              key={idx}
              className="h-32 animate-pulse rounded-xl border border-zinc-200 bg-zinc-100/70 dark:border-zinc-800 dark:bg-zinc-900/50"
            />
          ))}
        </div>
      ) : filteredLogos.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-10 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/30 dark:text-zinc-400">
          No brand logos match &ldquo;{searchQuery}&rdquo;.
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {visibleLogos.map((logo) => {
              const logoUrl = resolveSvglRoute(logo.route);
              const categoryText = normalizeSvglCategory(logo.category);
              const isCopied = copiedKey === `svgl-${logo.id}`;

              return (
                <article
                  key={`${logo.id}-${logo.title}`}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-white p-3 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-14 w-full items-center justify-center rounded-lg bg-zinc-50/70 p-2 dark:bg-zinc-900/50">
                      {logoUrl ? (
                        <img
                          src={logoUrl}
                          alt={logo.title}
                          loading="lazy"
                          className="max-h-9 max-w-[72px] object-contain"
                        />
                      ) : (
                        <span className="text-[10px] text-zinc-400">No SVG</span>
                      )}
                    </div>

                    <h3 className="mt-2.5 w-full truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      {logo.title}
                    </h3>
                    <span className="mt-0.5 w-full truncate text-[10px] text-zinc-500 dark:text-zinc-400">
                      {categoryText}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-1.5 border-t border-zinc-100 pt-2 dark:border-zinc-900">
                    <button
                      type="button"
                      onClick={() => handleCopySvgl(logo)}
                      className="inline-flex h-7 flex-1 items-center justify-center gap-1 rounded-md border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                    >
                      {isCopied ? (
                        <Check className="h-3 w-3 text-emerald-500" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      <span>{isCopied ? 'Copied' : 'Copy SVG'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDownloadSvgl(logo)}
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                      aria-label={`Download ${logo.title}.svg`}
                      title={`Download ${logo.title}.svg`}
                    >
                      <Download className="h-3 w-3" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {remainingLogosCount > 0 && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() =>
                  setSvglVisibleCount((prev) => prev + SVGL_PAGE_SIZE)
                }
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
              >
                <span>
                  Load more ({remainingLogosCount.toLocaleString()} remaining)
                </span>
              </button>
            </div>
          )}
        </>
      )}

      {/* --------------------------------------------------------------------
          Inspect Icon Modal (opened when Click Mode === 'inspect')
         -------------------------------------------------------------------- */}
      {inspectedIcon && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-sm"
          onClick={() => setInspectedIcon(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="inspect-icon-title"
        >
          <div
            className="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-5 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3
                  id="inspect-icon-title"
                  className="font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100"
                >
                  {inspectedIcon.name}
                </h3>
                <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                  Pack: <span className="font-mono">{inspectedIcon.prefix}</span>{' '}
                  &middot; Export size:{' '}
                  <span className="font-mono">{iconSize}px</span> &middot; Color:{' '}
                  <span className="font-mono">{iconColor}</span>
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                {onToggleKitIcon && (
                  <button
                    type="button"
                    onClick={() =>
                      onToggleKitIcon({
                        id: inspectedIcon.id,
                        prefix: inspectedIcon.prefix,
                        name: inspectedIcon.name,
                        svg: buildCleanSvg(inspectedIcon, iconSize, iconColor),
                      })
                    }
                    className={`inline-flex h-7 items-center gap-1 rounded-md border px-2 text-[11px] font-medium transition-colors ${
                      kitIconIds.has(inspectedIcon.id)
                        ? 'border-emerald-500/60 bg-emerald-50 text-emerald-700 dark:border-emerald-500/50 dark:bg-emerald-950/50 dark:text-emerald-300'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900'
                    }`}
                  >
                    {kitIconIds.has(inspectedIcon.id) ? (
                      <Check className="h-3 w-3" />
                    ) : (
                      <Plus className="h-3 w-3" />
                    )}
                    <span>{kitIconIds.has(inspectedIcon.id) ? 'In Kit' : '+ Kit'}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={(event) => toggleFavorite(event, inspectedIcon)}
                  className={`rounded-md border border-zinc-200 p-1.5 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:hover:bg-zinc-900 ${
                    favoriteIds.has(inspectedIcon.id)
                      ? 'text-amber-500'
                      : 'text-zinc-400 hover:text-amber-500'
                  }`}
                  aria-label="Toggle favorite"
                >
                  <Star
                    className={`h-4 w-4 ${
                      favoriteIds.has(inspectedIcon.id) ? 'fill-amber-500' : ''
                    }`}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setInspectedIcon(null)}
                  className="rounded-md border border-zinc-200 p-1.5 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                  aria-label="Close inspect modal"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Large Preview Stage */}
            <div
              className="mt-4 flex h-36 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50/80 text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-100"
              style={{
                color: iconColor === 'currentColor' ? undefined : iconColor,
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={Math.max(56, iconSize * 2)}
                height={Math.max(56, iconSize * 2)}
                viewBox={`0 0 ${inspectedIcon.width} ${inspectedIcon.height}`}
                fill={isStrokeIconBody(inspectedIcon.body) ? 'none' : 'currentColor'}
                stroke={
                  isStrokeIconBody(inspectedIcon.body)
                    ? 'currentColor'
                    : undefined
                }
                strokeLinecap={
                  isStrokeIconBody(inspectedIcon.body) ? 'round' : undefined
                }
                strokeLinejoin={
                  isStrokeIconBody(inspectedIcon.body) ? 'round' : undefined
                }
                dangerouslySetInnerHTML={{
                  __html: applyColorToBody(inspectedIcon.body, iconColor),
                }}
              />
            </div>

            {/* Action Buttons: Copy SVG, Copy React JSX, Download .svg */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() =>
                  copyText(
                    buildCleanSvg(inspectedIcon, iconSize, iconColor),
                    `Copied <svg> for ${inspectedIcon.name}.`,
                    'modal-svg'
                  )
                }
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                {copiedKey === 'modal-svg' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-600" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>Copy SVG</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  copyText(
                    buildReactJsx(inspectedIcon, iconSize, iconColor),
                    `Copied React JSX for ${inspectedIcon.name}.`,
                    'modal-jsx'
                  )
                }
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                {copiedKey === 'modal-jsx' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Code2 className="h-3.5 w-3.5" />
                )}
                <span>Copy JSX</span>
              </button>

              <button
                type="button"
                onClick={() => handleDownloadIconSvg(inspectedIcon)}
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                <Download className="h-3.5 w-3.5" />
                <span>.svg</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
