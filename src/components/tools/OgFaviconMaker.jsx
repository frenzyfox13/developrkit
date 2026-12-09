// ============================================================================
// Tool 10: OG Image (1200x630) & Favicon Maker — DeveloprKit
// 100% browser-side HTML5 <canvas> & SVG generation (zero backend calls):
//   - Mode A: 1200x630 Open Graph / Twitter social card + PNG export + <meta> tags
//   - Mode B: Instant Favicon Maker (16/32/64px previews, .svg, 32x32 .png, <link>)
// Add new OG presets cleanly inside OG_PRESETS below.
// ============================================================================

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Image as ImageIcon,
  Download,
  Copy,
  Check,
  AlignLeft,
  AlignCenter,
  Sparkles,
  Code2,
} from 'lucide-react';

const OG_PRESETS = [
  {
    id: 'dark-grid',
    name: 'Dark Grid',
    bg: '#09090B',
    surface: '#18181B',
    text: '#FAFAFA',
    muted: '#A1A1AA',
    border: 'rgba(255,255,255,0.12)',
    pattern: 'grid',
    isDark: true,
  },
  {
    id: 'indigo-aurora',
    name: 'Indigo Aurora',
    bg: '#07091A',
    surface: '#111633',
    text: '#F8FAFC',
    muted: '#CBD5E1',
    border: 'rgba(255,255,255,0.14)',
    pattern: 'aurora',
    isDark: true,
  },
  {
    id: 'warm-paper',
    name: 'Warm Paper',
    bg: '#FAF7F2',
    surface: '#FFFFFF',
    text: '#18181B',
    muted: '#57534E',
    border: 'rgba(24,24,27,0.12)',
    pattern: 'minimal',
    isDark: false,
  },
  {
    id: 'emerald-glow',
    name: 'Emerald Glow',
    bg: '#041B15',
    surface: '#062C22',
    text: '#ECFDF5',
    muted: '#A7F3D0',
    border: 'rgba(167,243,208,0.16)',
    pattern: 'grid',
    isDark: true,
  },
  {
    id: 'minimal-slate',
    name: 'Minimal Slate',
    bg: '#F8FAFC',
    surface: '#FFFFFF',
    text: '#0F172A',
    muted: '#475569',
    border: 'rgba(15,23,42,0.1)',
    pattern: 'dots',
    isDark: false,
  },
];

const FAVICON_SHAPES = [
  { id: 'square', label: 'Square', rxSvg: 0, radiusCss: '0px', ratio: 0 },
  { id: 'rounded', label: 'Rounded', rxSvg: 14, radiusCss: '22%', ratio: 0.22 },
  { id: 'circle', label: 'Circle', rxSvg: 32, radiusCss: '9999px', ratio: 0.5 },
];

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function hexToRgba(hex, alpha) {
  const clean = String(hex || '#6366F1').replace('#', '');
  const expanded =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(expanded)) {
    return `rgba(99, 102, 241, ${alpha})`;
  }
  const r = parseInt(expanded.slice(0, 2), 16);
  const g = parseInt(expanded.slice(2, 4), 16);
  const b = parseInt(expanded.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapTextLines(ctx, text, maxWidth, maxLines = 3) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines = [];
  let current = words[0];

  for (let i = 1; i < words.length; i += 1) {
    const testLine = `${current} ${words[i]}`;
    if (ctx.measureText(testLine).width <= maxWidth) {
      current = testLine;
    } else {
      lines.push(current);
      current = words[i];
      if (lines.length === maxLines - 1) {
        // Fill remaining words onto last line cleanly
        const rest = words.slice(i).join(' ');
        current = rest;
        break;
      }
    }
  }
  lines.push(current);
  return lines.slice(0, maxLines);
}

