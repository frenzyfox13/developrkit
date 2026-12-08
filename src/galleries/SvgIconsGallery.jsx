// ============================================================================
// SVG Icons Gallery — DeveloprKit (Chunk 4)
// Features:
//   - Fetches 1,500+ ISC-licensed Lucide icons from @iconify-json/lucide
//     and caches them in module memory so switching tabs is instant
//   - Instant search + quick keyword category pills (Arrows, Files, UI, etc.)
//   - Preview Size (20px / 24px / 32px) & Stroke Width (1.5 / 2 / 2.5)
//     controls applied live to both previews and copied/downloaded code
//   - Click any icon card to copy clean <svg>...</svg> markup
//   - Card micro-buttons to copy React JSX or download <name>.svg
//   - 96-icon pagination with "Load More" button
// Customize category keywords in ICON_CATEGORIES below.
// ============================================================================

import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Download,
  Code2,
  Check,
  RefreshCw,
} from 'lucide-react';

const LUCIDE_ICONIFY_URL =
  'https://cdn.jsdelivr.net/npm/@iconify-json/lucide/icons.json';
const PAGE_SIZE = 96;
const SIZE_OPTIONS = [20, 24, 32];
const STROKE_OPTIONS = [1.5, 2, 2.5];

// ============================================================================
// Quick Category Keyword Groups
// Add or adjust keywords here to refine the category filter pills.
// ============================================================================
const ICON_CATEGORIES = [
  { id: 'all', label: 'All', keywords: [] },
  {
    id: 'arrows',
    label: 'Arrows',
    keywords: [
      'arrow',
      'chevron',
      'corner',
      'move',
      'undo',
      'redo',
      'refresh',
      'rotate',
      'repeat',
      'shuffle',
      'trending',
      'external',
    ],
  },
  {
    id: 'files',
    label: 'Files',
    keywords: [
      'file',
      'folder',
      'document',
      'clipboard',
      'book',
      'notebook',
      'archive',
      'paper',
      'sheet',
      'save',
      'download',
      'upload',
    ],
  },
  {
    id: 'ui',
    label: 'UI',
    keywords: [
      'menu',
      'layout',
      'panel',
      'sidebar',
      'grid',
      'list',
      'check',
      'x-',
      'plus',
      'minus',
      'search',
      'filter',
      'sliders',
      'settings',
      'bell',
      'eye',
      'lock',
      'sparkles',
      'star',
      'heart',
      'bookmark',
      'tag',
    ],
  },
  {
    id: 'media',
    label: 'Media',
    keywords: [
      'play',
      'pause',
      'stop',
      'video',
      'camera',
      'image',
      'photo',
      'music',
      'audio',
      'mic',
      'volume',
      'headphones',
      'film',
      'radio',
      'tv',
    ],
  },
  {
    id: 'code',
    label: 'Code',
    keywords: [
      'code',
      'terminal',
      'git',
      'braces',
      'bracket',
      'bug',
      'cpu',
      'database',
      'server',
      'cloud',
      'webhook',
      'api',
      'bot',
      'command',
      'hash',
    ],
  },
  {
    id: 'users',
    label: 'Users',
    keywords: [
      'user',
      'users',
      'person',
      'contact',
      'mail',
      'message',
      'chat',
      'phone',
      'share',
      'smile',
      'at-sign',
      'inbox',
      'send',
    ],
  },
  {
    id: 'commerce',
    label: 'Commerce',
    keywords: [
      'cart',
      'bag',
      'credit',
      'card',
      'wallet',
      'dollar',
      'euro',
      'coin',
      'bank',
      'receipt',
      'store',
      'shop',
      'package',
      'truck',
      'percent',
      'chart',
      'bar-chart',
      'pie-chart',
    ],
  },
];

// ============================================================================
// Module Memory Cache (survives tab switches within the session)
// ============================================================================
let cachedIconsMemory = null;

// ============================================================================
// SVG & React JSX Formatting Helpers
// ============================================================================

function sanitizeSvgBody(rawBody) {
  return String(rawBody || '')
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/\son\w+="[^"]*"/gi, '');
}

// Updates any baked-in stroke-width attributes in Iconify's body string
function applyStrokeWidth(rawBody, strokeWidth) {
  return sanitizeSvgBody(rawBody).replace(
    /stroke-width="[^"]*"/g,
    `stroke-width="${strokeWidth}"`
  );
}

