// ============================================================================
// Illustrations Panel — DeveloprKit (unDraw + Soft 3D + Clay 3D + Fluent 3D)
// Embedded inside SvgIconsGallery.jsx as the 2nd mode ("Illustrations").
// Four 100% free, MIT-licensed open-source packs via jsDelivr:
//   Tab A — unDraw Full Scenes (balazser/undraw-svg-collection@main, default)
//           with Brand Color Picker + 6 Quick Swatches (--primary-svg-color)
//   Tab B — Soft 3D (1,000) (@iconify-json/withicons-soft3d, MIT)
//   Tab C — Clay 3D (1,000) (@iconify-json/withicons-clay, MIT)
//   Tab D — 3D Fluent Objects (microsoft/fluentui-emoji@main, MIT)
// Also links cleanly to 3dicons.co (CC0) & thiings.co without scraping.
// ============================================================================

import { useEffect, useMemo, useState } from 'react';
import {
  Layers,
  Box,
  Sparkles,
  Shapes,
  Copy,
  Check,
  Download,
  Code2,
  Sun,
  Moon,
  RefreshCw,
  ExternalLink,
} from 'lucide-react';

const UNDRAW_INDEX_URL =
  'https://data.jsdelivr.com/v1/package/gh/balazser/undraw-svg-collection@main';
const UNDRAW_CDN_BASE =
  'https://cdn.jsdelivr.net/gh/balazser/undraw-svg-collection@main';

const WITHICONS_SOFT3D_URL =
  'https://cdn.jsdelivr.net/npm/@iconify-json/withicons-soft3d/icons.json';
const WITHICONS_CLAY_URL =
  'https://cdn.jsdelivr.net/npm/@iconify-json/withicons-clay/icons.json';

const FLUENT_PKG_INDEX_URL =
  'https://data.jsdelivr.com/v1/package/gh/microsoft/fluentui-emoji@main?structure=flat';
const FLUENT_CDN_BASE =
  'https://cdn.jsdelivr.net/gh/microsoft/fluentui-emoji@main';

const PAGE_SIZE = 24;
const DEFAULT_UNDRAW_COLOR = '#6C63FF';

// Default unDraw brand color + 5 quick presets (6 swatches total + custom color picker)
const UNDRAW_SWATCHES = [
  { hex: '#6C63FF', label: 'unDraw Violet' },
  { hex: '#10B981', label: 'Emerald' },
  { hex: '#0EA5E9', label: 'Sky' },
  { hex: '#F43F5E', label: 'Rose' },
  { hex: '#F59E0B', label: 'Amber' },
  { hex: '#475569', label: 'Slate' },
];

// Curated instant-load fallback list of 60+ Microsoft Fluent 3D assets
const CURATED_FLUENT_3D = [
  ['Rocket', 'rocket'],
  ['Laptop', 'laptop'],
  ['Sparkles', 'sparkles'],
  ['Trophy', 'trophy'],
  ['Fire', 'fire'],
  ['Gem stone', 'gem_stone'],
  ['Light bulb', 'light_bulb'],
  ['Gear', 'gear'],
  ['Compass', 'compass'],
  ['Package', 'package'],
  ['Chart increasing', 'chart_increasing'],
  ['Shield', 'shield'],
  ['Robot', 'robot'],
  ['Artist palette', 'artist_palette'],
  ['Magnet', 'magnet'],
  ['Magic wand', 'magic_wand'],
  ['Locked', 'locked'],
  ['Key', 'key'],
  ['Calendar', 'calendar'],
  ['Books', 'books'],
  ['Bell', 'bell'],
  ['Camera', 'camera'],
  ['Stopwatch', 'stopwatch'],
  ['Crown', 'crown'],
  ['Flashlight', 'flashlight'],
  ['Globe showing Americas', 'globe_showing_americas'],
  ['Hourglass done', 'hourglass_done'],
  ['Inbox tray', 'inbox_tray'],
  ['Joystick', 'joystick'],
  ['Link', 'link'],
  ['Memo', 'memo'],
  ['Studio microphone', 'studio_microphone'],
  ['Money bag', 'money_bag'],
  ['Musical note', 'musical_note'],
  ['Pushpin', 'pushpin'],
  ['Puzzle piece', 'puzzle_piece'],
  ['Ribbon', 'ribbon'],
  ['Star', 'star'],
  ['Bullseye', 'bullseye'],
  ['Toolbox', 'toolbox'],
  ['High voltage', 'high_voltage'],
  ['Wrench', 'wrench'],
  ['Brain', 'brain'],
  ['Coin', 'coin'],
  ['Crystal ball', 'crystal_ball'],
  ['Envelope', 'envelope'],
  ['File folder', 'file_folder'],
  ['Floppy disk', 'floppy_disk'],
  ['Game die', 'game_die'],
  ['Headphone', 'headphone'],
  ['Red heart', 'red_heart'],
  ['Magnifying glass tilted left', 'magnifying_glass_tilted_left'],
  ['Megaphone', 'megaphone'],
  ['Paperclip', 'paperclip'],
  ['Party popper', 'party_popper'],
  ['Pencil', 'pencil'],
  ['Printer', 'printer'],
  ['Satellite', 'satellite'],
  ['Shopping cart', 'shopping_cart'],
  ['Test tube', 'test_tube'],
  ['Battery', 'battery'],
  ['Briefcase', 'briefcase'],
  ['Cloud', 'cloud'],
  ['Desktop computer', 'desktop_computer'],
].map(([folder, slug]) => ({
  id: `fluent-${slug}`,
  name: folder,
  url: `${FLUENT_CDN_BASE}/assets/${encodeURIComponent(folder)}/3D/${slug}_3d.png`,
}));

