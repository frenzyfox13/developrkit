// ============================================================================
// Browser-Local Frontend & Dev Utilities (Tools 5–9) — DeveloprKit
// Cleanly separated from ToolsGallery.jsx for readability and maintenance.
// Includes:
//   5. CSS clamp() Fluid Calculator (px/rem + live viewport sizing preview)
//   6. Cubic-Bezier Easing Studio (interactive curve SVG + play/loop compare)
//   7. JSON Formatter & JSON -> TypeScript Generator (recursive interfaces)
//   8. Regex Tester (g/i/m flags, 6 presets, live highlights & capture groups)
//   9. JWT Decoder (100% local base64url decode, iat/exp & Active/Expired)
// ============================================================================

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Copy,
  Check,
  Play,
  Square,
  Repeat,
  AlertCircle,
  Sparkles,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  KeyRound,
  Braces,
  Regex as RegexIcon,
  Ruler,
  Spline,
} from 'lucide-react';

// ============================================================================
// Tool 5 Helpers — CSS clamp() Fluid Calculator
// ============================================================================
function trimNum(value, decimals = 4) {
  return Number(value.toFixed(decimals));
}

function buildFluidClamp({ minSize, maxSize, minVp, maxVp, rootSize }) {
  const safeRoot = Math.max(1, Number(rootSize) || 16);
  const safeMinVp = Math.max(1, Number(minVp) || 375);
  const safeMaxVp = Math.max(safeMinVp + 1, Number(maxVp) || 1440);
  const safeMinSize = Number(minSize) || 0;
  const safeMaxSize = Number(maxSize) || 0;

  const minRem = safeMinSize / safeRoot;
  const maxRem = safeMaxSize / safeRoot;
  const minVpRem = safeMinVp / safeRoot;
  const maxVpRem = safeMaxVp / safeRoot;

  const slope = (maxRem - minRem) / (maxVpRem - minVpRem);
  const yIntercept = -minVpRem * slope + minRem;

  const lowerBound = Math.min(minRem, maxRem);
  const upperBound = Math.max(minRem, maxRem);
  const slopeVw = trimNum(slope * 100);
  const interceptRem = trimNum(yIntercept);
  const sign = slopeVw >= 0 ? '+' : '-';
  const preferred = `${interceptRem}rem ${sign} ${Math.abs(slopeVw)}vw`;
  const preferredCompact = `${interceptRem}rem${sign}${Math.abs(slopeVw)}vw`;

  const clampCss = `clamp(${trimNum(lowerBound)}rem, ${preferred}, ${trimNum(upperBound)}rem)`;
  const clampTailwind = `text-[clamp(${trimNum(lowerBound)}rem,${preferredCompact},${trimNum(upperBound)}rem)]`;

  const computeAtViewport = (vp) => {
    const progress = (vp - safeMinVp) / (safeMaxVp - safeMinVp);
    const interpolated = safeMinSize + (safeMaxSize - safeMinSize) * progress;
    const minClamp = Math.min(safeMinSize, safeMaxSize);
    const maxClamp = Math.max(safeMinSize, safeMaxSize);
    return Math.round(Math.max(minClamp, Math.min(maxClamp, interpolated)) * 10) / 10;
  };

  return {
    clampCss,
    clampTailwind,
    mobilePx: computeAtViewport(375),
    tabletPx: computeAtViewport(768),
    desktopPx: computeAtViewport(1440),
    computeAtViewport,
  };
}

// ============================================================================
// Tool 6 Helpers — Cubic-Bezier Easing Studio
// ============================================================================
const BEZIER_PRESETS = [
  { id: 'expo', name: 'Ease Out Expo', values: [0.16, 1, 0.3, 1] },
  { id: 'spring', name: 'Spring Bounce', values: [0.34, 1.56, 0.64, 1] },
  { id: 'material', name: 'Smooth Material', values: [0.4, 0, 0.2, 1] },
  { id: 'snappy', name: 'Snappy UI', values: [0.2, 0.8, 0.2, 1] },
  { id: 'in-out', name: 'Ease In Out', values: [0.45, 0, 0.55, 1] },
  { id: 'linear', name: 'Linear', values: [0, 0, 1, 1] },
];

// ============================================================================
// Tool 7 Helpers — JSON Formatter & JSON -> TypeScript Generator
// ============================================================================
const SAMPLE_JSON = JSON.stringify(
  {
    id: 'usr_9821',
    name: 'Avery Chen',
    verified: true,
    plan: 'pro',
    metrics: {
      projects: 14,
      monthlyViews: 48200,
    },
    tags: ['design-systems', 'tailwind', 'react'],
    deployments: [
      { region: 'iad1', latencyMs: 24, active: true },
      { region: 'fra1', latencyMs: 41, active: false },
    ],
  },
  null,
  2
);

function sortJsonKeysDeep(value) {
  if (Array.isArray(value)) {
    return value.map(sortJsonKeysDeep);
  }
  if (value !== null && typeof value === 'object') {
    const sorted = {};
    Object.keys(value)
      .sort((a, b) => a.localeCompare(b))
      .forEach((key) => {
        sorted[key] = sortJsonKeysDeep(value[key]);
      });
    return sorted;
  }
  return value;
}

function toPascalCase(rawKey) {
  const cleaned = String(rawKey)
    .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase())
    .replace(/[^a-zA-Z0-9]/g, '');
  if (!cleaned) return 'Item';
  const capitalized = cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
  return /^\d/.test(capitalized) ? `N${capitalized}` : capitalized;
}

function formatTsPropKey(key) {
  return /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(key) ? key : JSON.stringify(key);
}

