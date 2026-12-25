// ============================================================================
// Interactive Color & Design Tools Gallery — DeveloprKit
// Pure client-side math, SVG generators & frontend dev utilities (zero extra deps):
//   1. Tailwind 50–950 Shade Generator (OKLCH perceptual scale + HSL + CSS/TW)
//   2. WCAG 2.1 Contrast Checker (AA/AAA Normal & Large + Preview + Auto-Fix)
//   3. Mesh Gradient & Pattern Studio (Mesh + SVG Noise / CSS Patterns)
//   4. SVG Wave & Section Divider Generator (1–3 smooth cubic-bezier layers)
//   5–9. DevUtilities (CSS clamp, Cubic-Bezier, JSON/TS, Regex, JWT)
//   10. OgFaviconMaker (1200x630 OG Image + Favicon Maker)
// Add new sub-tools cleanly to SUB_TOOLS below.
// ============================================================================

import { lazy, Suspense, useEffect, useMemo, useState } from 'react';

const DevUtilities = lazy(() => import('../components/tools/DevUtilities'));
const OgFaviconMaker = lazy(() => import('../components/tools/OgFaviconMaker'));
const CssPatternsGallery = lazy(() =>
  import('../components/tools/CssPatternsGallery')
);
const MockDataStudio = lazy(() => import('../components/tools/MockDataStudio'));
import {
  Wrench,
  Copy,
  Check,
  Shuffle,
  ArrowLeftRight,
  Sparkles,
  CheckCircle2,
  XCircle,
  Wand2,
  Download,
  Code2,
  Maximize2,
  X,
  ArrowUpDown,
  Link2,
} from 'lucide-react';

const CANONICAL_SITE_URL = 'https://developrkit.netlify.app';

const SUB_TOOLS = [
  { id: 'shades', slug: 'shade-generator', label: 'Shade Generator' },
  { id: 'contrast', slug: 'contrast-checker', label: 'Contrast Checker' },
  { id: 'mesh', slug: 'mesh-patterns', label: 'Mesh & Patterns' },
  { id: 'waves', slug: 'wave-divider', label: 'Wave Divider' },
  { id: 'clamp', slug: 'css-clamp', label: 'CSS clamp()' },
  { id: 'bezier', slug: 'cubic-bezier', label: 'Cubic-Bezier' },
  { id: 'og', slug: 'og-favicon', label: 'OG & Favicon' },
  { id: 'mocks', slug: 'mock-avatars', label: 'Mock & Avatars' },
];

function resolveToolFromItemSlug(raw) {
  const clean = String(raw || '').trim().toLowerCase();
  if (!clean) return null;
  const direct = SUB_TOOLS.find((t) => t.id === clean || t.slug === clean);
  if (direct) return direct.id;
  if (clean.includes('shade')) return 'shades';
  if (clean.includes('contrast') || clean.includes('wcag')) return 'contrast';
  if (clean.includes('mesh') || clean.includes('pattern') || clean.includes('gradient')) return 'mesh';
  if (clean.includes('wave') || clean.includes('divider')) return 'waves';
  if (clean.includes('clamp') || clean.includes('fluid')) return 'clamp';
  if (clean.includes('bezier') || clean.includes('easing')) return 'bezier';
  if (clean.includes('og') || clean.includes('favicon')) return 'og';
  if (clean.includes('mock') || clean.includes('avatar')) return 'mocks';
  return null;
}

const MESH_PRESETS = [
  {
    id: 'aurora',
    name: 'Aurora',
    bg: '#061311',
    stops: [
      { hex: '#10B981', x: 18, y: 22 },
      { hex: '#38BDF8', x: 82, y: 26 },
      { hex: '#818CF8', x: 74, y: 80 },
      { hex: '#34D399', x: 24, y: 78 },
    ],
  },
  {
    id: 'midnight-indigo',
    name: 'Midnight Indigo',
    bg: '#09090B',
    stops: [
      { hex: '#4F46E5', x: 20, y: 20 },
      { hex: '#7C3AED', x: 80, y: 30 },
      { hex: '#0EA5E9', x: 70, y: 82 },
      { hex: '#312E81', x: 22, y: 76 },
    ],
  },
  {
    id: 'warm-peach',
    name: 'Warm Peach',
    bg: '#FFF7ED',
    stops: [
      { hex: '#FDBA74', x: 22, y: 24 },
      { hex: '#FB7185', x: 80, y: 22 },
      { hex: '#FDE047', x: 76, y: 78 },
      { hex: '#F97316', x: 20, y: 80 },
    ],
  },
  {
    id: 'emerald-glow',
    name: 'Emerald Glow',
    bg: '#041B15',
    stops: [
      { hex: '#059669', x: 24, y: 26 },
      { hex: '#2DD4BF', x: 78, y: 24 },
      { hex: '#A7F3D0', x: 76, y: 78 },
      { hex: '#065F46', x: 24, y: 76 },
    ],
  },
  {
    id: 'sunset',
    name: 'Sunset',
    bg: '#18091A',
    stops: [
      { hex: '#F43F5E', x: 20, y: 24 },
      { hex: '#FB923C', x: 78, y: 22 },
      { hex: '#A855F7', x: 76, y: 78 },
      { hex: '#EC4899', x: 24, y: 80 },
    ],
  },
];

const PATTERN_TYPES = [
  { id: 'dots', label: 'Dot Matrix' },
  { id: 'grid', label: 'Square Grid' },
  { id: 'radial-grid', label: 'Radial Fade Grid' },
  { id: 'diagonal', label: 'Diagonal Lines' },
];

const NOISE_SVG_DATA_URI =
  "data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.18'/%3E%3C/svg%3E";

const PRESET_COLORS = [
  { name: 'Indigo', hex: '#6366F1' },
  { name: 'Sky', hex: '#0EA5E9' },
  { name: 'Emerald', hex: '#10B981' },
  { name: 'Amber', hex: '#F59E0B' },
  { name: 'Rose', hex: '#F43F5E' },
  { name: 'Violet', hex: '#7C3AED' },
];

const SHADE_STEPS = [
  { step: 50, l: 0.975, cScale: 0.22 },
  { step: 100, l: 0.94, cScale: 0.36 },
  { step: 200, l: 0.87, cScale: 0.56 },
  { step: 300, l: 0.77, cScale: 0.78 },
  { step: 400, l: 0.67, cScale: 0.94 },
  { step: 500, l: 0.58, cScale: 1.0 },
  { step: 600, l: 0.5, cScale: 0.96 },
  { step: 700, l: 0.42, cScale: 0.86 },
  { step: 800, l: 0.35, cScale: 0.72 },
  { step: 900, l: 0.28, cScale: 0.58 },
  { step: 950, l: 0.19, cScale: 0.42 },
];

// ============================================================================
// Pure Client-Side Color Math (sRGB <-> OKLab / OKLCH / HSL / WCAG 2.1)
// ============================================================================

function normalizeHex(value, fallback = '#6366F1') {
  if (typeof value !== 'string') return fallback;
  const clean = value.trim().replace(/^#/, '');
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    return (
      '#' +
      clean
        .split('')
        .map((c) => c + c)
        .join('')
        .toUpperCase()
    );
  }
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return '#' + clean.toUpperCase();
  }
  return fallback;
}

function isValidHex(value) {
  return /^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(String(value || '').trim());
}