// Module-level memory caches across tab switches
let undrawListCache = null;
let soft3dListCache = null;
let clayListCache = null;
let fluent3dIndexCache = null;
const remoteSvgCache = new Map();

function buildIconifyFullSvg(body, width = 24, height = 24, exportSize = 96) {
  const cleanBody = sanitizeSvg(body);
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${exportSize}" height="${exportSize}" viewBox="0 0 ${width} ${height}">`,
    `  ${cleanBody}`,
    '</svg>',
  ].join('\n');
}

// Collects all file paths cleanly from either jsDelivr tree or flat JSON responses
function collectJsDelivrPaths(nodes, prefix = '') {
  if (!Array.isArray(nodes)) return [];
  const out = [];

  nodes.forEach((node) => {
    if (!node || typeof node.name !== 'string') return;
    if (node.type === 'directory' && Array.isArray(node.files)) {
      const nextPrefix = `${prefix}/${node.name.replace(/^\/+/, '')}`;
      out.push(...collectJsDelivrPaths(node.files, nextPrefix));
    } else if (Array.isArray(node.files)) {
      const nextPrefix = `${prefix}/${node.name.replace(/^\/+/, '')}`;
      out.push(...collectJsDelivrPaths(node.files, nextPrefix));
    } else {
      const cleanName = node.name.startsWith('/')
        ? node.name
        : `${prefix}/${node.name}`;
      out.push(cleanName.replace(/^\/+/, ''));
    }
  });

  return out;
}

function encodeCdnPath(path) {
  return String(path || '')
    .split('/')
    .filter(Boolean)
    .map((segment) => encodeURIComponent(segment))
    .join('/');
}

function formatIllustrationTitle(filePath) {
  const fileName = String(filePath || '').split('/').pop() || 'Illustration';
  const base = fileName
    .replace(/\.svg$/i, '')
    .replace(/^undraw_/i, '')
    .replace(/^ira_/i, '');
  return base
    .split(/[_-]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function sanitizeSvg(raw) {
  return String(raw || '')
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/\son\w+="[^"]*"/gi, '');
}

// Applies the user's selected brand hex across unDraw CSS variables & #6C63FF accent fills
function applyUndrawBrandColor(rawSvg, brandColor) {
  const clean = sanitizeSvg(rawSvg);
  const hex = String(brandColor || DEFAULT_UNDRAW_COLOR).trim();

  return clean
    .replace(
      /var\(\s*--primary-svg-color\s*(?:,\s*[^)]+)?\)/gi,
      hex
    )
    .replace(/#6c63ff/gi, hex);
}

function toPascalComponentName(title) {
  const parts = String(title || 'Scene')
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1));
  return `${parts.join('') || 'Scene'}Illustration`;
}