function jsonToTypeScript(parsed) {
  const interfaces = [];
  const usedNames = new Set();

  const reserveName = (candidate) => {
    let name = candidate;
    let suffix = 2;
    while (usedNames.has(name)) {
      name = `${candidate}${suffix}`;
      suffix += 1;
    }
    usedNames.add(name);
    return name;
  };

  const inferType = (val, hintName) => {
    if (val === null) return 'null';
    if (Array.isArray(val)) {
      if (val.length === 0) return 'unknown[]';
      const itemHint = hintName.endsWith('s')
        ? hintName.slice(0, -1) || `${hintName}Item`
        : `${hintName}Item`;

      // Check if array contains plain objects; merge keys cleanly if so
      const plainObjects = val.filter(
        (item) => item !== null && typeof item === 'object' && !Array.isArray(item)
      );
      if (plainObjects.length === val.length) {
        const merged = {};
        const keyCounts = {};
        plainObjects.forEach((obj) => {
          Object.entries(obj).forEach(([k, v]) => {
            keyCounts[k] = (keyCounts[k] || 0) + 1;
            if (merged[k] === undefined || merged[k] === null) {
              merged[k] = v;
            }
          });
        });
        const ifaceName = buildObjectInterface(
          merged,
          toPascalCase(itemHint),
          keyCounts,
          plainObjects.length
        );
        return `${ifaceName}[]`;
      }

      const memberTypes = Array.from(
        new Set(val.map((item) => inferType(item, itemHint)))
      );
      return memberTypes.length === 1
        ? `${memberTypes[0]}[]`
        : `(${memberTypes.join(' | ')})[]`;
    }
    if (typeof val === 'object') {
      return buildObjectInterface(val, toPascalCase(hintName));
    }
    if (typeof val === 'string') return 'string';
    if (typeof val === 'number') return 'number';
    if (typeof val === 'boolean') return 'boolean';
    return 'unknown';
  };

  const buildObjectInterface = (
    obj,
    desiredName,
    keyCounts = null,
    totalObjects = 1
  ) => {
    const ifaceName = reserveName(desiredName);
    const entries = Object.entries(obj);
    const lines = [`export interface ${ifaceName} {`];
    entries.forEach(([key, val]) => {
      const isOptional =
        keyCounts && keyCounts[key] < totalObjects ? '?' : '';
      const tsType = inferType(val, key);
      lines.push(`  ${formatTsPropKey(key)}${isOptional}: ${tsType};`);
    });
    lines.push('}');
    interfaces.push(lines.join('\n'));
    return ifaceName;
  };

  if (
    parsed !== null &&
    typeof parsed === 'object' &&
    !Array.isArray(parsed)
  ) {
    buildObjectInterface(parsed, 'Root');
    return interfaces.slice().reverse().join('\n\n');
  }

  const rootType = inferType(parsed, 'Root');
  const head = `export type Root = ${rootType};`;
  return interfaces.length > 0
    ? `${head}\n\n${interfaces.slice().reverse().join('\n\n')}`
    : head;
}

// ============================================================================
// Tool 8 Helpers — Regex Tester Presets & Match Extractor
// ============================================================================
const REGEX_PRESETS = [
  {
    id: 'email',
    label: 'Email',
    pattern: '([a-zA-Z0-9._%+-]+)@([a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})',
    flags: 'g',
    sample: 'Reach design@developrkit.dev or support@acme-ui.co.uk for updates.',
  },
  {
    id: 'url',
    label: 'URL',
    pattern: 'https?:\\/\\/([\\w.-]+)(?:\\/[^\\s]*)?',
    flags: 'g',
    sample: 'Docs: https://developrkit.dev/tools and CDN https://cdn.jsdelivr.net/npm/lucide.',
  },
  {
    id: 'hex',
    label: 'Hex Color',
    pattern: '#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})\\b',
    flags: 'g',
    sample: 'Primary #6366F1, accent #10B981, and dark ink #09090B or #FFF.',
  },
  {
    id: 'slug',
    label: 'Slug',
    pattern: '\\b[a-z0-9]+(?:-[a-z0-9]+)+\\b',
    flags: 'g',
    sample: 'Valid route slugs: color-palettes, cubic-bezier-studio, and design-tokens-v2.',
  },
  {
    id: 'ipv4',
    label: 'IPv4',
    pattern: '\\b((?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\.){3}(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)\\b',
    flags: 'g',
    sample: 'Gateways: 192.168.1.1, 10.0.0.24 (ignore 999.10.1.1 invalid).',
  },
  {
    id: 'iso-date',
    label: 'ISO Date',
    pattern: '(\\d{4})-(\\d{2})-(\\d{2})',
    flags: 'g',
    sample: 'Released on 2026-12-08, updated 2026-12-09 with Tools Studio.',
  },
];

// ============================================================================
// Tool 9 Helpers — Base64URL JWT Decoder
// ============================================================================
function decodeBase64UrlJson(segment) {
  const normalized = segment.replace(/-/g, '+').replace(/_/g, '/');
  const padded = normalized.padEnd(
    normalized.length + ((4 - (normalized.length % 4)) % 4),
    '='
  );
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  const decoded = new TextDecoder().decode(bytes);
  return JSON.parse(decoded);
}