function hexToRgb(hex) {
  const full = normalizeHex(hex).slice(1);
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

function rgbToHex(r, g, b) {
  const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

function srgbToLinear(c) {
  const n = c / 255;
  return n <= 0.04045 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
}

function linearToSrgb(c) {
  const clamped = Math.max(0, Math.min(1, c));
  const v =
    clamped <= 0.0031308
      ? 12.92 * clamped
      : 1.055 * Math.pow(clamped, 1 / 2.4) - 0.055;
  return v * 255;
}

function hexToOklch(hex) {
  const { r, g, b } = hexToRgb(hex);
  const lr = srgbToLinear(r);
  const lg = srgbToLinear(g);
  const lb = srgbToLinear(b);

  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);

  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bVal = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;

  const C = Math.sqrt(a * a + bVal * bVal);
  let H = (Math.atan2(bVal, a) * 180) / Math.PI;
  if (H < 0) H += 360;

  return { L, C, H };
}

function oklchToLinearRgb(L, C, H) {
  const rad = (H * Math.PI) / 180;
  const a = C * Math.cos(rad);
  const bVal = C * Math.sin(rad);

  const l = Math.pow(L + 0.3963377774 * a + 0.2158037573 * bVal, 3);
  const m = Math.pow(L - 0.1055613458 * a - 0.0638541728 * bVal, 3);
  const s = Math.pow(L - 0.0894841775 * a - 1.291485548 * bVal, 3);

  return {
    r: +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    g: -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    b: -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  };
}

function inSrgbGamut({ r, g, b }) {
  const eps = -0.0005;
  return (
    r >= eps &&
    r <= 1.0005 &&
    g >= eps &&
    g <= 1.0005 &&
    b >= eps &&
    b <= 1.0005
  );
}

// Gamut-maps OKLCH into clean sRGB hex while preserving hue
function oklchToHex(L, C, H) {
  let low = 0;
  let high = C;
  let best = oklchToLinearRgb(L, C, H);

  if (!inSrgbGamut(best)) {
    for (let i = 0; i < 12; i += 1) {
      const mid = (low + high) / 2;
      const candidate = oklchToLinearRgb(L, mid, H);
      if (inSrgbGamut(candidate)) {
        low = mid;
        best = candidate;
      } else {
        high = mid;
      }
    }
  }

  return rgbToHex(
    linearToSrgb(best.r),
    linearToSrgb(best.g),
    linearToSrgb(best.b)
  );
}

function hexToHsl(hex) {
  const { r, g, b } = hexToRgb(hex);
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;
  const l = (max + min) / 2;

  if (delta === 0) return { h: 0, s: 0, l: Math.round(l * 100) };

  const s = delta / (1 - Math.abs(2 * l - 1));
  let h = 0;
  if (max === rn) h = ((gn - bn) / delta) % 6;
  else if (max === gn) h = (bn - rn) / delta + 2;
  else h = (rn - gn) / delta + 4;

  h = Math.round(h * 60);
  if (h < 0) h += 360;

  return {
    h,
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

function getRelativeLuminance(hex) {
  const { r, g, b } = hexToRgb(hex);
  return (
    0.2126 * srgbToLinear(r) +
    0.7152 * srgbToLinear(g) +
    0.0722 * srgbToLinear(b)
  );
}

function getWcagContrastRatio(hexA, hexB) {
  const lumA = getRelativeLuminance(hexA);
  const lumB = getRelativeLuminance(hexB);
  return (Math.max(lumA, lumB) + 0.05) / (Math.min(lumA, lumB) + 0.05);
}

function getReadableText(bgHex) {
  return getWcagContrastRatio('#FFFFFF', bgHex) >=
    getWcagContrastRatio('#09090B', bgHex)
    ? '#FFFFFF'
    : '#09090B';
}

function generateTailwindScale(baseHex) {
  const { C, H } = hexToOklch(baseHex);

  return SHADE_STEPS.map(({ step, l, cScale }) => {
    const shadeC = C * cScale;
    const hex = oklchToHex(l, shadeC, H);
    const actualOklch = hexToOklch(hex);
    const hsl = hexToHsl(hex);

    return {
      step,
      hex,
      oklch: `oklch(${(actualOklch.L * 100).toFixed(1)}% ${actualOklch.C.toFixed(3)} ${Math.round(actualOklch.H)})`,
      hsl: `hsl(${hsl.h} ${hsl.s}% ${hsl.l}%)`,
    };
  });
}

// Adjusts foreground lightness in OKLCH to meet WCAG AA (4.5:1) cleanly
function autoFixForegroundForAA(fgHex, bgHex) {
  if (getWcagContrastRatio(fgHex, bgHex) >= 4.5) {
    return normalizeHex(fgHex);
  }

  const { C, H } = hexToOklch(fgHex);
  const bgLum = getRelativeLuminance(bgHex);
  const preferDarker = bgLum > 0.18;

  const candidates = [];
  if (preferDarker) {
    for (let l = 0.55; l >= 0.05; l -= 0.02) candidates.push(l);
    for (let l = 0.6; l <= 0.99; l += 0.02) candidates.push(l);
  } else {
    for (let l = 0.55; l <= 0.99; l += 0.02) candidates.push(l);
    for (let l = 0.5; l >= 0.05; l -= 0.02) candidates.push(l);
  }

  for (const l of candidates) {
    const hex = oklchToHex(l, C, H);
    if (getWcagContrastRatio(hex, bgHex) >= 4.5) {
      return hex;
    }
  }

  return bgLum > 0.18 ? '#09090B' : '#FFFFFF';
}

// ============================================================================
// Mesh Gradient, CSS Pattern & Smooth Cubic-Bezier Wave Helpers
// ============================================================================

function hexToRgba(hex, alpha = 1) {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${Number(alpha).toFixed(2)})`;
}

function buildMeshCssGradient(stops, spread) {
  return stops
    .map(
      (stop) =>
        `radial-gradient(circle at ${stop.x}% ${stop.y}%, ${stop.hex} 0%, transparent ${spread}%)`
    )
    .join(', ');
}

function buildMeshSvg({ bg, stops, spread, noise }) {
  const defs = stops
    .map(
      (stop, idx) =>
        `    <radialGradient id="mesh-stop-${idx}" cx="${stop.x}%" cy="${stop.y}%" r="${spread}%">\n` +
        `      <stop offset="0%" stop-color="${stop.hex}" stop-opacity="0.95" />\n` +
        `      <stop offset="100%" stop-color="${stop.hex}" stop-opacity="0" />\n` +
        `    </radialGradient>`
    )
    .join('\n');

  const rects = stops
    .map(
      (_, idx) =>
        `  <rect width="1200" height="800" fill="url(#mesh-stop-${idx})" />`
    )
    .join('\n');

  const noiseFilter = noise
    ? `    <filter id="mesh-noise">\n      <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" />\n      <feColorMatrix type="saturate" values="0" />\n    </filter>\n`
    : '';

  const noiseRect = noise
    ? `  <rect width="1200" height="800" filter="url(#mesh-noise)" opacity="0.14" />\n`
    : '';

  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" width="1200" height="800">',
    '  <defs>',
    defs,
    noiseFilter.trimEnd(),
    '  </defs>',
    `  <rect width="1200" height="800" fill="${bg}" />`,
    rects,
    noiseRect.trimEnd(),
    '</svg>',
  ]
    .filter(Boolean)
    .join('\n');
}

function buildPatternStyles({ type, color, bg, spacing, opacity }) {
  const stroke = hexToRgba(color, opacity / 100);
  const size = `${spacing}px ${spacing}px`;

  if (type === 'dots') {
    return {
      backgroundColor: bg,
      backgroundImage: `radial-gradient(${stroke} 1.35px, transparent 1.35px)`,
      backgroundSize: size,
    };
  }
  if (type === 'diagonal') {
    return {
      backgroundColor: bg,
      backgroundImage: `repeating-linear-gradient(45deg, ${stroke} 0, ${stroke} 1px, transparent 1px, transparent ${spacing}px)`,
    };
  }
  if (type === 'radial-grid') {
    return {
      backgroundColor: bg,
      backgroundImage: `linear-gradient(to right, ${stroke} 1px, transparent 1px), linear-gradient(to bottom, ${stroke} 1px, transparent 1px)`,
      backgroundSize: size,
      WebkitMaskImage:
        'radial-gradient(ellipse at center, #000 40%, transparent 85%)',
      maskImage:
        'radial-gradient(ellipse at center, #000 40%, transparent 85%)',
    };
  }
  return {
    backgroundColor: bg,
    backgroundImage: `linear-gradient(to right, ${stroke} 1px, transparent 1px), linear-gradient(to bottom, ${stroke} 1px, transparent 1px)`,
    backgroundSize: size,
  };
}

function buildPatternSvg({ type, color, bg, spacing, opacity }) {
  const stroke = hexToRgba(color, opacity / 100);
  let patternInner = `<path d="M ${spacing} 0 L 0 0 0 ${spacing}" fill="none" stroke="${stroke}" stroke-width="1" />`;

  if (type === 'dots') {
    const mid = spacing / 2;
    patternInner = `<circle cx="${mid}" cy="${mid}" r="1.4" fill="${stroke}" />`;
  } else if (type === 'diagonal') {
    patternInner = `<path d="M 0 ${spacing} L ${spacing} 0 M -${spacing / 2} ${spacing / 2} L ${spacing / 2} -${spacing / 2} M ${spacing / 2} ${spacing * 1.5} L ${spacing * 1.5} ${spacing / 2}" stroke="${stroke}" stroke-width="1" />`;
  }

  return [
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">',
    '  <defs>',
    `    <pattern id="dk-pattern" width="${spacing}" height="${spacing}" patternUnits="userSpaceOnUse">`,
    `      ${patternInner}`,
    '    </pattern>',
    '  </defs>',
    `  <rect width="800" height="500" fill="${bg}" />`,
    '  <rect width="800" height="500" fill="url(#dk-pattern)" />',
    '</svg>',
  ].join('\n');
}

function createSeededOffsets(count, seed) {
  const pts = [];
  for (let i = 0; i <= count; i += 1) {
    const raw = Math.sin((i + 1) * 12.9898 + seed * 78.233) * 43758.5453;
    pts.push(raw - Math.floor(raw));
  }
  return pts;
}

// Builds smooth cubic-bezier SVG paths for 1-3 layered waves
function buildWavePaths({ layers, peaks, amplitude, seed, flip }) {
  const width = 1440;
  const height = 240;
  const stepX = width / peaks;
  const results = [];

  for (let layerIdx = 0; layerIdx < layers; layerIdx += 1) {
    const offsets = createSeededOffsets(peaks, seed + layerIdx * 7.3);
    const baseLine = 115 + layerIdx * 18;
    const layerAmp = amplitude * (1 - layerIdx * 0.14);

    const points = offsets.map((randVal, idx) => {
      const x = Number((idx * stepX).toFixed(1));
      const waveSwing =
        (idx % 2 === 0 ? -1 : 1) * (0.45 + randVal * 0.55) * layerAmp;
      const y = Number(
        Math.max(16, Math.min(height - 16, baseLine + waveSwing)).toFixed(1)
      );
      return { x, y };
    });

    let d = `M 0 ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i += 1) {
      const p0 = points[i];
      const p1 = points[i + 1];
      const midX = Number(((p0.x + p1.x) / 2).toFixed(1));
      d += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
    }

    if (flip === 'top') {
      d += ` L ${width} 0 L 0 0 Z`;
    } else {
      d += ` L ${width} ${height} L 0 ${height} Z`;
    }

    const opacity =
      layers === 1 ? 1 : layerIdx === layers - 1 ? 1 : Number((0.35 + layerIdx * 0.28).toFixed(2));

    results.push({ d, opacity });
  }

  return results;
}

// ============================================================================
// Main Tools Gallery Component
// ============================================================================
export default function ToolsGallery({
  showToast,
  onShowToast,
  initialSearchSeed,
}) {
  const notify = showToast || onShowToast || (() => {});

  const [activeTool, setActiveTool] = useState(() => {
    try {
      const itemParam = new URLSearchParams(window.location.search).get('item');
      return resolveToolFromItemSlug(itemParam) || 'shades';
    } catch {
      return 'shades';
    }
  });
  const [copiedKey, setCopiedKey] = useState('');
  const [isDeepLinkHighlighted, setIsDeepLinkHighlighted] = useState(false);

  // Trigger a subtle 2-second highlight ring when arriving via ?tab=tools&item=...
  useEffect(() => {
    try {
      const itemParam = new URLSearchParams(window.location.search).get('item');
      if (resolveToolFromItemSlug(itemParam)) {
        setIsDeepLinkHighlighted(true);
        const timer = setTimeout(() => setIsDeepLinkHighlighted(false), 2200);
        return () => clearTimeout(timer);
      }
    } catch {
      // Ignore query parsing errors
    }
    return undefined;
  }, []);

  // Keep URL synced to ?tab=tools&item=<slug>
  useEffect(() => {
    const current = SUB_TOOLS.find((t) => t.id === activeTool) || SUB_TOOLS[0];
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('tab', 'tools');
      url.searchParams.set('item', current.slug);
      window.history.replaceState(null, '', `${url.pathname}${url.search}`);
    } catch {
      // Ignore history API restrictions
    }
  }, [activeTool]);

  const handleCopyToolLink = () => {
    const current = SUB_TOOLS.find((t) => t.id === activeTool) || SUB_TOOLS[0];
    const shareUrl = `${CANONICAL_SITE_URL}/?tab=tools&item=${encodeURIComponent(current.slug)}`;
    copyText(shareUrl, `Copied direct link to ${current.label}!`, 'tool-share-link');
  };

  // Shade Generator state
  const [baseHex, setBaseHex] = useState('#6366F1');
  const [baseHexInput, setBaseHexInput] = useState('#6366F1');

  // Contrast Checker state
  const [fgHex, setFgHex] = useState('#1E1B4B');
  const [fgInput, setFgInput] = useState('#1E1B4B');
  const [bgHex, setBgHex] = useState('#F8FAFC');
  const [bgInput, setBgInput] = useState('#F8FAFC');

  // Tool 3: Mesh Gradient & Pattern Studio state
  const [studioMode, setStudioMode] = useState('mesh'); // 'mesh' | 'pattern'
  const [meshBg, setMeshBg] = useState(MESH_PRESETS[0].bg);
  const [meshStops, setMeshStops] = useState(MESH_PRESETS[0].stops);
  const [meshSpread, setMeshSpread] = useState(68);
  const [meshNoise, setMeshNoise] = useState(true);
  const [patternType, setPatternType] = useState('dots');
  const [patternColor, setPatternColor] = useState('#6366F1');
  const [patternBg, setPatternBg] = useState('#09090B');
  const [patternSpacing, setPatternSpacing] = useState(24);
  const [patternOpacity, setPatternOpacity] = useState(35);
  const [isStudioFullscreen, setIsStudioFullscreen] = useState(false);

  // Tool 4: SVG Wave & Section Divider Generator state
  const [waveColor, setWaveColor] = useState('#6366F1');
  const [waveBg, setWaveBg] = useState('#09090B');
  const [waveLayers, setWaveLayers] = useState(2);
  const [wavePeaks, setWavePeaks] = useState(4);
  const [waveAmplitude, setWaveAmplitude] = useState(58);
  const [waveFlip, setWaveFlip] = useState('bottom'); // 'bottom' | 'top'
  const [waveSeed, setWaveSeed] = useState(3);
  const [ogModeSeed, setOgModeSeed] = useState('og');

  useEffect(() => {
    const q = initialSearchSeed?.query?.toLowerCase() || '';
    if (!q) return;
    if (q.includes('contrast') || q.includes('wcag')) {
      setActiveTool('contrast');
    } else if (
      q.includes('mesh') ||
      q.includes('gradient') ||
      q.includes('pattern')
    ) {
      setActiveTool('mesh');
      if (q.includes('pattern')) setStudioMode('presets');
      else setStudioMode('mesh');
    } else if (q.includes('wave') || q.includes('divider')) {
      setActiveTool('waves');
    } else if (q.includes('clamp') || q.includes('fluid')) {
      setActiveTool('clamp');
    } else if (q.includes('bezier') || q.includes('easing')) {
      setActiveTool('bezier');
    } else if (
      q.includes('favicon') ||
      q.includes('opengraph') ||
      q.includes('social') ||
      q.includes('og')
    ) {
      setActiveTool('og');
      setOgModeSeed(q.includes('favicon') ? 'favicon' : 'og');
    } else if (
      q.includes('mock') ||
      q.includes('avatar') ||
      q.includes('dummy') ||
      q.includes('seed')
    ) {
      setActiveTool('mocks');
    } else if (q.includes('shade') || q.includes('oklch')) {
      setActiveTool('shades');
    }
  }, [initialSearchSeed]);

  useEffect(() => {
    if (!isStudioFullscreen) return undefined;
    const handleKey = (event) => {
      if (event.key === 'Escape') setIsStudioFullscreen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isStudioFullscreen]);

  const shadeScale = useMemo(() => generateTailwindScale(baseHex), [baseHex]);

  const contrastRatio = useMemo(
    () => getWcagContrastRatio(fgHex, bgHex),
    [fgHex, bgHex]
  );

  const contrastChecks = useMemo(
    () => [
      { label: 'AA Normal (4.5:1)', pass: contrastRatio >= 4.5 },
      { label: 'AA Large (3:1)', pass: contrastRatio >= 3.0 },
      { label: 'AAA Normal (7:1)', pass: contrastRatio >= 7.0 },
      { label: 'AAA Large (4.5:1)', pass: contrastRatio >= 4.5 },
    ],
    [contrastRatio]
  );

  const copyText = async (text, toastText, flashKey) => {
    try {
      await navigator.clipboard.writeText(text);
      notify(toastText);
      setCopiedKey(flashKey);
      setTimeout(() => {
        setCopiedKey((current) => (current === flashKey ? '' : current));
      }, 1200);
    } catch {
      notify('Clipboard unavailable — please copy manually.');
    }
  };

  // Shade Generator Handlers
  const handleBaseHexChange = (val) => {
    setBaseHexInput(val);
    if (isValidHex(val)) {
      setBaseHex(normalizeHex(val));
    }
  };

  const handleRandomBase = () => {
    const randomHex =
      '#' +
      Math.floor(Math.random() * 0xffffff)
        .toString(16)
        .padStart(6, '0')
        .toUpperCase();
    setBaseHex(randomHex);
    setBaseHexInput(randomHex);
  };

  const cssVarsExport = useMemo(
    () =>
      [
        `/* Tailwind 50–950 Scale for ${baseHex} — DeveloprKit */`,
        ':root {',
        ...shadeScale.map((s) => `  --color-brand-${s.step}: ${s.hex};`),
        '}',
      ].join('\n'),
    [shadeScale, baseHex]
  );

  const tailwindConfigExport = useMemo(
    () =>
      [
        `// tailwind.config.js — theme.extend.colors`,
        'brand: {',
        ...shadeScale.map((s) => `  ${s.step}: '${s.hex}',`),
        '},',
      ].join('\n'),
    [shadeScale]
  );

  const oklchVarsExport = useMemo(
    () =>
      [
        `/* OKLCH 50–950 Scale for ${baseHex} — DeveloprKit */`,
        ':root {',
        ...shadeScale.map((s) => `  --color-brand-${s.step}: ${s.oklch};`),
        '}',
      ].join('\n'),
    [shadeScale, baseHex]
  );

  // Contrast Checker Handlers
  const handleFgInput = (val) => {
    setFgInput(val);
    if (isValidHex(val)) setFgHex(normalizeHex(val));
  };

  const handleBgInput = (val) => {
    setBgInput(val);
    if (isValidHex(val)) setBgHex(normalizeHex(val));
  };

  const handleSwapColors = () => {
    setFgHex(bgHex);
    setFgInput(bgHex);
    setBgHex(fgHex);
    setBgInput(fgHex);
  };

  const handleAutoFixContrast = () => {
    if (contrastRatio >= 4.5) {
      notify('Contrast already passes WCAG AA (4.5:1)!');
      return;
    }
    const fixed = autoFixForegroundForAA(fgHex, bgHex);
    setFgHex(fixed);
    setFgInput(fixed);
    notify(`Adjusted foreground to ${fixed} for WCAG AA contrast.`);
  };

  // Mesh & Pattern Derived Styles & Exports
  const meshGradientCss = useMemo(
    () => buildMeshCssGradient(meshStops, meshSpread),
    [meshStops, meshSpread]
  );

  const patternStyleObj = useMemo(
    () =>
      buildPatternStyles({
        type: patternType,
        color: patternColor,
        bg: patternBg,
        spacing: patternSpacing,
        opacity: patternOpacity,
      }),
    [patternType, patternColor, patternBg, patternSpacing, patternOpacity]
  );

  const activeStudioCss = useMemo(() => {
    if (studioMode === 'mesh') {
      const bgImages = meshNoise
        ? `url("${NOISE_SVG_DATA_URI}"), ${meshGradientCss}`
        : meshGradientCss;
      return [
        '/* Mesh Gradient Background — DeveloprKit */',
        '.hero-surface {',
        `  background-color: ${meshBg};`,
        `  background-image: ${bgImages};`,
        '}',
      ].join('\n');
    }

    const lines = [
      `/* ${patternType} CSS Pattern — DeveloprKit */`,
      '.pattern-surface {',
      `  background-color: ${patternStyleObj.backgroundColor};`,
      `  background-image: ${patternStyleObj.backgroundImage};`,
    ];
    if (patternStyleObj.backgroundSize) {
      lines.push(`  background-size: ${patternStyleObj.backgroundSize};`);
    }
    if (patternStyleObj.maskImage) {
      lines.push(`  -webkit-mask-image: ${patternStyleObj.WebkitMaskImage};`);
      lines.push(`  mask-image: ${patternStyleObj.maskImage};`);
    }
    lines.push('}');
    return lines.join('\n');
  }, [studioMode, meshBg, meshGradientCss, meshNoise, patternType, patternStyleObj]);

  const activeStudioJsx = useMemo(() => {
    if (studioMode === 'mesh') {
      const bgImages = meshNoise
        ? `url("${NOISE_SVG_DATA_URI}"), ${meshGradientCss}`
        : meshGradientCss;
      return [
        '<div',
        '  className="relative overflow-hidden rounded-2xl p-10"',
        '  style={{',
        `    backgroundColor: '${meshBg}',`,
        `    backgroundImage: '${bgImages}',`,
        '  }}',
        '>',
        '  {/* Your hero content */}',
        '</div>',
      ].join('\n');
    }

    const styleEntries = [
      `    backgroundColor: '${patternStyleObj.backgroundColor}',`,
      `    backgroundImage: '${patternStyleObj.backgroundImage}',`,
    ];
    if (patternStyleObj.backgroundSize) {
      styleEntries.push(`    backgroundSize: '${patternStyleObj.backgroundSize}',`);
    }
    if (patternStyleObj.maskImage) {
      styleEntries.push(`    WebkitMaskImage: '${patternStyleObj.WebkitMaskImage}',`);
      styleEntries.push(`    maskImage: '${patternStyleObj.maskImage}',`);
    }

    return [
      '<div',
      '  className="relative overflow-hidden rounded-2xl p-10"',
      '  style={{',
      ...styleEntries,
      '  }}',
      '>',
      '  {/* Your section content */}',
      '</div>',
    ].join('\n');
  }, [studioMode, meshBg, meshGradientCss, meshNoise, patternStyleObj]);

  const activeStudioSvg = useMemo(() => {
    if (studioMode === 'mesh') {
      return buildMeshSvg({
        bg: meshBg,
        stops: meshStops,
        spread: meshSpread,
        noise: meshNoise,
      });
    }
    return buildPatternSvg({
      type: patternType,
      color: patternColor,
      bg: patternBg,
      spacing: patternSpacing,
      opacity: patternOpacity,
    });
  }, [
    studioMode,
    meshBg,
    meshStops,
    meshSpread,
    meshNoise,
    patternType,
    patternColor,
    patternBg,
    patternSpacing,
    patternOpacity,
  ]);

  const handleApplyMeshPreset = (preset) => {
    setMeshBg(preset.bg);
    setMeshStops(preset.stops);
  };

  const handleRandomizeMesh = () => {
    const randHex = () =>
      '#' +
      Math.floor(Math.random() * 0xffffff)
        .toString(16)
        .padStart(6, '0')
        .toUpperCase();
    const isDarkCanvas = Math.random() > 0.35;
    setMeshBg(isDarkCanvas ? '#09090B' : '#FAF8F5');
    setMeshStops([
      { hex: randHex(), x: 15 + Math.round(Math.random() * 20), y: 15 + Math.round(Math.random() * 20) },
      { hex: randHex(), x: 65 + Math.round(Math.random() * 25), y: 15 + Math.round(Math.random() * 25) },
      { hex: randHex(), x: 60 + Math.round(Math.random() * 28), y: 65 + Math.round(Math.random() * 22) },
      { hex: randHex(), x: 15 + Math.round(Math.random() * 25), y: 65 + Math.round(Math.random() * 22) },
    ]);
  };

  // Wave Divider Derived Paths & Exports
  const wavePaths = useMemo(
    () =>
      buildWavePaths({
        layers: waveLayers,
        peaks: wavePeaks,
        amplitude: waveAmplitude,
        seed: waveSeed,
        flip: waveFlip,
      }),
    [waveLayers, wavePeaks, waveAmplitude, waveSeed, waveFlip]
  );

  const waveSvgExport = useMemo(() => {
    const pathsXml = wavePaths
      .map(
        (p) =>
          `  <path d="${p.d}" fill="${waveColor}" fill-opacity="${p.opacity}" />`
      )
      .join('\n');
    return [
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 240" preserveAspectRatio="none">',
      pathsXml,
      '</svg>',
    ].join('\n');
  }, [wavePaths, waveColor]);

  const waveJsxExport = useMemo(() => {
    const pathsJsx = wavePaths
      .map(
        (p) =>
          `      <path d="${p.d}" fill="${waveColor}" fillOpacity={${p.opacity}} />`
      )
      .join('\n');
    return [
      'export function WaveDivider({ className = "w-full h-24 block" }) {',
      '  return (',
      '    <svg',
      '      xmlns="http://www.w3.org/2000/svg"',
      '      viewBox="0 0 1440 240"',
      '      preserveAspectRatio="none"',
      '      className={className}',
      '    >',
      pathsJsx,
      '    </svg>',
      '  );',
      '}',
    ].join('\n');
  }, [wavePaths, waveColor]);

  const downloadSvgFile = (svgString, filename) => {
    const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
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

  return (
    <div className="mt-5 space-y-5">
      {/* --------------------------------------------------------------------
          Sub-Tool Switcher Header
         -------------------------------------------------------------------- */}
      <div
        className={`flex flex-col gap-3 rounded-xl border bg-zinc-50/60 p-3 transition-all duration-300 sm:p-4 dark:bg-zinc-900/30 ${
          isDeepLinkHighlighted
            ? 'border-sky-500 ring-2 ring-sky-400/50 ring-offset-2 ring-offset-[#FAF8F5] dark:border-sky-400 dark:ring-sky-500/40 dark:ring-offset-zinc-950'
            : 'border-zinc-200 dark:border-zinc-800'
        }`}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-800 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
              <Wrench className="h-4 w-4" />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Color, SVG &amp; UI Design Studio
              </h2>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                8 browser-local UI, color &amp; motion utilities with zero backend calls.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyToolLink}
            className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
            title="Copy direct share link to the active tool"
          >
            {copiedKey === 'tool-share-link' ? (
              <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
            ) : (
              <Link2 className="h-3.5 w-3.5 shrink-0" />
            )}
            <span>{copiedKey === 'tool-share-link' ? 'Copied!' : 'Copy Link'}</span>
          </button>
        </div>

        <div
          role="tablist"
          aria-label="UI and color studio tools"
          className="flex flex-wrap gap-1 rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-950"
        >
          {SUB_TOOLS.map((tool) => (
            <button
              key={tool.id}
              type="button"
              role="tab"
              aria-selected={activeTool === tool.id}
              onClick={() => setActiveTool(tool.id)}
              className={`inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors ${
                activeTool === tool.id
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              {tool.label}
            </button>
          ))}
        </div>
      </div>

      {/* ====================================================================
          TOOL 1: Tailwind 50–950 Shade Generator
         ==================================================================== */}
      {activeTool === 'shades' && (
        <div className="space-y-5">
          {/* Controls Bar */}
          <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-4 lg:flex-row lg:items-center lg:justify-between dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex flex-wrap items-center gap-3">
              {/* Native Color Picker + HEX Text Input */}
              <div className="flex items-center gap-2">
                <label className="relative h-9 w-9 cursor-pointer overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-700">
                  <input
                    type="color"
                    value={baseHex}
                    onChange={(event) =>
                      handleBaseHexChange(event.target.value.toUpperCase())
                    }
                    className="absolute -inset-2 h-14 w-14 cursor-pointer"
                    aria-label="Pick base brand color"
                  />
                </label>

                <input
                  type="text"
                  value={baseHexInput}
                  onChange={(event) => handleBaseHexChange(event.target.value)}
                  maxLength={7}
                  placeholder="#6366F1"
                  className="h-9 w-28 rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-mono text-xs text-zinc-900 focus:border-zinc-400 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-600"
                />
              </div>

              {/* 6 Quick Preset Swatches */}
              <div className="flex items-center gap-1.5">
                {PRESET_COLORS.map((preset) => (
                  <button
                    key={preset.hex}
                    type="button"
                    onClick={() => handleBaseHexChange(preset.hex)}
                    title={`${preset.name} (${preset.hex})`}
                    aria-label={`Use ${preset.name} preset`}
                    className={`h-6 w-6 rounded-full border transition-transform hover:scale-110 ${
                      baseHex === preset.hex
                        ? 'ring-2 ring-zinc-900 ring-offset-2 dark:ring-zinc-100 dark:ring-offset-zinc-950'
                        : 'border-black/15 dark:border-white/15'
                    }`}
                    style={{ backgroundColor: preset.hex }}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={handleRandomBase}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                <Shuffle className="h-3.5 w-3.5" />
                <span>Randomize</span>
              </button>
            </div>

            {/* Export Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  copyText(
                    cssVarsExport,
                    `Copied CSS variables for ${baseHex}.`,
                    'shades-css'
                  )
                }
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                {copiedKey === 'shades-css' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>Copy CSS Vars</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  copyText(
                    tailwindConfigExport,
                    `Copied Tailwind config for ${baseHex}.`,
                    'shades-tw'
                  )
                }
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                {copiedKey === 'shades-tw' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>Copy Tailwind Config</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  copyText(
                    oklchVarsExport,
                    `Copied OKLCH CSS variables for ${baseHex}.`,
                    'shades-oklch'
                  )
                }
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                {copiedKey === 'shades-oklch' ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400 dark:text-emerald-600" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5" />
                )}
                <span>Copy OKLCH Vars</span>
              </button>
            </div>
          </div>

          {/* 11-Step Perceptual Scale Grid */}
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11">
            {shadeScale.map((swatch) => {
              const isCopied = copiedKey === `shade-${swatch.step}`;
              const textInk = getReadableText(swatch.hex);

              return (
                <button
                  key={swatch.step}
                  type="button"
                  onClick={() =>
                    copyText(
                      swatch.hex,
                      `Copied shade ${swatch.step} (${swatch.hex}).`,
                      `shade-${swatch.step}`
                    )
                  }
                  className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white text-left transition-transform hover:-translate-y-0.5 hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-600"
                  title={`Click to copy ${swatch.hex}`}
                >
                  <div
                    className="flex h-24 w-full items-end justify-between p-2.5"
                    style={{ backgroundColor: swatch.hex, color: textInk }}
                  >
                    <span className="font-mono text-xs font-semibold">
                      {swatch.step}
                    </span>
                    <span className="font-mono text-[10px] opacity-0 transition-opacity group-hover:opacity-100">
                      Copy
                    </span>
                  </div>
                  <div className="space-y-0.5 p-2">
                    <div className="font-mono text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                      {isCopied ? 'Copied!' : swatch.hex}
                    </div>
                    <div className="truncate font-mono text-[9px] text-zinc-400 dark:text-zinc-500">
                      {swatch.hsl}
                    </div>
                    <div className="truncate font-mono text-[9px] text-zinc-400 dark:text-zinc-500">
                      {swatch.oklch}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* ====================================================================
          TOOL 2: WCAG 2.1 Contrast Checker
         ==================================================================== */}
      {activeTool === 'contrast' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Column: Pickers, Ratio Score & Pass/Fail Badges */}
          <div className="space-y-4 rounded-xl border border-zinc-200 bg-white p-4 lg:col-span-6 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {/* Foreground Input */}
              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Foreground (Text)
                </label>
                <div className="mt-1.5 flex items-center gap-2">
                  <label className="relative h-9 w-9 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-700">
                    <input
                      type="color"
                      value={fgHex}
                      onChange={(event) =>
                        handleFgInput(event.target.value.toUpperCase())
                      }
                      className="absolute -inset-2 h-14 w-14 cursor-pointer"
                      aria-label="Foreground color picker"
                    />
                  </label>
                  <input
                    type="text"
                    value={fgInput}
                    onChange={(event) => handleFgInput(event.target.value)}
                    maxLength={7}
                    className="h-9 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-mono text-xs text-zinc-900 focus:border-zinc-400 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                </div>
              </div>

              {/* Background Input */}
              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">
                  Background (Surface)
                </label>
                <div className="mt-1.5 flex items-center gap-2">
                  <label className="relative h-9 w-9 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-700">
                    <input
                      type="color"
                      value={bgHex}
                      onChange={(event) =>
                        handleBgInput(event.target.value.toUpperCase())
                      }
                      className="absolute -inset-2 h-14 w-14 cursor-pointer"
                      aria-label="Background color picker"
                    />
                  </label>
                  <input
                    type="text"
                    value={bgInput}
                    onChange={(event) => handleBgInput(event.target.value)}
                    maxLength={7}
                    className="h-9 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-mono text-xs text-zinc-900 focus:border-zinc-400 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSwapColors}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" />
                <span>Swap Colors</span>
              </button>

              <button
                type="button"
                onClick={handleAutoFixContrast}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                <Wand2 className="h-3.5 w-3.5" />
                <span>Auto-Fix Contrast (AA)</span>
              </button>
            </div>

            {/* Contrast Score & WCAG 2.1 Badges */}
            <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  Contrast Ratio
                </span>
                <span className="font-mono text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                  {contrastRatio.toFixed(2)}:1
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                {contrastChecks.map((check) => (
                  <div
                    key={check.label}
                    className={`flex items-center justify-between rounded-lg border px-2.5 py-2 text-xs font-medium ${
                      check.pass
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'border-rose-200 bg-rose-50 text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300'
                    }`}
                  >
                    <span>{check.label}</span>
                    {check.pass ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5 shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Live UI Preview Card */}
          <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 lg:col-span-6 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Live Accessibility Preview
            </div>

            <div
              className="mt-3 flex flex-1 flex-col justify-between rounded-xl border p-6 transition-colors"
              style={{
                backgroundColor: bgHex,
                color: fgHex,
                borderColor: 'rgba(128, 128, 128, 0.25)',
              }}
            >
              <div>
                <span
                  className="inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-medium"
                  style={{ borderColor: fgHex }}
                >
                  WCAG 2.1 Preview
                </span>

                <h3 className="mt-3 text-xl font-bold tracking-tight">
                  Readable interfaces build lasting trust.
                </h3>

                <p className="mt-2 text-sm leading-relaxed opacity-90">
                  Good contrast makes body copy effortless to scan in bright daylight and calm in dark mode. Adjust either color on the left or click Auto-Fix to snap to AA compliance.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span
                  className="inline-flex items-center rounded-lg px-4 py-2 text-xs font-semibold"
                  style={{
                    backgroundColor: fgHex,
                    color: bgHex,
                  }}
                >
                  Primary Button
                </span>
                <span className="font-mono text-xs opacity-75">
                  {fgHex} on {bgHex}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          TOOL 3: Mesh Gradient & 16 CSS Patterns Studio
         ==================================================================== */}
      {activeTool === 'mesh' && (
        <div className="space-y-4">
          {/* Top Sub-Mode Switch: Pattern Craft (16) | Mesh Gradient + Noise | Custom Grid */}
          <div className="inline-flex flex-wrap rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
            <button
              type="button"
              onClick={() => setStudioMode('presets')}
              className={`inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors ${
                studioMode === 'presets'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              CSS Patterns (16)
            </button>
            <button
              type="button"
              onClick={() => setStudioMode('mesh')}
              className={`inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors ${
                studioMode === 'mesh'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              Mesh Gradient + Noise
            </button>
            <button
              type="button"
              onClick={() => setStudioMode('pattern')}
              className={`inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors ${
                studioMode === 'pattern'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              Custom Grid Builder
            </button>
          </div>

          {studioMode === 'presets' ? (
            <Suspense
              fallback={
                <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                  Loading CSS Patterns gallery...
                </div>
              }
            >
              <CssPatternsGallery copyText={copyText} copiedKey={copiedKey} />
            </Suspense>
          ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="space-y-4 rounded-xl border border-zinc-200 bg-white p-4 lg:col-span-5 dark:border-zinc-800 dark:bg-zinc-950">

            {studioMode === 'mesh' ? (
              <>
                {/* 5 One-Click Presets + Randomize */}
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                      Presets
                    </span>
                    <button
                      type="button"
                      onClick={handleRandomizeMesh}
                      className="inline-flex items-center gap-1 rounded-md border border-zinc-200 px-2 py-1 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
                    >
                      <Shuffle className="h-3 w-3" />
                      <span>Randomize</span>
                    </button>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {MESH_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleApplyMeshPreset(preset)}
                        className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50/70 px-2.5 py-1 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700"
                      >
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: preset.stops[0].hex }}
                        />
                        <span>{preset.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Base Background + 4 Radial Stops */}
                <div className="grid grid-cols-2 gap-2.5">
                  <label className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50/60 px-2.5 py-1.5 dark:border-zinc-800 dark:bg-zinc-900/50">
                    <input
                      type="color"
                      value={meshBg}
                      onChange={(e) => setMeshBg(e.target.value.toUpperCase())}
                      className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                    />
                    <div className="min-w-0">
                      <div className="text-[10px] text-zinc-500">Base</div>
                      <div className="font-mono text-[11px] font-semibold">
                        {meshBg}
                      </div>
                    </div>
                  </label>

                  {meshStops.map((stop, idx) => (
                    <label
                      key={idx}
                      className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50/60 px-2.5 py-1.5 dark:border-zinc-800 dark:bg-zinc-900/50"
                    >
                      <input
                        type="color"
                        value={stop.hex}
                        onChange={(e) => {
                          const next = e.target.value.toUpperCase();
                          setMeshStops((prev) =>
                            prev.map((s, i) =>
                              i === idx ? { ...s, hex: next } : s
                            )
                          );
                        }}
                        className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                      />
                      <div className="min-w-0">
                        <div className="text-[10px] text-zinc-500">
                          Stop {idx + 1}
                        </div>
                        <div className="font-mono text-[11px] font-semibold">
                          {stop.hex}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>

                {/* Blur/Spread Slider & Noise Overlay Toggle */}
                <div className="space-y-3 border-t border-zinc-100 pt-3 dark:border-zinc-900">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-600 dark:text-zinc-400">
                        Blur / Spread
                      </span>
                      <span className="font-mono font-semibold">
                        {meshSpread}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={45}
                      max={90}
                      value={meshSpread}
                      onChange={(e) => setMeshSpread(Number(e.target.value))}
                      className="mt-1.5 w-full accent-zinc-900 dark:accent-zinc-100"
                    />
                  </div>

                  <label className="flex cursor-pointer items-center justify-between rounded-lg border border-zinc-200 px-3 py-2 text-xs dark:border-zinc-800">
                    <span className="font-medium text-zinc-700 dark:text-zinc-300">
                      SVG Grain / Noise Overlay
                    </span>
                    <input
                      type="checkbox"
                      checked={meshNoise}
                      onChange={(e) => setMeshNoise(e.target.checked)}
                      className="h-4 w-4 accent-zinc-900 dark:accent-zinc-100"
                    />
                  </label>
                </div>
              </>
            ) : (
              /* Mode B Controls: CSS Grid & Dot Patterns */
              <>
                <div>
                  <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                    Pattern Style
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    {PATTERN_TYPES.map((pt) => (
                      <button
                        key={pt.id}
                        type="button"
                        onClick={() => setPatternType(pt.id)}
                        className={`rounded-lg border px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                          patternType === pt.id
                            ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                            : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900'
                        }`}
                      >
                        {pt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <label className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50/60 px-2.5 py-1.5 dark:border-zinc-800 dark:bg-zinc-900/50">
                    <input
                      type="color"
                      value={patternColor}
                      onChange={(e) =>
                        setPatternColor(e.target.value.toUpperCase())
                      }
                      className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                    />
                    <div className="min-w-0">
                      <div className="text-[10px] text-zinc-500">Pattern</div>
                      <div className="font-mono text-[11px] font-semibold">
                        {patternColor}
                      </div>
                    </div>
                  </label>

                  <label className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50/60 px-2.5 py-1.5 dark:border-zinc-800 dark:bg-zinc-900/50">
                    <input
                      type="color"
                      value={patternBg}
                      onChange={(e) =>
                        setPatternBg(e.target.value.toUpperCase())
                      }
                      className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                    />
                    <div className="min-w-0">
                      <div className="text-[10px] text-zinc-500">
                        Background
                      </div>
                      <div className="font-mono text-[11px] font-semibold">
                        {patternBg}
                      </div>
                    </div>
                  </label>
                </div>

                <div className="space-y-3 border-t border-zinc-100 pt-3 dark:border-zinc-900">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-600 dark:text-zinc-400">
                        Grid Spacing
                      </span>
                      <span className="font-mono font-semibold">
                        {patternSpacing}px
                      </span>
                    </div>
                    <input
                      type="range"
                      min={12}
                      max={48}
                      step={2}
                      value={patternSpacing}
                      onChange={(e) => setPatternSpacing(Number(e.target.value))}
                      className="mt-1.5 w-full accent-zinc-900 dark:accent-zinc-100"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-zinc-600 dark:text-zinc-400">
                        Pattern Opacity
                      </span>
                      <span className="font-mono font-semibold">
                        {patternOpacity}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={100}
                      step={5}
                      value={patternOpacity}
                      onChange={(e) => setPatternOpacity(Number(e.target.value))}
                      className="mt-1.5 w-full accent-zinc-900 dark:accent-zinc-100"
                    />
                  </div>
                </div>
              </>
            )}

            {/* Studio Export Actions */}
            <div className="grid grid-cols-3 gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-900">
              <button
                type="button"
                onClick={() =>
                  copyText(
                    activeStudioCss,
                    'Copied background CSS to clipboard.',
                    'studio-css'
                  )
                }
                className="inline-flex h-8 items-center justify-center gap-1 rounded-lg border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                {copiedKey === 'studio-css' ? (
                  <Check className="h-3 w-3 text-emerald-500" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                <span>Copy CSS</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  copyText(
                    activeStudioJsx,
                    'Copied Tailwind JSX wrapper.',
                    'studio-jsx'
                  )
                }
                className="inline-flex h-8 items-center justify-center gap-1 rounded-lg border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                {copiedKey === 'studio-jsx' ? (
                  <Check className="h-3 w-3 text-emerald-500" />
                ) : (
                  <Code2 className="h-3 w-3" />
                )}
                <span>Copy JSX</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  downloadSvgFile(
                    activeStudioSvg,
                    `developrkit-${studioMode}.svg`
                  )
                }
                className="inline-flex h-8 items-center justify-center gap-1 rounded-lg bg-zinc-900 px-2 text-[11px] font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                <Download className="h-3 w-3" />
                <span>.svg</span>
              </button>
            </div>
          </div>

          {/* Right Preview Canvas */}
          <div className="flex flex-col rounded-xl border border-zinc-200 bg-white p-4 lg:col-span-7 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                Live Hero Preview Canvas
              </span>
              <button
                type="button"
                onClick={() => setIsStudioFullscreen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                <Maximize2 className="h-3 w-3" />
                <span>Preview Fullscreen</span>
              </button>
            </div>

            <div
              className="relative mt-3 flex min-h-[300px] flex-1 items-center justify-center overflow-hidden rounded-xl border border-zinc-200 p-8 text-center dark:border-zinc-800"
              style={
                studioMode === 'mesh'
                  ? {
                      backgroundColor: meshBg,
                      backgroundImage: meshNoise
                        ? `url("${NOISE_SVG_DATA_URI}"), ${meshGradientCss}`
                        : meshGradientCss,
                      color: getReadableText(meshBg),
                    }
                  : {
                      ...patternStyleObj,
                      color: getReadableText(patternBg),
                    }
              }
            >
              <div className="relative z-10 max-w-md">
                <span className="inline-flex items-center rounded-full border border-current/20 bg-black/10 px-3 py-1 text-[11px] font-medium backdrop-blur-md">
                  DeveloprKit Studio
                </span>
                <h3 className="mt-3 text-2xl font-bold tracking-tight">
                  Atmosphere without heavy images.
                </h3>
                <p className="mt-2 text-xs leading-relaxed opacity-85">
                  Pure CSS and crisp vector backgrounds generated directly in your browser.
                </p>
              </div>
            </div>
          </div>
        </div>
          )}
        </div>
      )}

      {/* ====================================================================
          TOOL 4: SVG Wave & Section Divider Generator
         ==================================================================== */}
      {activeTool === 'waves' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Wave Controls */}
          <div className="space-y-4 rounded-xl border border-zinc-200 bg-white p-4 lg:col-span-5 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="grid grid-cols-2 gap-2.5">
              <label className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50/60 px-2.5 py-1.5 dark:border-zinc-800 dark:bg-zinc-900/50">
                <input
                  type="color"
                  value={waveColor}
                  onChange={(e) => setWaveColor(e.target.value.toUpperCase())}
                  className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                />
                <div className="min-w-0">
                  <div className="text-[10px] text-zinc-500">Wave</div>
                  <div className="font-mono text-[11px] font-semibold">
                    {waveColor}
                  </div>
                </div>
              </label>

              <label className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50/60 px-2.5 py-1.5 dark:border-zinc-800 dark:bg-zinc-900/50">
                <input
                  type="color"
                  value={waveBg}
                  onChange={(e) => setWaveBg(e.target.value.toUpperCase())}
                  className="h-6 w-6 cursor-pointer rounded border-0 bg-transparent p-0"
                />
                <div className="min-w-0">
                  <div className="text-[10px] text-zinc-500">Section BG</div>
                  <div className="font-mono text-[11px] font-semibold">
                    {waveBg}
                  </div>
                </div>
              </label>
            </div>

            {/* Layers (1-3) & Flip Top/Bottom */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <span className="text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
                  Layers
                </span>
                <div className="mt-1.5 grid grid-cols-3 gap-1 rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900">
                  {[1, 2, 3].map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setWaveLayers(count)}
                      className={`rounded-md py-1 font-mono text-xs font-medium transition-colors ${
                        waveLayers === count
                          ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                          : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400'
                      }`}
                    >
                      {count}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
                  Position
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setWaveFlip((prev) => (prev === 'bottom' ? 'top' : 'bottom'))
                  }
                  className="mt-1.5 inline-flex h-[30px] w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                >
                  <ArrowUpDown className="h-3.5 w-3.5" />
                  <span>{waveFlip === 'bottom' ? 'Bottom' : 'Top'}</span>
                </button>
              </div>
            </div>

            {/* Peaks & Amplitude Sliders */}
            <div className="space-y-3 border-t border-zinc-100 pt-3 dark:border-zinc-900">
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-600 dark:text-zinc-400">
                    Complexity / Peaks
                  </span>
                  <span className="font-mono font-semibold">{wavePeaks}</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={8}
                  value={wavePeaks}
                  onChange={(e) => setWavePeaks(Number(e.target.value))}
                  className="mt-1.5 w-full accent-zinc-900 dark:accent-zinc-100"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-zinc-600 dark:text-zinc-400">
                    Height / Amplitude
                  </span>
                  <span className="font-mono font-semibold">
                    {waveAmplitude}px
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={105}
                  value={waveAmplitude}
                  onChange={(e) => setWaveAmplitude(Number(e.target.value))}
                  className="mt-1.5 w-full accent-zinc-900 dark:accent-zinc-100"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setWaveSeed((prev) => prev + 1.37)}
              className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Randomize Wave</span>
            </button>

            {/* Wave Export Actions */}
            <div className="grid grid-cols-3 gap-2 border-t border-zinc-100 pt-3 dark:border-zinc-900">
              <button
                type="button"
                onClick={() =>
                  copyText(
                    waveSvgExport,
                    'Copied SVG wave divider.',
                    'wave-svg'
                  )
                }
                className="inline-flex h-8 items-center justify-center gap-1 rounded-lg border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                {copiedKey === 'wave-svg' ? (
                  <Check className="h-3 w-3 text-emerald-500" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                <span>Copy SVG</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  copyText(
                    waveJsxExport,
                    'Copied React JSX WaveDivider component.',
                    'wave-jsx'
                  )
                }
                className="inline-flex h-8 items-center justify-center gap-1 rounded-lg border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                {copiedKey === 'wave-jsx' ? (
                  <Check className="h-3 w-3 text-emerald-500" />
                ) : (
                  <Code2 className="h-3 w-3" />
                )}
                <span>Copy JSX</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  downloadSvgFile(waveSvgExport, 'developrkit-wave-divider.svg')
                }
                className="inline-flex h-8 items-center justify-center gap-1 rounded-lg bg-zinc-900 px-2 text-[11px] font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                <Download className="h-3 w-3" />
                <span>.svg</span>
              </button>
            </div>
          </div>

          {/* Right Sample Section + Live Wave Preview */}
          <div className="flex flex-col rounded-xl border border-zinc-200 bg-white p-4 lg:col-span-7 dark:border-zinc-800 dark:bg-zinc-950">
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
              Live Section Divider Preview
            </span>

            <div
              className="mt-3 flex flex-1 flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800"
              style={{ backgroundColor: waveBg, color: getReadableText(waveBg) }}
            >
              {waveFlip === 'top' && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 1440 240"
                  preserveAspectRatio="none"
                  className="block h-24 w-full"
                >
                  {wavePaths.map((p, idx) => (
                    <path
                      key={idx}
                      d={p.d}
                      fill={waveColor}
                      fillOpacity={p.opacity}
                    />
                  ))}
                </svg>
              )}

              <div className="p-8 text-center">
                <span className="rounded-full border border-current/25 px-2.5 py-0.5 text-[10px] font-medium opacity-80">
                  Sample Section
                </span>
                <h3 className="mt-3 text-xl font-bold tracking-tight">
                  Smooth transitions between bands.
                </h3>
                <p className="mx-auto mt-1.5 max-w-sm text-xs opacity-75">
                  Adjust layers, peaks, amplitude, or flip top/bottom to match any landing page.
                </p>
              </div>

              {waveFlip === 'bottom' && (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 1440 240"
                  preserveAspectRatio="none"
                  className="block h-24 w-full"
                >
                  {wavePaths.map((p, idx) => (
                    <path
                      key={idx}
                      d={p.d}
                      fill={waveColor}
                      fillOpacity={p.opacity}
                    />
                  ))}
                </svg>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          TOOLS 5–6: Browser-Local UI Motion & Fluid Typography Utilities
         ==================================================================== */}
      {['clamp', 'bezier'].includes(activeTool) && (
        <Suspense
          fallback={
            <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
              Loading tool...
            </div>
          }
        >
          <DevUtilities
            activeTool={activeTool}
            copyText={copyText}
            copiedKey={copiedKey}
            notify={notify}
          />
        </Suspense>
      )}

      {/* ====================================================================
          TOOL 10: OG Image (1200x630) & Favicon Maker
         ==================================================================== */}
      {activeTool === 'og' && (
        <Suspense
          fallback={
            <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
              Loading OG &amp; Favicon studio...
            </div>
          }
        >
          <OgFaviconMaker
            copyText={copyText}
            copiedKey={copiedKey}
            notify={notify}
            initialMode={ogModeSeed}
          />
        </Suspense>
      )}

      {/* ====================================================================
          TOOL 11: Mock Data & SVG Avatar Studio
         ==================================================================== */}
      {activeTool === 'mocks' && (
        <Suspense
          fallback={
            <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
              Loading Mock Data &amp; Avatar studio...
            </div>
          }
        >
          <MockDataStudio copyText={copyText} copiedKey={copiedKey} />
        </Suspense>
      )}

      {/* --------------------------------------------------------------------
          Fullscreen Hero Preview Modal for Mesh / Pattern Studio
         -------------------------------------------------------------------- */}
      {isStudioFullscreen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
          style={
            studioMode === 'mesh'
              ? {
                  backgroundColor: meshBg,
                  backgroundImage: meshNoise
                    ? `url("${NOISE_SVG_DATA_URI}"), ${meshGradientCss}`
                    : meshGradientCss,
                  color: getReadableText(meshBg),
                }
              : {
                  ...patternStyleObj,
                  color: getReadableText(patternBg),
                }
          }
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen background preview"
        >
          <button
            type="button"
            onClick={() => setIsStudioFullscreen(false)}
            className="fixed right-5 top-5 inline-flex items-center gap-1.5 rounded-lg border border-current/25 bg-black/25 px-3 py-1.5 text-xs font-medium backdrop-blur-md transition-opacity hover:opacity-90"
          >
            <X className="h-4 w-4" />
            <span>Close Preview (Esc)</span>
          </button>

          <div className="max-w-xl text-center">
            <span className="inline-block rounded-full border border-current/25 bg-black/15 px-3 py-1 text-xs font-medium backdrop-blur-md">
              Fullscreen Hero Canvas
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-5xl">
              Ship interfaces that feel alive.
            </h2>
            <p className="mt-4 text-sm leading-relaxed opacity-85 sm:text-base">
              Previewing your live {studioMode === 'mesh' ? 'mesh gradient' : `${patternType} pattern`} behind real headline typography and CTA controls.
            </p>
            <div className="mt-6 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setIsStudioFullscreen(false)}
                className="rounded-lg bg-white px-4 py-2 text-xs font-semibold text-zinc-950 shadow-sm hover:bg-zinc-100"
              >
                Back to Studio
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