function svgStringToReactJsx(rawSvg, componentName) {
  const clean = sanitizeSvg(rawSvg)
    .replace(/<\?xml[\s\S]*?\?>/gi, '')
    .trim()
    .replace(/stroke-width=/g, 'strokeWidth=')
    .replace(/stroke-linecap=/g, 'strokeLinecap=')
    .replace(/stroke-linejoin=/g, 'strokeLinejoin=')
    .replace(/stroke-miterlimit=/g, 'strokeMiterlimit=')
    .replace(/stroke-dasharray=/g, 'strokeDasharray=')
    .replace(/fill-opacity=/g, 'fillOpacity=')
    .replace(/fill-rule=/g, 'fillRule=')
    .replace(/clip-rule=/g, 'clipRule=')
    .replace(/clip-path=/g, 'clipPath=')
    .replace(/stop-color=/g, 'stopColor=')
    .replace(/stop-opacity=/g, 'stopOpacity=')
    .replace(/xlink:href=/g, 'xlinkHref=')
    .replace(/xmlns:xlink=/g, 'xmlnsXlink=')
    .replace(/class=/g, 'className=');

  const injected = clean.replace('<svg', '<svg className={className} {...props}');
  return [
    `export function ${componentName}({ className = 'w-full h-auto', ...props }) {`,
    '  return (',
    `    ${injected}`,
    '  );',
    '}',
  ].join('\n');
}

async function fetchCachedSvg(url) {
  if (remoteSvgCache.has(url)) return remoteSvgCache.get(url);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const text = sanitizeSvg(await res.text());
  remoteSvgCache.set(url, text);
  return text;
}

// Fetches & caches raw SVG for live preview so --primary-svg-color / #6C63FF updates live
function LiveSvgPreview({ url, alt, brandColor, recolorBrand = false }) {
  const [rawSvg, setRawSvg] = useState(() => remoteSvgCache.get(url) || '');

  useEffect(() => {
    if (!recolorBrand) return undefined;
    if (remoteSvgCache.has(url)) {
      setRawSvg(remoteSvgCache.get(url));
      return undefined;
    }

    let cancelled = false;
    fetchCachedSvg(url)
      .then((svgText) => {
        if (!cancelled) setRawSvg(svgText);
      })
      .catch(() => {
        // Fallback smoothly to <img> below
      });

    return () => {
      cancelled = true;
    };
  }, [url, recolorBrand]);

  if (recolorBrand && rawSvg) {
    const tinted = applyUndrawBrandColor(rawSvg, brandColor);
    return (
      <div
        className="flex h-full w-full items-center justify-center [&>svg]:h-full [&>svg]:max-h-36 [&>svg]:w-full [&>svg]:object-contain"
        style={{ '--primary-svg-color': brandColor }}
        aria-label={alt}
        dangerouslySetInnerHTML={{ __html: tinted }}
      />
    );
  }

  return (
    <img
      src={url}
      alt={alt}
      loading="lazy"
      className="h-36 w-full object-contain"
    />
  );
}