function encodeBase64UrlJson(obj) {
  const json = JSON.stringify(obj);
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

function createFreshSampleJwt() {
  const nowSec = Math.floor(Date.now() / 1000);
  const header = encodeBase64UrlJson({ alg: 'HS256', typ: 'JWT' });
  const payload = encodeBase64UrlJson({
    sub: 'usr_developrkit_01',
    name: 'Devon Brooks',
    role: 'designer',
    plan: 'open-source',
    iat: nowSec - 3600,
    exp: nowSec + 86400 * 7,
  });
  return `${header}.${payload}.sample_local_signature_preview`;
}

function formatUnixTimestamp(sec) {
  if (typeof sec !== 'number' || Number.isNaN(sec)) return null;
  const date = new Date(sec * 1000);
  return date.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

// ============================================================================
// Main Exported Component
// ============================================================================
export default function DevUtilities({
  activeTool,
  copyText,
  copiedKey,
  notify,
}) {
  // --------------------------------------------------------------------------
  // Tool 5 State: CSS clamp() Fluid Calculator
  // --------------------------------------------------------------------------
  const [minSize, setMinSize] = useState(18);
  const [maxSize, setMaxSize] = useState(48);
  const [minVp, setMinVp] = useState(375);
  const [maxVp, setMaxVp] = useState(1440);
  const [rootSize, setRootSize] = useState(16);
  const [clampPreviewVp, setClampPreviewVp] = useState('desktop'); // 'mobile' | 'tablet' | 'desktop' | 'live'

  const clampResult = useMemo(
    () => buildFluidClamp({ minSize, maxSize, minVp, maxVp, rootSize }),
    [minSize, maxSize, minVp, maxVp, rootSize]
  );

  // --------------------------------------------------------------------------
  // Tool 6 State: Cubic-Bezier Easing Studio
  // --------------------------------------------------------------------------
  const [bezier, setBezier] = useState([0.16, 1, 0.3, 1]);
  const [bezierDuration, setBezierDuration] = useState(750);
  const [animProgress, setAnimProgress] = useState(false);
  const [isLooping, setIsLooping] = useState(false);
  const [draggingHandle, setDraggingHandle] = useState(null); // null | 'p1' | 'p2'
  const bezierSvgRef = useRef(null);

  useEffect(() => {
    if (!isLooping) return undefined;
    setAnimProgress((prev) => !prev);
    const interval = setInterval(() => {
      setAnimProgress((prev) => !prev);
    }, bezierDuration + 450);
    return () => clearInterval(interval);
  }, [isLooping, bezierDuration]);

  const bezierString = useMemo(
    () =>
      `cubic-bezier(${bezier
        .map((n) => Number(n.toFixed(2)))
        .join(', ')})`,
    [bezier]
  );

  const bezierCssExport = `transition-timing-function: ${bezierString};`;
  const bezierTailwindExport = `ease-[cubic-bezier(${bezier
    .map((n) => Number(n.toFixed(2)))
    .join(',')})]`;

  const updateBezierFromPointer = (clientX, clientY, handleKey) => {
    const svg = bezierSvgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    // SVG viewBox is -20 -60 240 320, inner unit box is (0,0)->(200,200)
    const svgX = ((clientX - rect.left) / rect.width) * 240 - 20;
    const svgY = ((clientY - rect.top) / rect.height) * 320 - 60;
    const nx = Math.max(0, Math.min(1, svgX / 200));
    const ny = Math.max(-0.5, Math.min(1.5, 1 - svgY / 200));

    setBezier((prev) => {
      const next = [...prev];
      if (handleKey === 'p1') {
        next[0] = Number(nx.toFixed(2));
        next[1] = Number(ny.toFixed(2));
      } else {
        next[2] = Number(nx.toFixed(2));
        next[3] = Number(ny.toFixed(2));
      }
      return next;
    });
  };

  useEffect(() => {
    if (!draggingHandle) return undefined;
    const handleMove = (event) => {
      updateBezierFromPointer(event.clientX, event.clientY, draggingHandle);
    };
    const handleUp = () => setDraggingHandle(null);
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
  }, [draggingHandle]);

  const triggerPlayOnce = () => {
    setIsLooping(false);
    setAnimProgress((prev) => !prev);
  };

  // --------------------------------------------------------------------------
  // Tool 7 State: JSON Formatter & JSON -> TypeScript
  // --------------------------------------------------------------------------
  const [jsonInput, setJsonInput] = useState(SAMPLE_JSON);
  const [jsonMode, setJsonMode] = useState('format'); // 'format' | 'minify' | 'sort' | 'ts'

  const jsonParsed = useMemo(() => {
    if (!jsonInput.trim()) {
      return { ok: false, error: 'Paste JSON above to format or generate TypeScript.' };
    }
    try {
      const data = JSON.parse(jsonInput);
      return { ok: true, data };
    } catch (err) {
      return { ok: false, error: err?.message || 'Invalid JSON syntax.' };
    }
  }, [jsonInput]);

  const jsonOutput = useMemo(() => {
    if (!jsonParsed.ok) return '';
    if (jsonMode === 'minify') return JSON.stringify(jsonParsed.data);
    if (jsonMode === 'sort') {
      return JSON.stringify(sortJsonKeysDeep(jsonParsed.data), null, 2);
    }
    if (jsonMode === 'ts') return jsonToTypeScript(jsonParsed.data);
    return JSON.stringify(jsonParsed.data, null, 2);
  }, [jsonParsed, jsonMode]);

  // --------------------------------------------------------------------------
  // Tool 8 State: Regex Tester
  // --------------------------------------------------------------------------
  const [regexPattern, setRegexPattern] = useState(REGEX_PRESETS[0].pattern);
  const [regexFlags, setRegexFlags] = useState(['g']);
  const [regexText, setRegexText] = useState(REGEX_PRESETS[0].sample);

  const toggleRegexFlag = (flag) => {
    setRegexFlags((prev) =>
      prev.includes(flag) ? prev.filter((f) => f !== flag) : [...prev, flag]
    );
  };

  const regexEvaluation = useMemo(() => {
    if (!regexPattern) {
      return { ok: true, matches: [], segments: [{ text: regexText, isMatch: false }] };
    }
    try {
      const flagString = regexFlags.join('');
      const re = new RegExp(regexPattern, flagString);
      const matches = [];

      if (regexFlags.includes('g')) {
        let match;
        let safety = 0;
        while ((match = re.exec(regexText)) !== null && safety < 500) {
          safety += 1;
          matches.push({
            full: match[0],
            index: match.index,
            end: match.index + match[0].length,
            groups: match.slice(1),
          });
          if (match[0].length === 0) {
            re.lastIndex += 1;
          }
        }
      } else {
        const match = re.exec(regexText);
        if (match) {
          matches.push({
            full: match[0],
            index: match.index,
            end: match.index + match[0].length,
            groups: match.slice(1),
          });
        }
      }

      // Build highlighted text segments safely without dangerouslySetInnerHTML
      const segments = [];
      let cursor = 0;
      matches.forEach((m, idx) => {
        if (m.index > cursor) {
          segments.push({ text: regexText.slice(cursor, m.index), isMatch: false });
        }
        segments.push({
          text: regexText.slice(m.index, m.end),
          isMatch: true,
          matchNumber: idx + 1,
        });
        cursor = m.end;
      });
      if (cursor < regexText.length) {
        segments.push({ text: regexText.slice(cursor), isMatch: false });
      }
      if (segments.length === 0) {
        segments.push({ text: regexText, isMatch: false });
      }

      return { ok: true, matches, segments };
    } catch (err) {
      return {
        ok: false,
        error: err?.message || 'Invalid regular expression.',
        matches: [],
        segments: [{ text: regexText, isMatch: false }],
      };
    }
  }, [regexPattern, regexFlags, regexText]);

  // --------------------------------------------------------------------------
  // Tool 9 State: JWT Decoder
  // --------------------------------------------------------------------------
  const [jwtToken, setJwtToken] = useState(() => createFreshSampleJwt());

  const decodedJwt = useMemo(() => {
    const trimmed = jwtToken.trim();
    if (!trimmed) {
      return { ok: false, error: 'Paste a JWT token (header.payload.signature) to decode locally.' };
    }
    const parts = trimmed.split('.');
    if (parts.length !== 3) {
      return {
        ok: false,
        error: `Expected 3 dot-separated segments (header.payload.signature), found ${parts.length}.`,
      };
    }
    try {
      const header = decodeBase64UrlJson(parts[0]);
      const payload = decodeBase64UrlJson(parts[1]);
      const signature = parts[2];

      const nowSec = Math.floor(Date.now() / 1000);
      const hasExp = typeof payload.exp === 'number';
      const isExpired = hasExp ? payload.exp <= nowSec : false;

      return {
        ok: true,
        header,
        payload,
        signature,
        hasExp,
        isExpired,
        iatReadable: formatUnixTimestamp(payload.iat),
        expReadable: formatUnixTimestamp(payload.exp),
        nbfReadable: formatUnixTimestamp(payload.nbf),
      };
    } catch {
      return {
        ok: false,
        error: 'Could not decode base64url JSON in the header or payload.',
      };
    }
  }, [jwtToken]);

  // ==========================================================================
  // RENDER ACTIVE SUB-TOOL
  // ==========================================================================

  // --------------------------------------------------------------------------
  // TOOL 5: CSS clamp() Fluid Calculator
  // --------------------------------------------------------------------------
  if (activeTool === 'clamp') {
    const samplePx =
      clampPreviewVp === 'mobile'
        ? clampResult.mobilePx
        : clampPreviewVp === 'tablet'
        ? clampResult.tabletPx
        : clampPreviewVp === 'desktop'
        ? clampResult.desktopPx
        : null;

    return (
      <div className="space-y-5">
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Controls Card */}
          <div className="rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-5 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Ruler className="h-4 w-4 text-indigo-500" />
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                  Fluid Size Parameters
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMinSize(18);
                  setMaxSize(48);
                  setMinVp(375);
                  setMaxVp(1440);
                  setRootSize(16);
                }}
                className="text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                Reset Defaults
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              <label className="space-y-1">
                <span className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  Min Size (px)
                </span>
                <input
                  type="number"
                  value={minSize}
                  onChange={(e) => setMinSize(Number(e.target.value))}
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs text-zinc-900 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </label>

              <label className="space-y-1">
                <span className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  Max Size (px)
                </span>
                <input
                  type="number"
                  value={maxSize}
                  onChange={(e) => setMaxSize(Number(e.target.value))}
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs text-zinc-900 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </label>

              <label className="space-y-1">
                <span className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  Min Viewport (px)
                </span>
                <input
                  type="number"
                  value={minVp}
                  onChange={(e) => setMinVp(Number(e.target.value))}
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs text-zinc-900 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </label>

              <label className="space-y-1">
                <span className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  Max Viewport (px)
                </span>
                <input
                  type="number"
                  value={maxVp}
                  onChange={(e) => setMaxVp(Number(e.target.value))}
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs text-zinc-900 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </label>
            </div>

            <div className="mt-3">
              <label className="space-y-1">
                <span className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  Root Font Size (px)
                </span>
                <input
                  type="number"
                  min={8}
                  max={32}
                  value={rootSize}
                  onChange={(e) => setRootSize(Number(e.target.value))}
                  className="w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs text-zinc-900 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </label>
            </div>

            {/* Generated CSS Output & Copy Actions */}
            <div className="mt-5 rounded-lg border border-zinc-200 bg-zinc-50 p-3 dark:border-zinc-800 dark:bg-zinc-900/60">
              <div className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                Computed CSS Value
              </div>
              <code className="mt-1 block break-all font-mono text-xs text-zinc-900 dark:text-zinc-100">
                {clampResult.clampCss}
              </code>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  copyText(
                    `font-size: ${clampResult.clampCss};`,
                    'Copied CSS clamp() rule',
                    'clamp-css'
                  )
                }
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-2 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                {copiedKey === 'clamp-css' ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>Copy CSS clamp(...)</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  copyText(
                    clampResult.clampTailwind,
                    'Copied Tailwind arbitrary text class',
                    'clamp-tw'
                  )
                }
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                {copiedKey === 'clamp-tw' ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>Copy Tailwind</span>
              </button>
            </div>
          </div>

          {/* Live Breakpoint Readouts & Sample Preview */}
          <div className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-7 dark:border-zinc-800 dark:bg-zinc-950">
            <div>
              <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                Computed Sizes Across Breakpoints
              </div>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                Click a breakpoint below to inspect the sample text at that exact viewport scale, or choose Live Window.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                { id: 'mobile', label: 'Mobile (375px)', px: `${clampResult.mobilePx}px` },
                { id: 'tablet', label: 'Tablet (768px)', px: `${clampResult.tabletPx}px` },
                { id: 'desktop', label: 'Desktop (1440px)', px: `${clampResult.desktopPx}px` },
                { id: 'live', label: 'Live Window', px: 'CSS clamp()' },
              ].map((bp) => (
                <button
                  key={bp.id}
                  type="button"
                  onClick={() => setClampPreviewVp(bp.id)}
                  className={`rounded-lg border p-2.5 text-left transition-colors ${
                    clampPreviewVp === bp.id
                      ? 'border-indigo-500 bg-indigo-50/70 dark:border-indigo-500/70 dark:bg-indigo-950/30'
                      : 'border-zinc-200 bg-zinc-50/60 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900/40 dark:hover:bg-zinc-900'
                  }`}
                >
                  <div className="text-[10px] font-medium text-zinc-500 dark:text-zinc-400">
                    {bp.label}
                  </div>
                  <div className="mt-0.5 font-mono text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    {bp.px}
                  </div>
                </button>
              ))}
            </div>

            <div className="flex min-h-[210px] flex-1 flex-col justify-center rounded-xl border border-zinc-200 bg-zinc-50/70 p-6 dark:border-zinc-800 dark:bg-zinc-900/40">
              <div className="mb-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                Previewing at{' '}
                {samplePx !== null ? `${samplePx}px` : clampResult.clampCss}
              </div>
              <p
                className="font-bold leading-tight tracking-tight text-zinc-900 transition-all dark:text-zinc-100"
                style={{
                  fontSize: samplePx !== null ? `${samplePx}px` : clampResult.clampCss,
                }}
              >
                Fluid typography scales smoothly with zero media queries.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // TOOL 6: Cubic-Bezier Easing Studio
  // --------------------------------------------------------------------------
  if (activeTool === 'bezier') {
    const [x1, y1, x2, y2] = bezier;
    const p1x = x1 * 200;
    const p1y = (1 - y1) * 200;
    const p2x = x2 * 200;
    const p2y = (1 - y2) * 200;

    return (
      <div className="space-y-5">
        {/* Preset Pills */}
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <Spline className="h-3.5 w-3.5" />
            Presets:
          </span>
          {BEZIER_PRESETS.map((preset) => {
            const isActive =
              preset.values.every((val, idx) => Math.abs(val - bezier[idx]) < 0.015);
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => setBezier([...preset.values])}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                }`}
              >
                {preset.name}
              </button>
            );
          })}
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Interactive SVG Graph + Sliders */}
          <div className="rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-5 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                Easing Curve Editor
              </h3>
              <code className="rounded bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
                ({x1.toFixed(2)}, {y1.toFixed(2)}, {x2.toFixed(2)}, {y2.toFixed(2)})
              </code>
            </div>

            <div className="mt-4 flex justify-center rounded-xl border border-zinc-200 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-900/50">
              <svg
                ref={bezierSvgRef}
                viewBox="-20 -60 240 320"
                className="h-64 w-64 touch-none select-none overflow-visible"
              >
                {/* Unit grid box */}
                <rect
                  x="0"
                  y="0"
                  width="200"
                  height="200"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.16"
                  strokeWidth="1"
                />
                {/* Grid subdivisions */}
                {[50, 100, 150].map((pos) => (
                  <g key={pos}>
                    <line
                      x1={pos}
                      y1="0"
                      x2={pos}
                      y2="200"
                      stroke="currentColor"
                      strokeOpacity="0.08"
                      strokeDasharray="3 3"
                    />
                    <line
                      x1="0"
                      y1={pos}
                      x2="200"
                      y2={pos}
                      stroke="currentColor"
                      strokeOpacity="0.08"
                      strokeDasharray="3 3"
                    />
                  </g>
                ))}
                {/* Linear diagonal baseline */}
                <line
                  x1="0"
                  y1="200"
                  x2="200"
                  y2="0"
                  stroke="currentColor"
                  strokeOpacity="0.22"
                  strokeDasharray="5 5"
                  strokeWidth="1.5"
                />
                {/* Control handle stems */}
                <line
                  x1="0"
                  y1="200"
                  x2={p1x}
                  y2={p1y}
                  stroke="#6366F1"
                  strokeWidth="1.5"
                  strokeOpacity="0.65"
                />
                <line
                  x1="200"
                  y1="0"
                  x2={p2x}
                  y2={p2y}
                  stroke="#10B981"
                  strokeWidth="1.5"
                  strokeOpacity="0.65"
                />
                {/* Cubic bezier path */}
                <path
                  d={`M 0 200 C ${p1x} ${p1y}, ${p2x} ${p2y}, 200 0`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                {/* Endpoints */}
                <circle cx="0" cy="200" r="4" fill="currentColor" opacity="0.5" />
                <circle cx="200" cy="0" r="4" fill="currentColor" opacity="0.5" />
                {/* Draggable Handles */}
                <circle
                  cx={p1x}
                  cy={p1y}
                  r="8"
                  fill="#6366F1"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  className="cursor-grab active:cursor-grabbing"
                  onPointerDown={() => setDraggingHandle('p1')}
                />
                <circle
                  cx={p2x}
                  cy={p2y}
                  r="8"
                  fill="#10B981"
                  stroke="#FFFFFF"
                  strokeWidth="2"
                  className="cursor-grab active:cursor-grabbing"
                  onPointerDown={() => setDraggingHandle('p2')}
                />
              </svg>
            </div>

            {/* 4 Numeric Sliders */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[
                { label: 'x1', idx: 0, min: 0, max: 1, accent: 'accent-indigo-500' },
                { label: 'y1', idx: 1, min: -0.5, max: 1.5, accent: 'accent-indigo-500' },
                { label: 'x2', idx: 2, min: 0, max: 1, accent: 'accent-emerald-500' },
                { label: 'y2', idx: 3, min: -0.5, max: 1.5, accent: 'accent-emerald-500' },
              ].map((ctrl) => (
                <label key={ctrl.label} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-mono font-medium text-zinc-600 dark:text-zinc-300">
                      {ctrl.label}
                    </span>
                    <span className="font-mono text-zinc-500 dark:text-zinc-400">
                      {bezier[ctrl.idx].toFixed(2)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={ctrl.min}
                    max={ctrl.max}
                    step={0.01}
                    value={bezier[ctrl.idx]}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setBezier((prev) => {
                        const next = [...prev];
                        next[ctrl.idx] = val;
                        return next;
                      });
                    }}
                    className={`w-full ${ctrl.accent}`}
                  />
                </label>
              ))}
            </div>
          </div>

          {/* Live Slide & Scale Comparison Tracks + Export Buttons */}
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-7 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                    Side-by-Side Motion Preview
                  </h3>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                    Compare your custom curve against linear across slide &amp; scale motion.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={triggerPlayOnce}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                  >
                    <Play className="h-3.5 w-3.5" />
                    <span>Play</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsLooping((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      isLooping
                        ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-500/70 dark:bg-indigo-950/40 dark:text-indigo-300'
                        : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900'
                    }`}
                  >
                    {isLooping ? (
                      <Square className="h-3.5 w-3.5" />
                    ) : (
                      <Repeat className="h-3.5 w-3.5" />
                    )}
                    <span>{isLooping ? 'Stop Loop' : 'Loop'}</span>
                  </button>
                </div>
              </div>

              {/* Duration Slider */}
              <div className="rounded-lg border border-zinc-200 bg-zinc-50/70 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900/40">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-medium text-zinc-600 dark:text-zinc-300">
                    Transition Duration
                  </span>
                  <span className="font-mono text-zinc-500 dark:text-zinc-400">
                    {bezierDuration}ms
                  </span>
                </div>
                <input
                  type="range"
                  min={250}
                  max={1800}
                  step={50}
                  value={bezierDuration}
                  onChange={(e) => setBezierDuration(Number(e.target.value))}
                  className="mt-1 w-full accent-indigo-500"
                />
              </div>

              {/* Slide Track Comparison */}
              <div className="space-y-3 rounded-xl border border-zinc-200 bg-zinc-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-medium">
                    <span className="text-indigo-600 dark:text-indigo-400">
                      Custom Curve (Slide)
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                      {bezierString}
                    </span>
                  </div>
                  <div
                    className="relative h-10 overflow-hidden rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-950"
                    style={{ containerType: 'inline-size' }}
                  >
                    <div
                      className="h-7 w-7 rounded-md bg-indigo-500 shadow-sm"
                      style={{
                        transform: animProgress ? 'translateX(calc(100cqw - 38px))' : 'translateX(0px)',
                        transitionProperty: 'transform',
                        transitionDuration: `${bezierDuration}ms`,
                        transitionTimingFunction: bezierString,
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-medium">
                    <span className="text-zinc-600 dark:text-zinc-400">
                      Linear Reference (Slide)
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                      linear
                    </span>
                  </div>
                  <div
                    className="relative h-10 overflow-hidden rounded-lg border border-zinc-200 bg-white p-1 dark:border-zinc-800 dark:bg-zinc-950"
                    style={{ containerType: 'inline-size' }}
                  >
                    <div
                      className="h-7 w-7 rounded-md bg-zinc-400 dark:bg-zinc-600"
                      style={{
                        transform: animProgress ? 'translateX(calc(100cqw - 38px))' : 'translateX(0px)',
                        transitionProperty: 'transform',
                        transitionDuration: `${bezierDuration}ms`,
                        transitionTimingFunction: 'linear',
                      }}
                    />
                  </div>
                </div>

                {/* Scale Track Comparison */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="flex flex-col items-center justify-center rounded-lg border border-zinc-200 bg-white py-5 dark:border-zinc-800 dark:bg-zinc-950">
                    <div
                      className="h-10 w-10 rounded-xl bg-indigo-500/90 shadow-sm"
                      style={{
                        transform: animProgress ? 'scale(1.35)' : 'scale(0.82)',
                        transitionProperty: 'transform',
                        transitionDuration: `${bezierDuration}ms`,
                        transitionTimingFunction: bezierString,
                      }}
                    />
                    <span className="mt-3 text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                      Custom Scale
                    </span>
                  </div>
                  <div className="flex flex-col items-center justify-center rounded-lg border border-zinc-200 bg-white py-5 dark:border-zinc-800 dark:bg-zinc-950">
                    <div
                      className="h-10 w-10 rounded-xl bg-zinc-400/80 dark:bg-zinc-600"
                      style={{
                        transform: animProgress ? 'scale(1.35)' : 'scale(0.82)',
                        transitionProperty: 'transform',
                        transitionDuration: `${bezierDuration}ms`,
                        transitionTimingFunction: 'linear',
                      }}
                    />
                    <span className="mt-3 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                      Linear Scale
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Export Buttons */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() =>
                  copyText(
                    bezierCssExport,
                    'Copied CSS transition-timing-function',
                    'bezier-css'
                  )
                }
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-2 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                {copiedKey === 'bezier-css' ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>Copy CSS Timing</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  copyText(
                    bezierTailwindExport,
                    'Copied Tailwind ease-[cubic-bezier(...)]',
                    'bezier-tw'
                  )
                }
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                {copiedKey === 'bezier-tw' ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>Copy Tailwind Class</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // TOOL 7: JSON Formatter & JSON -> TypeScript
  // --------------------------------------------------------------------------
  if (activeTool === 'json') {
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'format', label: 'Format (2 spaces)' },
              { id: 'minify', label: 'Minify' },
              { id: 'sort', label: 'Sort Keys' },
              { id: 'ts', label: 'To TypeScript' },
            ].map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setJsonMode(mode.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                  jsonMode === mode.id
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setJsonInput(SAMPLE_JSON)}
              className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              Load Sample
            </button>
            <button
              type="button"
              onClick={() => setJsonInput('')}
              className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              Clear
            </button>
            <button
              type="button"
              disabled={!jsonParsed.ok}
              onClick={() =>
                copyText(
                  jsonOutput,
                  jsonMode === 'ts' ? 'Copied TypeScript interfaces' : 'Copied formatted JSON',
                  'json-out'
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              {copiedKey === 'json-out' ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>Copy Output</span>
            </button>
          </div>
        </div>

        {!jsonParsed.ok && (
          <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span className="font-mono">{jsonParsed.error}</span>
          </div>
        )}

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="flex flex-col rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                <Braces className="h-3.5 w-3.5 text-indigo-500" />
                Input JSON
              </span>
              <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                {jsonInput.length} chars
              </span>
            </div>
            <textarea
              value={jsonInput}
              onChange={(e) => setJsonInput(e.target.value)}
              spellCheck={false}
              placeholder='{"hello": "world"}'
              className="h-80 w-full resize-none rounded-lg border border-zinc-200 bg-zinc-50 p-3 font-mono text-xs leading-relaxed text-zinc-900 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="flex flex-col rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                {jsonMode === 'ts' ? 'TypeScript Output' : 'Formatted Output'}
              </span>
              <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                {jsonParsed.ok ? `${jsonOutput.split('\n').length} lines` : 'Waiting for valid JSON'}
              </span>
            </div>
            <pre className="h-80 w-full overflow-auto rounded-lg border border-zinc-200 bg-zinc-50 p-3 font-mono text-xs leading-relaxed text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
              <code>{jsonOutput || '// Valid JSON output will appear here'}</code>
            </pre>
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // TOOL 8: Regex Tester
  // --------------------------------------------------------------------------
  if (activeTool === 'regex') {
    return (
      <div className="space-y-4">
        {/* Preset Pills */}
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 dark:text-zinc-400">
            <RegexIcon className="h-3.5 w-3.5" />
            Quick Presets:
          </span>
          {REGEX_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => {
                setRegexPattern(preset.pattern);
                setRegexFlags(preset.flags.split(''));
                setRegexText(preset.sample);
              }}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                regexPattern === preset.pattern
                  ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                  : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>

        {/* Pattern Input & Flag Toggles */}
        <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-4 sm:flex-row sm:items-center dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex flex-1 items-center rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 font-mono text-xs dark:border-zinc-800 dark:bg-zinc-900">
            <span className="select-none text-zinc-400">/</span>
            <input
              type="text"
              value={regexPattern}
              onChange={(e) => setRegexPattern(e.target.value)}
              placeholder="Enter regular expression..."
              spellCheck={false}
              className="mx-1.5 w-full bg-transparent text-zinc-900 focus:outline-none dark:text-zinc-100"
            />
            <span className="select-none text-zinc-400">/{regexFlags.join('')}</span>
          </div>

          <div className="flex items-center gap-1.5">
            {[
              { flag: 'g', title: 'Global match' },
              { flag: 'i', title: 'Case-insensitive' },
              { flag: 'm', title: 'Multiline anchors' },
            ].map((item) => {
              const active = regexFlags.includes(item.flag);
              return (
                <button
                  key={item.flag}
                  type="button"
                  title={item.title}
                  onClick={() => toggleRegexFlag(item.flag)}
                  className={`h-9 w-9 rounded-lg border font-mono text-xs font-semibold transition-colors ${
                    active
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-500/70 dark:bg-indigo-950/40 dark:text-indigo-300'
                      : 'border-zinc-200 bg-white text-zinc-500 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900'
                  }`}
                >
                  {item.flag}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() =>
                copyText(
                  `/${regexPattern}/${regexFlags.join('')}`,
                  'Copied regex literal',
                  'regex-copy'
                )
              }
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              {copiedKey === 'regex-copy' ? (
                <Check className="h-3.5 w-3.5" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              <span>Copy</span>
            </button>
          </div>
        </div>

        {!regexEvaluation.ok && (
          <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span className="font-mono">{regexEvaluation.error}</span>
          </div>
        )}

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Test String + Live Highlighted Matches */}
          <div className="space-y-4 lg:col-span-7">
            <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  Test String
                </span>
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                  {regexEvaluation.matches.length}{' '}
                  {regexEvaluation.matches.length === 1 ? 'match' : 'matches'}
                </span>
              </div>
              <textarea
                value={regexText}
                onChange={(e) => setRegexText(e.target.value)}
                rows={4}
                spellCheck={false}
                className="w-full resize-y rounded-lg border border-zinc-200 bg-zinc-50 p-3 font-mono text-xs leading-relaxed text-zinc-900 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="mb-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                Highlighted Matches
              </div>
              <div className="min-h-[110px] whitespace-pre-wrap break-words rounded-lg border border-zinc-200 bg-zinc-50 p-3 font-mono text-xs leading-relaxed text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200">
                {regexEvaluation.segments.map((seg, idx) =>
                  seg.isMatch ? (
                    <mark
                      key={idx}
                      className="rounded bg-indigo-500/20 px-0.5 text-indigo-800 ring-1 ring-indigo-500/40 dark:bg-indigo-500/30 dark:text-indigo-200"
                    >
                      {seg.text || '∅'}
                    </mark>
                  ) : (
                    <span key={idx}>{seg.text}</span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Extracted Capture Groups */}
          <div className="rounded-xl border border-zinc-200 bg-white p-4 lg:col-span-5 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                Matches &amp; Capture Groups
              </span>
            </div>

            {regexEvaluation.matches.length === 0 ? (
              <div className="flex h-56 items-center justify-center rounded-lg border border-dashed border-zinc-200 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                No matches found in the test string.
              </div>
            ) : (
              <div className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
                {regexEvaluation.matches.map((m, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-2.5 dark:border-zinc-800 dark:bg-zinc-900/50"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-semibold text-zinc-700 dark:text-zinc-200">
                        Match #{idx + 1}
                      </span>
                      <span className="font-mono text-zinc-500 dark:text-zinc-400">
                        index {m.index}–{m.end}
                      </span>
                    </div>
                    <div className="mt-1 break-all rounded bg-white px-2 py-1 font-mono text-xs text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
                      {m.full}
                    </div>
                    {m.groups.length > 0 && (
                      <div className="mt-2 space-y-1">
                        {m.groups.map((grp, gIdx) => (
                          <div
                            key={gIdx}
                            className="flex items-center gap-2 font-mono text-[11px]"
                          >
                            <span className="shrink-0 text-indigo-600 dark:text-indigo-400">
                              Group ${gIdx + 1}:
                            </span>
                            <span className="truncate text-zinc-700 dark:text-zinc-300">
                              {grp !== undefined ? grp : 'undefined'}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // TOOL 9: JWT Decoder (100% Browser-Local)
  // --------------------------------------------------------------------------
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-indigo-500" />
            <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              Encoded JWT (Decoded 100% Locally — Zero Network Calls)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setJwtToken(createFreshSampleJwt());
                notify('Loaded fresh sample JWT');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Load Sample JWT</span>
            </button>
            <button
              type="button"
              onClick={() => setJwtToken('')}
              className="rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              Clear
            </button>
          </div>
        </div>

        <textarea
          value={jwtToken}
          onChange={(e) => setJwtToken(e.target.value)}
          rows={3}
          spellCheck={false}
          placeholder="Paste header.payload.signature JWT here..."
          className="w-full resize-none rounded-lg border border-zinc-200 bg-zinc-50 p-3 font-mono text-xs leading-relaxed text-zinc-900 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
        />
      </div>

      {!decodedJwt.ok ? (
        <div className="flex items-start gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-300">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{decodedJwt.error}</span>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Token Lifetime & Status Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex flex-wrap items-center gap-2.5">
              {decodedJwt.hasExp ? (
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${
                    decodedJwt.isExpired
                      ? 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/70 dark:bg-rose-950/40 dark:text-rose-300'
                      : 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-300'
                  }`}
                >
                  {decodedJwt.isExpired ? (
                    <XCircle className="h-3.5 w-3.5" />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  )}
                  <span>{decodedJwt.isExpired ? 'Expired' : 'Active'}</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                  No exp claim
                </span>
              )}

              {decodedJwt.iatReadable && (
                <span className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                  <strong className="font-medium">Issued (iat):</strong>{' '}
                  {decodedJwt.iatReadable}
                </span>
              )}

              {decodedJwt.expReadable && (
                <span className="rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                  <strong className="font-medium">Expires (exp):</strong>{' '}
                  {decodedJwt.expReadable}
                </span>
              )}
            </div>

            <span className="inline-flex items-center gap-1 text-[11px] text-zinc-500 dark:text-zinc-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              Base64URL parsed in-browser
            </span>
          </div>

          {/* Decoded Header & Payload Cards */}
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-rose-600 dark:text-rose-400">
                  HEADER: ALGORITHM &amp; TOKEN TYPE
                </span>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      JSON.stringify(decodedJwt.header, null, 2),
                      'Copied JWT header JSON',
                      'jwt-header'
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-md border border-zinc-200 px-2 py-1 text-[11px] font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
                >
                  {copiedKey === 'jwt-header' ? (
                    <Check className="h-3 w-3" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  <span>Copy</span>
                </button>
              </div>
              <pre className="max-h-72 overflow-auto rounded-lg border border-zinc-200 bg-zinc-50 p-3 font-mono text-xs leading-relaxed text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
                <code>{JSON.stringify(decodedJwt.header, null, 2)}</code>
              </pre>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  PAYLOAD: DATA &amp; CLAIMS
                </span>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      JSON.stringify(decodedJwt.payload, null, 2),
                      'Copied JWT payload JSON',
                      'jwt-payload'
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-md border border-zinc-200 px-2 py-1 text-[11px] font-medium text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
                >
                  {copiedKey === 'jwt-payload' ? (
                    <Check className="h-3 w-3" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  <span>Copy</span>
                </button>
              </div>
              <pre className="max-h-72 overflow-auto rounded-lg border border-zinc-200 bg-zinc-50 p-3 font-mono text-xs leading-relaxed text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100">
                <code>{JSON.stringify(decodedJwt.payload, null, 2)}</code>
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