// Renders the 1200x630 Open Graph artwork directly onto an HTML5 canvas
function renderOgCanvas(canvas, config) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const W = 1200;
  const H = 630;
  const preset =
    OG_PRESETS.find((p) => p.id === config.presetId) || OG_PRESETS[0];
  const accent = config.accentColor || '#6366F1';
  const centered = config.align === 'center';

  // 1. Base Canvas Fill
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = preset.bg;
  ctx.fillRect(0, 0, W, H);

  // 2. Ambient Radial Glow
  const glowX = centered ? W * 0.5 : W * 0.82;
  const glowY = centered ? H * 0.22 : H * 0.24;
  const glow = ctx.createRadialGradient(glowX, glowY, 20, glowX, glowY, 540);
  glow.addColorStop(0, hexToRgba(accent, preset.isDark ? 0.34 : 0.2));
  glow.addColorStop(0.55, hexToRgba(accent, preset.isDark ? 0.1 : 0.06));
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  if (preset.pattern === 'aurora') {
    const glow2 = ctx.createRadialGradient(220, 520, 20, 220, 520, 440);
    glow2.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
    glow2.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, W, H);
  }

  // 3. Subtle Grid or Dot Pattern
  if (preset.pattern === 'grid') {
    ctx.strokeStyle = preset.isDark
      ? 'rgba(255,255,255,0.055)'
      : 'rgba(15,23,42,0.055)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= W; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, H);
      ctx.stroke();
    }
    for (let y = 0; y <= H; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(W, y);
      ctx.stroke();
    }
  } else if (preset.pattern === 'dots') {
    ctx.fillStyle = preset.isDark
      ? 'rgba(255,255,255,0.12)'
      : 'rgba(15,23,42,0.1)';
    for (let x = 24; x < W; x += 36) {
      for (let y = 24; y < H; y += 36) {
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // 4. Outer Hairline Framing Card
  drawRoundedRectPath(ctx, 36, 36, W - 72, H - 72, 24);
  ctx.strokeStyle = preset.border;
  ctx.lineWidth = 2;
  ctx.stroke();

  // Accent Top Edge Highlight
  ctx.fillStyle = accent;
  ctx.fillRect(96, 36, 140, 3);

  const fontStack = 'Inter, system-ui, -apple-system, sans-serif';
  const monoStack = '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace';

  // 5. Monogram / Emoji Mark Box
  const markText = (config.mark || 'DK').trim() || 'DK';
  const markSize = 76;
  const markX = centered ? W / 2 - markSize / 2 : 96;
  const markY = centered ? 92 : 104;

  drawRoundedRectPath(ctx, markX, markY, markSize, markSize, 18);
  ctx.fillStyle = accent;
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = `700 ${markText.length > 2 ? 30 : 34}px ${fontStack}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(markText, markX + markSize / 2, markY + markSize / 2 + 2);

  // 6. Badge / Domain Pill
  const badgeText = (config.badge || '').trim();
  if (badgeText) {
    ctx.font = `500 20px ${monoStack}`;
    const pillPadX = 22;
    const dotSpace = 20;
    const textW = ctx.measureText(badgeText).width;
    const pillW = textW + pillPadX * 2 + dotSpace;
    const pillH = 44;
    const pillX = centered ? W / 2 - pillW / 2 : 96;
    const pillY = centered ? 196 : 210;

    drawRoundedRectPath(ctx, pillX, pillY, pillW, pillH, 999);
    ctx.fillStyle = preset.surface;
    ctx.fill();
    ctx.strokeStyle = preset.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Accent dot inside pill
    ctx.beginPath();
    ctx.arc(pillX + pillPadX, pillY + pillH / 2, 5, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();

    ctx.fillStyle = preset.muted;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(badgeText, pillX + pillPadX + dotSpace, pillY + pillH / 2 + 1);
  }

  // 7. Headline Title
  const titleText = (config.title || 'DeveloprKit').trim() || 'DeveloprKit';
  ctx.fillStyle = preset.text;
  ctx.font = `700 72px ${fontStack}`;
  ctx.textAlign = centered ? 'center' : 'left';
  ctx.textBaseline = 'top';

  const titleX = centered ? W / 2 : 96;
  const titleY = badgeText ? (centered ? 268 : 284) : centered ? 210 : 216;
  const maxContentW = centered ? 940 : 980;
  const titleLines = wrapTextLines(ctx, titleText, maxContentW, 2);

  titleLines.forEach((line, idx) => {
    ctx.fillText(line, titleX, titleY + idx * 84);
  });

  // 8. Tagline / Subtitle
  const taglineText = (config.tagline || '').trim();
  if (taglineText) {
    ctx.fillStyle = preset.muted;
    ctx.font = `400 32px ${fontStack}`;
    const taglineY = titleY + titleLines.length * 84 + 18;
    const taglineLines = wrapTextLines(ctx, taglineText, maxContentW, 2);
    taglineLines.forEach((line, idx) => {
      ctx.fillText(line, titleX, taglineY + idx * 44);
    });
  }

  // 9. Subtle Bottom Corner Caption
  ctx.fillStyle = preset.muted;
  ctx.font = `500 18px ${monoStack}`;
  ctx.textAlign = centered ? 'center' : 'left';
  ctx.textBaseline = 'bottom';
  ctx.fillText('1200 × 630 · Built with DeveloprKit', centered ? W / 2 : 96, H - 64);
}

// Generates a scalable 64x64 SVG favicon string
function buildFaviconSvg({ mark, bg, textColor, shape }) {
  const safeMark = escapeXml((mark || 'DK').trim() || 'DK');
  const shapeObj =
    FAVICON_SHAPES.find((s) => s.id === shape) || FAVICON_SHAPES[1];
  const fontSize = safeMark.length >= 2 ? 26 : 34;

  return [
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">',
    `  <rect width="64" height="64" rx="${shapeObj.rxSvg}" fill="${bg}" />`,
    `  <text x="50%" y="52%" dominant-baseline="central" text-anchor="middle" fill="${textColor}" font-family="Inter, system-ui, -apple-system, sans-serif" font-weight="700" font-size="${fontSize}">${safeMark}</text>`,
    '</svg>',
  ].join('\n');
}

export default function OgFaviconMaker({
  copyText,
  copiedKey,
  notify,
  initialMode = 'og',
}) {
  const [makerMode, setMakerMode] = useState(
    initialMode === 'favicon' ? 'favicon' : 'og'
  );

  // Mode A: OG Image state
  const [ogTitle, setOgTitle] = useState('DeveloprKit');
  const [ogTagline, setOgTagline] = useState(
    '100% Browser-Local UI & Design Resource Hub'
  );
  const [ogBadge, setOgBadge] = useState('developrkit.netlify.app');
  const [ogMark, setOgMark] = useState('DK');
  const [ogPresetId, setOgPresetId] = useState('dark-grid');
  const [ogAccent, setOgAccent] = useState('#6366F1');
  const [ogAlign, setOgAlign] = useState('left'); // 'left' | 'center'
  const ogCanvasRef = useRef(null);

  // Mode B: Favicon Maker state
  const [favMark, setFavMark] = useState('DK');
  const [favBg, setFavBg] = useState('#09090B');
  const [favTextColor, setFavTextColor] = useState('#FFFFFF');
  const [favShape, setFavShape] = useState('rounded'); // 'square' | 'rounded' | 'circle'

  useEffect(() => {
    if (initialMode === 'favicon') setMakerMode('favicon');
    else if (initialMode === 'og') setMakerMode('og');
  }, [initialMode]);

  useEffect(() => {
    if (makerMode !== 'og') return;
    renderOgCanvas(ogCanvasRef.current, {
      title: ogTitle,
      tagline: ogTagline,
      badge: ogBadge,
      mark: ogMark,
      presetId: ogPresetId,
      accentColor: ogAccent,
      align: ogAlign,
    });
  }, [
    makerMode,
    ogTitle,
    ogTagline,
    ogBadge,
    ogMark,
    ogPresetId,
    ogAccent,
    ogAlign,
  ]);

  const ogMetaTags = useMemo(() => {
    const cleanDomain = ogBadge.trim() || 'developrkit.netlify.app';
    const baseUrl = cleanDomain.startsWith('http')
      ? cleanDomain
      : `https://${cleanDomain}`;
    return [
      `<title>${ogTitle || 'DeveloprKit'}</title>`,
      `<meta name="description" content="${ogTagline}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:title" content="${ogTitle}" />`,
      `<meta property="og:description" content="${ogTagline}" />`,
      `<meta property="og:image" content="${baseUrl}/og-image.png" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${ogTitle}" />`,
      `<meta name="twitter:description" content="${ogTagline}" />`,
      `<meta name="twitter:image" content="${baseUrl}/og-image.png" />`,
    ].join('\n');
  }, [ogTitle, ogTagline, ogBadge]);

  const faviconSvg = useMemo(
    () =>
      buildFaviconSvg({
        mark: favMark,
        bg: favBg,
        textColor: favTextColor,
        shape: favShape,
      }),
    [favMark, favBg, favTextColor, favShape]
  );

  const faviconLinkHtml = useMemo(
    () =>
      [
        '<link rel="icon" type="image/svg+xml" href="/favicon.svg" />',
        '<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />',
      ].join('\n'),
    []
  );

  const downloadOgPng = () => {
    const canvas = ogCanvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    const anchor = document.createElement('a');
    anchor.href = dataUrl;
    anchor.download = 'og-image-1200x630.png';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    notify('Downloaded og-image-1200x630.png (1200×630)');
  };

  const downloadFaviconSvg = () => {
    const blob = new Blob([faviconSvg], {
      type: 'image/svg+xml;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'favicon.svg';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
    notify('Downloaded favicon.svg');
  };

  const downloadFaviconPng32 = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const shapeObj =
      FAVICON_SHAPES.find((s) => s.id === favShape) || FAVICON_SHAPES[1];
    const radius = 32 * shapeObj.ratio;

    drawRoundedRectPath(ctx, 0, 0, 32, 32, radius);
    ctx.clip();
    ctx.fillStyle = favBg;
    ctx.fillRect(0, 0, 32, 32);

    const safeMark = (favMark || 'DK').trim() || 'DK';
    ctx.fillStyle = favTextColor;
    ctx.font = `700 ${safeMark.length >= 2 ? 13 : 18}px Inter, system-ui, -apple-system, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(safeMark, 16, 16.5);

    const dataUrl = canvas.toDataURL('image/png');
    const anchor = document.createElement('a');
    anchor.href = dataUrl;
    anchor.download = 'favicon-32x32.png';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    notify('Downloaded favicon-32x32.png');
  };

  const activeShapeObj =
    FAVICON_SHAPES.find((s) => s.id === favShape) || FAVICON_SHAPES[1];

  return (
    <div className="space-y-5">
      {/* Mode Switcher Bar: Mode A (OG Image) vs Mode B (Favicon Maker) */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
        <div
          role="tablist"
          aria-label="OG Image and Favicon modes"
          className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900"
        >
          <button
            type="button"
            role="tab"
            aria-selected={makerMode === 'og'}
            onClick={() => setMakerMode('og')}
            className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors ${
              makerMode === 'og'
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            <ImageIcon className="h-3.5 w-3.5 shrink-0" />
            <span>1200×630 OG Image</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={makerMode === 'favicon'}
            onClick={() => setMakerMode('favicon')}
            className={`inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-md px-3 text-xs font-medium transition-colors ${
              makerMode === 'favicon'
                ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>Favicon Maker</span>
          </button>
        </div>

        <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
          {makerMode === 'og'
            ? 'Canvas rendered natively at 1200×630px'
            : 'Exports crisp SVG + 32×32 PNG in browser'}
        </span>
      </div>

      {/* ====================================================================
          MODE A: 1200x630 OG Image Maker
         ==================================================================== */}
      {makerMode === 'og' ? (
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="space-y-4 rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-5 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="grid grid-cols-3 gap-3">
              <label className="col-span-2 space-y-1">
                <span className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  Title
                </span>
                <input
                  type="text"
                  value={ogTitle}
                  onChange={(e) => setOgTitle(e.target.value)}
                  className="h-9 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs text-zinc-900 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </label>

              <label className="space-y-1">
                <span className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  Mark / Emoji
                </span>
                <input
                  type="text"
                  maxLength={4}
                  value={ogMark}
                  onChange={(e) => setOgMark(e.target.value)}
                  className="h-9 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-center font-mono text-xs font-semibold text-zinc-900 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                Tagline
              </span>
              <input
                type="text"
                value={ogTagline}
                onChange={(e) => setOgTagline(e.target.value)}
                className="h-9 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs text-zinc-900 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </label>

            <label className="block space-y-1">
              <span className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                Badge / Domain Pill
              </span>
              <input
                type="text"
                value={ogBadge}
                onChange={(e) => setOgBadge(e.target.value)}
                className="h-9 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-mono text-xs text-zinc-900 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </label>

            {/* 5 Background Presets */}
            <div>
              <span className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                Background Style
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {OG_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setOgPresetId(preset.id)}
                    className={`inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                      ogPresetId === preset.id
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <span
                      className="h-3 w-3 shrink-0 rounded-full border border-black/15 dark:border-white/20"
                      style={{ backgroundColor: preset.bg }}
                    />
                    <span>{preset.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Accent Color Picker & Alignment Toggle */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div>
                <span className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  Accent Color
                </span>
                <div className="mt-1.5 flex items-center gap-2">
                  <label className="relative h-9 w-11 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-700">
                    <input
                      type="color"
                      value={ogAccent}
                      onChange={(e) => setOgAccent(e.target.value.toUpperCase())}
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                    <span
                      className="block h-full w-full"
                      style={{ backgroundColor: ogAccent }}
                    />
                  </label>
                  <span className="font-mono text-xs text-zinc-700 dark:text-zinc-300">
                    {ogAccent}
                  </span>
                </div>
              </div>

              <div>
                <span className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  Alignment
                </span>
                <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setOgAlign('left')}
                    className={`inline-flex h-9 items-center justify-center gap-1 whitespace-nowrap rounded-lg border text-xs font-medium transition-colors ${
                      ogAlign === 'left'
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <AlignLeft className="h-3.5 w-3.5 shrink-0" />
                    <span>Left</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setOgAlign('center')}
                    className={`inline-flex h-9 items-center justify-center gap-1 whitespace-nowrap rounded-lg border text-xs font-medium transition-colors ${
                      ogAlign === 'center'
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                    }`}
                  >
                    <AlignCenter className="h-3.5 w-3.5 shrink-0" />
                    <span>Centered</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Export Buttons */}
            <div className="grid grid-cols-2 gap-2 border-t border-zinc-100 pt-4 dark:border-zinc-900">
              <button
                type="button"
                onClick={downloadOgPng}
                className="inline-flex h-9 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                <Download className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">Download PNG</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  copyText(
                    ogMetaTags,
                    'Copied Open Graph & Twitter <meta> tags.',
                    'og-meta'
                  )
                }
                className="inline-flex h-9 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                {copiedKey === 'og-meta' ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                ) : (
                  <Code2 className="h-3.5 w-3.5 shrink-0" />
                )}
                <span className="truncate">Copy &lt;meta&gt; Tags</span>
              </button>
            </div>
          </div>

          {/* Live 1200x630 Canvas Preview */}
          <div className="flex flex-col justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-7 dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                Live Social Card Preview
              </span>
              <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                1200 × 630 px
              </span>
            </div>

            <div className="overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900">
              <canvas
                ref={ogCanvasRef}
                width={1200}
                height={630}
                className="block h-auto w-full"
              />
            </div>

            <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Tip: Save the exported image as{' '}
              <code className="font-mono text-zinc-700 dark:text-zinc-300">
                public/og-image.png
              </code>{' '}
              and paste the copied <code className="font-mono">&lt;meta&gt;</code>{' '}
              tags into <code className="font-mono">index.html</code>.
            </p>
          </div>
        </div>
      ) : (
        /* ==================================================================
           MODE B: Instant Favicon Maker
           ================================================================== */
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Controls Column */}
          <div className="space-y-4 rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-5 dark:border-zinc-800 dark:bg-zinc-950">
            <label className="block space-y-1">
              <span className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                Letters or Emoji (1–2 chars)
              </span>
              <input
                type="text"
                maxLength={4}
                value={favMark}
                onChange={(e) => setFavMark(e.target.value)}
                placeholder="DK or 🚀"
                className="h-9 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 font-mono text-xs font-semibold text-zinc-900 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  Background
                </span>
                <div className="mt-1.5 flex items-center gap-2">
                  <label className="relative h-9 w-11 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-700">
                    <input
                      type="color"
                      value={favBg}
                      onChange={(e) => setFavBg(e.target.value.toUpperCase())}
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                    <span
                      className="block h-full w-full"
                      style={{ backgroundColor: favBg }}
                    />
                  </label>
                  <span className="font-mono text-xs text-zinc-700 dark:text-zinc-300">
                    {favBg}
                  </span>
                </div>
              </div>

              <div>
                <span className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                  Text Color
                </span>
                <div className="mt-1.5 flex items-center gap-2">
                  <label className="relative h-9 w-11 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-700">
                    <input
                      type="color"
                      value={favTextColor}
                      onChange={(e) =>
                        setFavTextColor(e.target.value.toUpperCase())
                      }
                      className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                    <span
                      className="block h-full w-full"
                      style={{ backgroundColor: favTextColor }}
                    />
                  </label>
                  <span className="font-mono text-xs text-zinc-700 dark:text-zinc-300">
                    {favTextColor}
                  </span>
                </div>
              </div>
            </div>

            {/* Corner Radius Selector */}
            <div>
              <span className="block text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                Corner Radius
              </span>
              <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                {FAVICON_SHAPES.map((shape) => (
                  <button
                    key={shape.id}
                    type="button"
                    onClick={() => setFavShape(shape.id)}
                    className={`inline-flex h-8 items-center justify-center whitespace-nowrap rounded-lg border text-xs font-medium transition-colors ${
                      favShape === shape.id
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
                    }`}
                  >
                    {shape.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Export Actions */}
            <div className="space-y-2 border-t border-zinc-100 pt-4 dark:border-zinc-900">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={downloadFaviconSvg}
                  className="inline-flex h-9 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                >
                  <Download className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">Download .svg</span>
                </button>

                <button
                  type="button"
                  onClick={downloadFaviconPng32}
                  className="inline-flex h-9 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                >
                  <Download className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">Download 32px PNG</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  copyText(
                    faviconLinkHtml,
                    'Copied favicon <link> HTML tags.',
                    'fav-link'
                  )
                }
                className="inline-flex h-9 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-800 hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                {copiedKey === 'fav-link' ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0" />
                )}
                <span>Copy &lt;link&gt; HTML</span>
              </button>
            </div>
          </div>

          {/* Multi-Size Live Previews (16x16, 32x32, 64x64 + Browser Tab) */}
          <div className="flex flex-col justify-between gap-4 rounded-xl border border-zinc-200 bg-white p-5 lg:col-span-7 dark:border-zinc-800 dark:bg-zinc-950">
            <div>
              <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                Live Multi-Size Preview
              </div>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                Inspect sharpness at real browser tab scale (16px, 32px, and 64px).
              </p>
            </div>

            {/* Simulated Browser Tab */}
            <div className="rounded-xl border border-zinc-200 bg-zinc-100/80 p-3 dark:border-zinc-800 dark:bg-zinc-900/60">
              <div className="inline-flex h-9 max-w-[240px] items-center gap-2 rounded-t-lg border border-b-0 border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-800 shadow-sm dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200">
                <span
                  className="flex h-4 w-4 shrink-0 items-center justify-center text-[8px] font-bold"
                  style={{
                    backgroundColor: favBg,
                    color: favTextColor,
                    borderRadius: activeShapeObj.radiusCss,
                  }}
                >
                  {(favMark || 'DK').trim() || 'DK'}
                </span>
                <span className="truncate">
                  {ogTitle || 'DeveloprKit'} — App
                </span>
              </div>
              <div className="h-2 rounded-b-lg bg-white dark:bg-zinc-950" />
            </div>

            {/* 16x16, 32x32, 64x64 Scale Grid */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { px: 16, font: 8, label: '16 × 16' },
                { px: 32, font: 14, label: '32 × 32' },
                { px: 64, font: 26, label: '64 × 64' },
              ].map((item) => (
                <div
                  key={item.px}
                  className="flex flex-col items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50/70 py-6 dark:border-zinc-800 dark:bg-zinc-900/40"
                >
                  <div className="flex h-20 items-center justify-center">
                    <div
                      className="flex items-center justify-center font-sans font-bold shadow-sm"
                      style={{
                        width: item.px,
                        height: item.px,
                        fontSize:
                          (favMark || 'DK').length >= 2
                            ? Math.max(7, item.font * 0.88)
                            : item.font,
                        backgroundColor: favBg,
                        color: favTextColor,
                        borderRadius: activeShapeObj.radiusCss,
                      }}
                    >
                      {(favMark || 'DK').trim() || 'DK'}
                    </div>
                  </div>
                  <span className="mt-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Copyable SVG / HTML Preview */}
            <pre className="overflow-x-auto rounded-lg border border-zinc-200 bg-zinc-50 p-3 font-mono text-[11px] leading-relaxed text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              <code>{faviconLinkHtml}</code>
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