export default function IllustrationsPanel({
  searchQuery = '',
  initialStyleTab = 'undraw',
  notify,
}) {
  const [styleTab, setStyleTab] = useState(
    ['3d', 'soft3d', 'clay', 'undraw'].includes(initialStyleTab)
      ? initialStyleTab
      : 'undraw'
  ); // 'undraw' | 'soft3d' | 'clay' | '3d'
  const [canvasMode, setCanvasMode] = useState('light'); // 'light' | 'dark'
  const [copiedId, setCopiedId] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);

  // Tab A: unDraw Full Scenes
  const [undrawItems, setUndrawItems] = useState(() => undrawListCache || []);
  const [isLoadingUndraw, setIsLoadingUndraw] = useState(false);
  const [undrawError, setUndrawError] = useState('');
  const [undrawColor, setUndrawColor] = useState(DEFAULT_UNDRAW_COLOR);

  // Tab B & C: Soft 3D & Clay 3D (withicons-soft3d / withicons-clay, MIT)
  const [soft3dItems, setSoft3dItems] = useState(() => soft3dListCache || []);
  const [isLoadingSoft3d, setIsLoadingSoft3d] = useState(false);
  const [soft3dError, setSoft3dError] = useState('');

  const [clayItems, setClayItems] = useState(() => clayListCache || []);
  const [isLoadingClay, setIsLoadingClay] = useState(false);
  const [clayError, setClayError] = useState('');

  // Tab D: Microsoft Fluent 3D Objects
  const [fluentItems, setFluentItems] = useState(
    () => fluent3dIndexCache || CURATED_FLUENT_3D
  );
  const [isLoadingFluent, setIsLoadingFluent] = useState(false);

  useEffect(() => {
    if (['3d', 'soft3d', 'clay', 'undraw'].includes(initialStyleTab)) {
      setStyleTab(initialStyleTab);
    }
  }, [initialStyleTab]);

  useEffect(() => {
    setVisibleLimit(PAGE_SIZE);
  }, [styleTab, searchQuery]);

  // Fetch unDraw .svg list from jsDelivr once
  const loadUndrawIndex = async (forceRefresh = false) => {
    if (!forceRefresh && undrawListCache) {
      setUndrawItems(undrawListCache);
      return;
    }

    setIsLoadingUndraw(true);
    setUndrawError('');
    try {
      const res = await fetch(UNDRAW_INDEX_URL);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const paths = collectJsDelivrPaths(data?.files)
        .filter((p) => /\.svg$/i.test(p))
        .sort((a, b) => a.localeCompare(b));

      const mapped = paths.map((path) => {
        const title = formatIllustrationTitle(path);
        return {
          id: `undraw-${path}`,
          title,
          fileName: path.split('/').pop() || 'illustration.svg',
          path,
          url: `${UNDRAW_CDN_BASE}/${encodeCdnPath(path)}`,
        };
      });

      undrawListCache = mapped;
      setUndrawItems(mapped);
    } catch {
      setUndrawError(
        'Could not load the unDraw SVG collection from jsDelivr right now.'
      );
    } finally {
      setIsLoadingUndraw(false);
    }
  };

  useEffect(() => {
    if (styleTab === 'undraw') loadUndrawIndex(false);
  }, [styleTab]);

  // Fetch withicons Soft 3D or Clay 3D Iconify JSON from jsDelivr on demand
  const loadWithIconsPack = async (packType, forceRefresh = false) => {
    const isSoft = packType === 'soft3d';
    const cached = isSoft ? soft3dListCache : clayListCache;
    const setItems = isSoft ? setSoft3dItems : setClayItems;
    const setLoading = isSoft ? setIsLoadingSoft3d : setIsLoadingClay;
    const setErr = isSoft ? setSoft3dError : setClayError;
    const url = isSoft ? WITHICONS_SOFT3D_URL : WITHICONS_CLAY_URL;

    if (!forceRefresh && cached) {
      setItems(cached);
      return;
    }

    setLoading(true);
    setErr('');
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const rawIcons = data?.icons || {};
      const defW = data?.width || 24;
      const defH = data?.height || 24;

      const mapped = Object.entries(rawIcons)
        .filter(([, val]) => val && typeof val.body === 'string')
        .map(([slug, val]) => {
          const svg = buildIconifyFullSvg(
            val.body,
            val.width || defW,
            val.height || defH,
            96
          );
          const dataUri = `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
          return {
            id: `${packType}-${slug}`,
            slug,
            title: formatIllustrationTitle(slug),
            fileName: `${slug}-${packType}.svg`,
            svg,
            dataUri,
          };
        })
        .sort((a, b) => a.title.localeCompare(b.title));

      if (isSoft) soft3dListCache = mapped;
      else clayListCache = mapped;
      setItems(mapped);
    } catch {
      setErr(
        `Could not load ${isSoft ? 'Soft 3D' : 'Clay 3D'} icons from jsDelivr right now.`
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (styleTab === 'soft3d') loadWithIconsPack('soft3d', false);
    if (styleTab === 'clay') loadWithIconsPack('clay', false);
  }, [styleTab]);

  // Fetch full Microsoft Fluent 3D PNG index from jsDelivr once
  useEffect(() => {
    if (styleTab !== '3d' || fluent3dIndexCache) return undefined;

    let cancelled = false;
    setIsLoadingFluent(true);

    fetch(FLUENT_PKG_INDEX_URL)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled || !Array.isArray(data?.files)) return;
        const parsed = data.files
          .filter(
            (f) => typeof f?.name === 'string' && /\/3D\/[^/]+_3d\.png$/i.test(f.name)
          )
          .map((f) => {
            const parts = f.name.split('/');
            const folder = parts[2] || 'Object';
            return {
              id: `fluent-${folder.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
              name: folder,
              url: `${FLUENT_CDN_BASE}${f.name.split('/').map((seg) => encodeURIComponent(seg)).join('/')}`,
            };
          });

        if (parsed.length > 0) {
          fluent3dIndexCache = parsed;
          setFluentItems(parsed);
        }
      })
      .catch(() => {
        // Keep curated 64 Fluent 3D starter list seamlessly
      })
      .finally(() => {
        if (!cancelled) setIsLoadingFluent(false);
      });

    return () => {
      cancelled = true;
    };
  }, [styleTab]);

  const copyText = async (text, msg, flashKey) => {
    try {
      await navigator.clipboard.writeText(text);
      notify?.(msg);
      setCopiedId(flashKey);
      setTimeout(() => {
        setCopiedId((cur) => (cur === flashKey ? '' : cur));
      }, 1200);
    } catch {
      notify?.('Clipboard unavailable — please copy manually.');
    }
  };

  const downloadBlob = (contentOrBlob, filename, mimeType) => {
    const blob =
      contentOrBlob instanceof Blob
        ? contentOrBlob
        : new Blob([contentOrBlob], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    notify?.(`Downloaded ${filename}`);
  };

  const filteredUndraw = useMemo(() => {
    const clean = searchQuery.trim().toLowerCase();
    if (!clean) return undrawItems;
    return undrawItems.filter(
      (item) =>
        item.title.toLowerCase().includes(clean) ||
        item.path.toLowerCase().includes(clean)
    );
  }, [undrawItems, searchQuery]);

  const filteredSoft3d = useMemo(() => {
    const clean = searchQuery.trim().toLowerCase();
    if (!clean) return soft3dItems;
    return soft3dItems.filter(
      (item) =>
        item.title.toLowerCase().includes(clean) ||
        item.slug.toLowerCase().includes(clean)
    );
  }, [soft3dItems, searchQuery]);

  const filteredClay = useMemo(() => {
    const clean = searchQuery.trim().toLowerCase();
    if (!clean) return clayItems;
    return clayItems.filter(
      (item) =>
        item.title.toLowerCase().includes(clean) ||
        item.slug.toLowerCase().includes(clean)
    );
  }, [clayItems, searchQuery]);

  const filteredFluent = useMemo(() => {
    const clean = searchQuery.trim().toLowerCase();
    if (!clean) return fluentItems;
    return fluentItems.filter((item) => item.name.toLowerCase().includes(clean));
  }, [fluentItems, searchQuery]);

  const activeTotal =
    styleTab === 'undraw'
      ? filteredUndraw.length
      : styleTab === 'soft3d'
        ? filteredSoft3d.length
        : styleTab === 'clay'
          ? filteredClay.length
          : filteredFluent.length;

  const remainingCount = Math.max(0, activeTotal - visibleLimit);

  const previewFrameStyle =
    canvasMode === 'dark'
      ? {
          backgroundColor: '#09090b',
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
        }
      : {
          backgroundColor: '#ffffff',
          backgroundImage:
            'radial-gradient(rgba(0,0,0,0.07) 1px, transparent 1px)',
          backgroundSize: '14px 14px',
        };

  return (
    <div className="space-y-4">
      {/* --------------------------------------------------------------------
          Illustrations Style Tabs + Light/Dark Toggle + unDraw Brand Picker
         -------------------------------------------------------------------- */}
      <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-3 sm:p-4 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Illustration packs"
          >
            {[
              { id: 'undraw', label: 'unDraw Full Scenes', icon: Layers },
              { id: 'soft3d', label: 'Soft 3D (1,000)', icon: Sparkles },
              { id: 'clay', label: 'Clay 3D (1,000)', icon: Shapes },
              { id: '3d', label: '3D Fluent Objects', icon: Box },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = styleTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setStyleTab(tab.id)}
                  className={`inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              {styleTab === 'undraw' && isLoadingUndraw
                ? 'Loading unDraw scenes...'
                : styleTab === 'soft3d' && isLoadingSoft3d
                  ? 'Loading Soft 3D...'
                  : styleTab === 'clay' && isLoadingClay
                    ? 'Loading Clay 3D...'
                    : styleTab === '3d' && isLoadingFluent
                      ? 'Syncing Fluent 3D...'
                      : `${activeTotal.toLocaleString()} illustrations`}
            </span>

            {/* Light / Dark Preview Surface Toggle */}
            <div className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
              <button
                type="button"
                onClick={() => setCanvasMode('light')}
                className={`inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-2 text-[11px] font-medium transition-colors ${
                  canvasMode === 'light'
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <Sun className="h-3 w-3 shrink-0" />
                <span>Light</span>
              </button>
              <button
                type="button"
                onClick={() => setCanvasMode('dark')}
                className={`inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-2 text-[11px] font-medium transition-colors ${
                  canvasMode === 'dark'
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                <Moon className="h-3 w-3 shrink-0" />
                <span>Dark</span>
              </button>
            </div>
          </div>
        </div>

        {/* unDraw Brand Color Picker + 6 Quick Swatches */}
        {styleTab === 'undraw' && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-3 dark:border-zinc-900">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
                Brand Color
              </span>

              <div className="flex items-center gap-1.5">
                {UNDRAW_SWATCHES.map((swatch) => {
                  const isSelected =
                    undrawColor.toUpperCase() === swatch.hex.toUpperCase();
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      onClick={() => setUndrawColor(swatch.hex)}
                      title={`${swatch.label} (${swatch.hex})`}
                      aria-label={`${swatch.label} (${swatch.hex})`}
                      className={`h-6 w-6 shrink-0 rounded-full border transition-transform hover:scale-110 ${
                        isSelected
                          ? 'ring-2 ring-zinc-900 ring-offset-2 dark:ring-zinc-100 dark:ring-offset-zinc-950'
                          : 'border-black/15 dark:border-white/15'
                      }`}
                      style={{ backgroundColor: swatch.hex }}
                    />
                  );
                })}

                <label
                  className="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-2 text-[11px] font-mono text-zinc-700 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                  title="Pick custom brand hex"
                >
                  <input
                    type="color"
                    value={undrawColor}
                    onChange={(event) =>
                      setUndrawColor(event.target.value.toUpperCase())
                    }
                    className="h-4 w-4 cursor-pointer rounded border-0 bg-transparent p-0"
                    aria-label="Custom unDraw brand color"
                  />
                  <span>{undrawColor}</span>
                </label>
              </div>
            </div>

              <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
                Updates --primary-svg-color live in preview &amp; export
              </span>
            </div>
          )}

        {/* Attribution & External 3D Directories (3dicons.co CC0 + thiings.co) */}
        {styleTab !== 'undraw' && (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-100 pt-2.5 text-[11px] text-zinc-500 dark:border-zinc-900 dark:text-zinc-400">
            <span>
              {styleTab === '3d'
                ? 'Microsoft Fluent 3D PNG renders (MIT) via jsDelivr.'
                : 'with icons (MIT) multicolor gradient SVGs via jsDelivr — zero attribution required.'}
            </span>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://3dicons.co"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
              >
                <span>3dicons.co (CC0)</span>
                <ExternalLink className="h-3 w-3 shrink-0" />
              </a>
              <a
                href="https://thiings.co"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
              >
                <span>Thiings 3D (Personal Free)</span>
                <ExternalLink className="h-3 w-3 shrink-0" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* --------------------------------------------------------------------
          TAB A: unDraw Full Scenes (balazser/undraw-svg-collection, MIT)
         -------------------------------------------------------------------- */}
      {styleTab === 'undraw' && (
        undrawError ? (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-300">
            <span>{undrawError}</span>
            <button
              type="button"
              onClick={() => loadUndrawIndex(true)}
              className="inline-flex items-center gap-1 font-medium underline underline-offset-2"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Retry</span>
            </button>
          </div>
        ) : isLoadingUndraw && undrawItems.length === 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 12 }).map((_, idx) => (
              <div
                key={idx}
                className="h-60 animate-pulse rounded-xl border border-zinc-200 bg-zinc-100/70 dark:border-zinc-800 dark:bg-zinc-900/50"
              />
            ))}
          </div>
        ) : filteredUndraw.length === 0 ? (
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-10 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/30 dark:text-zinc-400">
            No unDraw scenes match &ldquo;{searchQuery}&rdquo;.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredUndraw.slice(0, visibleLimit).map((item) => {
              const getTintedSvg = async () => {
                const raw = await fetchCachedSvg(item.url);
                return applyUndrawBrandColor(raw, undrawColor);
              };

              return (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
                >
                  <div
                    className="flex h-44 items-center justify-center p-4"
                    style={previewFrameStyle}
                  >
                    <LiveSvgPreview
                      url={item.url}
                      alt={item.title}
                      brandColor={undrawColor}
                      recolorBrand={true}
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between border-t border-zinc-100 p-3.5 dark:border-zinc-900">
                    <div>
                      <h3 className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {item.title}
                      </h3>
                      <p className="mt-0.5 truncate font-mono text-[10px] text-zinc-400">
                        unDraw · MIT
                      </p>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-1.5">
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            const svgText = await getTintedSvg();
                            await copyText(
                              svgText,
                              `Copied ${item.title} SVG (${undrawColor})!`,
                              `${item.id}-svg`
                            );
                          } catch {
                            notify?.('Could not fetch SVG right now.');
                          }
                        }}
                        className="inline-flex h-8 items-center justify-center gap-1 whitespace-nowrap rounded-md bg-zinc-900 px-2 text-[11px] font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                      >
                        {copiedId === `${item.id}-svg` ? (
                          <Check className="h-3 w-3 shrink-0 text-emerald-400 dark:text-emerald-600" />
                        ) : (
                          <Copy className="h-3 w-3 shrink-0" />
                        )}
                        <span>Copy SVG</span>
                      </button>

                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            const svgText = await getTintedSvg();
                            const jsx = svgStringToReactJsx(
                              svgText,
                              toPascalComponentName(item.title)
                            );
                            await copyText(
                              jsx,
                              `Copied React JSX for ${item.title}!`,
                              `${item.id}-jsx`
                            );
                          } catch {
                            notify?.('Could not convert SVG to JSX.');
                          }
                        }}
                        className="inline-flex h-8 items-center justify-center gap-1 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                      >
                        {copiedId === `${item.id}-jsx` ? (
                          <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                        ) : (
                          <Code2 className="h-3 w-3 shrink-0" />
                        )}
                        <span>Copy JSX</span>
                      </button>

                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            const svgText = await getTintedSvg();
                            downloadBlob(
                              svgText,
                              item.fileName,
                              'image/svg+xml;charset=utf-8'
                            );
                          } catch {
                            notify?.('Could not download SVG right now.');
                          }
                        }}
                        className="inline-flex h-8 items-center justify-center gap-1 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                        title={`Download ${item.fileName}`}
                      >
                        <Download className="h-3 w-3 shrink-0" />
                        <span>.svg</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )
      )}

      {/* --------------------------------------------------------------------
          TAB B & C: Soft 3D & Clay 3D (withicons-soft3d / withicons-clay, MIT)
         -------------------------------------------------------------------- */}
      {(styleTab === 'soft3d' || styleTab === 'clay') && (() => {
        const isSoft = styleTab === 'soft3d';
        const items = isSoft ? filteredSoft3d : filteredClay;
        const isLoading = isSoft ? isLoadingSoft3d : isLoadingClay;
        const errorMsg = isSoft ? soft3dError : clayError;
        const packBadge = isSoft ? 'Soft 3D · MIT' : 'Clay 3D · MIT';

        if (errorMsg) {
          return (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-300">
              <span>{errorMsg}</span>
              <button
                type="button"
                onClick={() => loadWithIconsPack(styleTab, true)}
                className="inline-flex items-center gap-1 font-medium underline underline-offset-2"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Retry</span>
              </button>
            </div>
          );
        }

        if (isLoading && items.length === 0) {
          return (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 12 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-60 animate-pulse rounded-xl border border-zinc-200 bg-zinc-100/70 dark:border-zinc-800 dark:bg-zinc-900/50"
                />
              ))}
            </div>
          );
        }

        if (items.length === 0) {
          return (
            <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-10 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/30 dark:text-zinc-400">
              No {isSoft ? 'Soft 3D' : 'Clay 3D'} icons match &ldquo;{searchQuery}&rdquo;.
            </div>
          );
        }

        return (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {items.slice(0, visibleLimit).map((item) => (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
              >
                {/* Isolated data-URI <img> prevents gradient <defs> ID collisions across cards */}
                <div
                  className="flex h-40 items-center justify-center p-4"
                  style={previewFrameStyle}
                >
                  <img
                    src={item.dataUri}
                    alt={item.title}
                    loading="lazy"
                    className="h-24 w-24 object-contain drop-shadow-sm transition-transform hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between border-t border-zinc-100 p-3 dark:border-zinc-900">
                  <div>
                    <h3 className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 font-mono text-[10px] text-zinc-400">
                      {packBadge}
                    </p>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          item.svg,
                          `Copied ${item.title} SVG!`,
                          `${item.id}-svg`
                        )
                      }
                      className="inline-flex h-8 items-center justify-center gap-1 whitespace-nowrap rounded-md bg-zinc-900 px-1.5 text-[11px] font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                    >
                      {copiedId === `${item.id}-svg` ? (
                        <Check className="h-3 w-3 shrink-0 text-emerald-400 dark:text-emerald-600" />
                      ) : (
                        <Copy className="h-3 w-3 shrink-0" />
                      )}
                      <span>SVG</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        copyText(
                          svgStringToReactJsx(
                            item.svg,
                            toPascalComponentName(item.title)
                          ),
                          `Copied React JSX for ${item.title}!`,
                          `${item.id}-jsx`
                        )
                      }
                      className="inline-flex h-8 items-center justify-center gap-1 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-1.5 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                    >
                      {copiedId === `${item.id}-jsx` ? (
                        <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                      ) : (
                        <Code2 className="h-3 w-3 shrink-0" />
                      )}
                      <span>JSX</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        downloadBlob(
                          item.svg,
                          item.fileName,
                          'image/svg+xml;charset=utf-8'
                        )
                      }
                      className="inline-flex h-8 items-center justify-center gap-1 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-1.5 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                      title={`Download ${item.fileName}`}
                    >
                      <Download className="h-3 w-3 shrink-0" />
                      <span>.svg</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        );
      })()}

      {/* --------------------------------------------------------------------
          TAB D: 3D Fluent Objects (microsoft/fluentui-emoji, MIT)
         -------------------------------------------------------------------- */}
      {styleTab === '3d' && (
        filteredFluent.length === 0 ? (
          <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-10 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/30 dark:text-zinc-400">
            No 3D objects match &ldquo;{searchQuery}&rdquo;.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredFluent.slice(0, visibleLimit).map((item) => {
              const jsxCode = `<img src="${item.url}" alt="${item.name} 3D" width={96} height={96} loading="lazy" className="object-contain" />`;
              return (
                <article
                  key={item.id}
                  className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
                >
                  <div
                    className="flex h-40 items-center justify-center p-4"
                    style={previewFrameStyle}
                  >
                    <img
                      src={item.url}
                      alt={item.name}
                      loading="lazy"
                      className="h-24 w-24 object-contain drop-shadow-md transition-transform hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between border-t border-zinc-100 p-3 dark:border-zinc-900">
                    <div>
                      <h3 className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 font-mono text-[10px] text-zinc-400">
                        Fluent 3D · MIT
                      </p>
                    </div>
                    <div className="mt-3 grid grid-cols-3 gap-1">
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            const res = await fetch(item.url);
                            const blob = await res.blob();
                            downloadBlob(
                              blob,
                              `${item.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-3d.png`,
                              'image/png'
                            );
                          } catch {
                            window.open(item.url, '_blank', 'noopener,noreferrer');
                          }
                        }}
                        className="inline-flex h-8 items-center justify-center gap-1 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-1.5 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                        title="Download 3D PNG"
                      >
                        <Download className="h-3 w-3 shrink-0" />
                        <span>PNG</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          copyText(
                            item.url,
                            `Copied CDN URL for ${item.name} 3D!`,
                            `${item.id}-url`
                          )
                        }
                        className="inline-flex h-8 items-center justify-center gap-1 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-1.5 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                        title="Copy CDN Image URL"
                      >
                        {copiedId === `${item.id}-url` ? (
                          <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                        ) : (
                          <Copy className="h-3 w-3 shrink-0" />
                        )}
                        <span>URL</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          copyText(
                            jsxCode,
                            `Copied <img> JSX for ${item.name}!`,
                            `${item.id}-jsx`
                          )
                        }
                        className="inline-flex h-8 items-center justify-center gap-1 whitespace-nowrap rounded-md bg-zinc-900 px-1.5 text-[11px] font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                        title="Copy <img> JSX"
                      >
                        {copiedId === `${item.id}-jsx` ? (
                          <Check className="h-3 w-3 shrink-0 text-emerald-400 dark:text-emerald-600" />
                        ) : (
                          <Code2 className="h-3 w-3 shrink-0" />
                        )}
                        <span>JSX</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )
      )}

      {/* Load More Pagination */}
      {remainingCount > 0 && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
            className="inline-flex h-9 items-center gap-2 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-4 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
          >
            <span>Load more ({remainingCount.toLocaleString()} remaining)</span>
          </button>
        </div>
      )}
    </div>
  );
}