// Removes outer redundant <g fill="none" stroke="currentColor" ...> attributes
// or keeps inner markup clean for formatted standalone <svg>
function buildCleanSvg(icon, size, strokeWidth) {
  const inner = applyStrokeWidth(icon.body, strokeWidth);
  const w = icon.width || 24;
  const h = icon.height || 24;

  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${w} ${h}" fill="none" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">`,
    `  ${inner}`,
    '</svg>',
  ].join('\n');
}

function toPascalCase(kebabName) {
  return kebabName
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

// Converts SVG kebab-case attributes inside body into valid React JSX props
function bodyToJsx(rawBody, strokeWidth) {
  const withStroke = applyStrokeWidth(rawBody, strokeWidth);
  return withStroke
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

function buildReactJsx(icon, size, strokeWidth) {
  const componentName = `${toPascalCase(icon.name)}Icon`;
  const jsxInner = bodyToJsx(icon.body, strokeWidth);
  const w = icon.width || 24;
  const h = icon.height || 24;

  return [
    `export function ${componentName}({ className = 'shrink-0', ...props }) {`,
    '  return (',
    '    <svg',
    '      xmlns="http://www.w3.org/2000/svg"',
    `      width={${size}}`,
    `      height={${size}}`,
    `      viewBox="0 0 ${w} ${h}"`,
    '      fill="none"',
    '      stroke="currentColor"',
    `      strokeWidth={${strokeWidth}}`,
    '      strokeLinecap="round"',
    '      strokeLinejoin="round"',
    '      className={className}',
    '      {...props}',
    '    >',
    `      ${jsxInner}`,
    '    </svg>',
    '  );',
    '}',
  ].join('\n');
}

// ============================================================================
// Main Gallery Component
// ============================================================================
export default function SvgIconsGallery({ onShowToast }) {
  const [icons, setIcons] = useState(() => cachedIconsMemory || []);
  const [isLoading, setIsLoading] = useState(() => !cachedIconsMemory);
  const [loadError, setLoadError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [previewSize, setPreviewSize] = useState(24);
  const [strokeWidth, setStrokeWidth] = useState(2);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [copiedKey, setCopiedKey] = useState('');

  // Fetch @iconify-json/lucide once and retain in module memory
  const loadIcons = async (forceRefresh = false) => {
    if (!forceRefresh && cachedIconsMemory) {
      setIcons(cachedIconsMemory);
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setLoadError('');

    try {
      const response = await fetch(LUCIDE_ICONIFY_URL);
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
          name,
          body: value.body,
          width: value.width || defaultWidth,
          height: value.height || defaultHeight,
        }))
        .sort((a, b) => a.name.localeCompare(b.name));

      cachedIconsMemory = parsed;
      setIcons(parsed);
    } catch {
      setLoadError(
        'Could not load the Lucide icons dataset from jsDelivr right now.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!cachedIconsMemory) {
      loadIcons(false);
    }
  }, []);

  // Filter by category keyword group and search query
  const filteredIcons = useMemo(() => {
    const cleanQuery = searchQuery.trim().toLowerCase();
    const categoryDef = ICON_CATEGORIES.find((c) => c.id === activeCategory);
    const categoryKeywords = categoryDef?.keywords || [];

    return icons.filter((icon) => {
      if (categoryKeywords.length > 0) {
        const matchesCat = categoryKeywords.some((kw) =>
          icon.name.includes(kw)
        );
        if (!matchesCat) return false;
      }

      if (!cleanQuery) return true;
      return icon.name.includes(cleanQuery);
    });
  }, [icons, searchQuery, activeCategory]);

  // Reset pagination whenever filters change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [searchQuery, activeCategory]);

  const visibleIcons = useMemo(
    () => filteredIcons.slice(0, visibleCount),
    [filteredIcons, visibleCount]
  );

  const remainingCount = Math.max(0, filteredIcons.length - visibleIcons.length);

  const copyToClipboard = async (text, toastMessage, flashKey) => {
    try {
      await navigator.clipboard.writeText(text);
      onShowToast(toastMessage);
      setCopiedKey(flashKey);
      setTimeout(() => {
        setCopiedKey((current) => (current === flashKey ? '' : current));
      }, 1100);
    } catch {
      onShowToast('Clipboard unavailable — please copy manually.');
    }
  };

  const handleDownloadSvg = (event, icon) => {
    event.stopPropagation();
    const svgContent = buildCleanSvg(icon, previewSize, strokeWidth);
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${icon.name}.svg`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);

    onShowToast(`Downloaded ${icon.name}.svg`);
  };

  return (
    <div className="mt-5 space-y-5">
      {/* --------------------------------------------------------------------
          Top Toolbar: Search, Size & Stroke Controls, Category Filter Pills
         -------------------------------------------------------------------- */}
      <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-zinc-50/60 p-3 sm:p-4 dark:border-zinc-800 dark:bg-zinc-900/30">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Instant Search Input */}
          <div className="relative w-full lg:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder='Search 1,500+ icons (e.g. "arrow", "mail", "chart")...'
              className="h-9 w-full rounded-lg border border-zinc-200 bg-white pl-8 pr-3 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600"
            />
          </div>

          {/* Preview Size & Stroke Width Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              {isLoading
                ? 'Loading Lucide icons...'
                : `${filteredIcons.length.toLocaleString()} icons`}
            </span>

            {/* Size Selector (20 / 24 / 32px) */}
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                Size
              </span>
              <div className="inline-flex rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-950">
                {SIZE_OPTIONS.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setPreviewSize(size)}
                    className={`rounded-md px-2 py-1 font-mono text-[11px] font-medium transition-colors ${
                      previewSize === size
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    {size}px
                  </button>
                ))}
              </div>
            </div>

            {/* Stroke Width Selector (1.5 / 2 / 2.5) */}
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                Stroke
              </span>
              <div className="inline-flex rounded-lg border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-950">
                {STROKE_OPTIONS.map((stroke) => (
                  <button
                    key={stroke}
                    type="button"
                    onClick={() => setStrokeWidth(stroke)}
                    className={`rounded-md px-2 py-1 font-mono text-[11px] font-medium transition-colors ${
                      strokeWidth === stroke
                        ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                        : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    {stroke}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {ICON_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                    isActive
                      ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                      : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <span className="text-[11px] text-zinc-400 dark:text-zinc-500">
            Click any icon to copy &lt;svg&gt;
          </span>
        </div>

        {loadError && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-300">
            <span>{loadError}</span>
            <button
              type="button"
              onClick={() => loadIcons(true)}
              className="inline-flex items-center gap-1 font-medium underline underline-offset-2"
            >
              <RefreshCw className="h-3 w-3" />
              <span>Retry</span>
            </button>
          </div>
        )}
      </div>

      {/* --------------------------------------------------------------------
          Loading / Empty / Icon Grid States
         -------------------------------------------------------------------- */}
      {isLoading && icons.length === 0 ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
          {Array.from({ length: 24 }).map((_, idx) => (
            <div
              key={idx}
              className="h-24 animate-pulse rounded-xl border border-zinc-200 bg-zinc-100/70 dark:border-zinc-800 dark:bg-zinc-900/50"
            />
          ))}
        </div>
      ) : filteredIcons.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-10 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/30 dark:text-zinc-400">
          No icons match &ldquo;{searchQuery}&rdquo; in this category. Try clearing the search or switching to All.
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
          {visibleIcons.map((icon) => {
            const svgCopied = copiedKey === `${icon.name}-svg`;
            const jsxCopied = copiedKey === `${icon.name}-jsx`;
            const previewMarkup = applyStrokeWidth(icon.body, strokeWidth);

            return (
              <div
                key={icon.name}
                role="button"
                tabIndex={0}
                onClick={() =>
                  copyToClipboard(
                    buildCleanSvg(icon, previewSize, strokeWidth),
                    `Copied <svg> for ${icon.name}.`,
                    `${icon.name}-svg`
                  )
                }
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    copyToClipboard(
                      buildCleanSvg(icon, previewSize, strokeWidth),
                      `Copied <svg> for ${icon.name}.`,
                      `${icon.name}-svg`
                    );
                  }
                }}
                className="group relative flex cursor-pointer flex-col items-center justify-between rounded-xl border border-zinc-200 bg-white p-2.5 text-center transition-colors hover:border-zinc-400 hover:bg-zinc-50/70 focus:outline-none focus:ring-2 focus:ring-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-600 dark:hover:bg-zinc-900/60"
                title={`Click to copy <svg> for ${icon.name}`}
              >
                {/* Live Icon Preview */}
                <div className="flex h-12 items-center justify-center text-zinc-800 dark:text-zinc-100">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width={previewSize}
                    height={previewSize}
                    viewBox={`0 0 ${icon.width} ${icon.height}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    dangerouslySetInnerHTML={{ __html: previewMarkup }}
                  />
                </div>

                {/* Icon Name */}
                <span className="mt-1 w-full truncate font-mono text-[10px] text-zinc-500 group-hover:text-zinc-900 dark:text-zinc-400 dark:group-hover:text-zinc-100">
                  {svgCopied ? 'Copied SVG!' : icon.name}
                </span>

                {/* Micro Footer Actions: Copy React JSX + Download SVG */}
                <div className="mt-2 flex w-full items-center justify-center gap-1 border-t border-zinc-100 pt-1.5 dark:border-zinc-900">
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      copyToClipboard(
                        buildReactJsx(icon, previewSize, strokeWidth),
                        `Copied React JSX component for ${icon.name}.`,
                        `${icon.name}-jsx`
                      );
                    }}
                    className="inline-flex h-6 flex-1 items-center justify-center gap-1 rounded border border-zinc-200 bg-white px-1.5 font-mono text-[10px] font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                    title={`Copy React JSX for ${icon.name}`}
                  >
                    {jsxCopied ? (
                      <Check className="h-2.5 w-2.5 text-emerald-500" />
                    ) : (
                      <Code2 className="h-2.5 w-2.5" />
                    )}
                    <span>{jsxCopied ? 'Copied' : 'JSX'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={(event) => handleDownloadSvg(event, icon)}
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                    aria-label={`Download ${icon.name}.svg`}
                    title={`Download ${icon.name}.svg`}
                  >
                    <Download className="h-2.5 w-2.5" />
                  </button>
                </div>
              </div>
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

