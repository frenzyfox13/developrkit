// ============================================================================
// CSS & Tailwind Background Patterns Gallery — DeveloprKit (Tools Studio)
// Inspired by MIT Pattern Craft: 16 curated pure-CSS architectural, dot,
// aurora, isometric, noise-grain, and SaaS hero glow presets.
// Features:
//   - Light / Dark canvas preview toggle
//   - Live Accent Color picker + Pattern Opacity slider (10%-100%)
//   - 1-click Copy CSS, Copy Tailwind, and Copy AI Prompt on every preset
// Add or adjust presets in CSS_PATTERN_PRESETS below.
// ============================================================================

import { useMemo, useState } from 'react';
import { Sun, Moon, Copy, Check, Code2, Sparkles } from 'lucide-react';

const NOISE_SVG_URI =
  "data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.22'/%3E%3C/svg%3E";

function hexToRgba(hex, alpha) {
  const clean = String(hex || '#6366F1').replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return `rgba(99, 102, 241, ${alpha})`;
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${Number(alpha.toFixed(3))})`;
}

const CSS_PATTERN_PRESETS = [
  {
    id: 'architectural-grid',
    name: 'Architectural Grid',
    tag: 'Grid · Hairline',
    build: ({ stroke, baseBg }) => ({
      backgroundColor: baseBg,
      backgroundImage: `linear-gradient(to right, ${stroke} 1px, transparent 1px), linear-gradient(to bottom, ${stroke} 1px, transparent 1px)`,
      backgroundSize: '32px 32px',
    }),
  },
  {
    id: 'micro-dot-matrix',
    name: 'Micro-Dot Matrix',
    tag: 'Dots · Minimal',
    build: ({ stroke, baseBg }) => ({
      backgroundColor: baseBg,
      backgroundImage: `radial-gradient(${stroke} 1.25px, transparent 1.25px)`,
      backgroundSize: '14px 14px',
    }),
  },
  {
    id: 'radial-spotlight-glow',
    name: 'Radial Spotlight Glow',
    tag: 'Glow · Center',
    build: ({ glowStrong, glowSoft, baseBg }) => ({
      backgroundColor: baseBg,
      backgroundImage: `radial-gradient(circle at 50% 45%, ${glowStrong} 0%, ${glowSoft} 42%, transparent 74%)`,
    }),
  },
  {
    id: 'diagonal-hairline-stripes',
    name: 'Diagonal Hairline Stripes',
    tag: 'Stripes · 45deg',
    build: ({ stroke, baseBg }) => ({
      backgroundColor: baseBg,
      backgroundImage: `repeating-linear-gradient(45deg, ${stroke} 0, ${stroke} 1px, transparent 1px, transparent 14px)`,
    }),
  },
  {
    id: 'dual-tone-aurora-wash',
    name: 'Dual-Tone Aurora Wash',
    tag: 'Aurora · Ambient',
    build: ({ glowStrong, altGlow, baseBg }) => ({
      backgroundColor: baseBg,
      backgroundImage: `radial-gradient(circle at 18% 20%, ${glowStrong} 0%, transparent 55%), radial-gradient(circle at 82% 82%, ${altGlow} 0%, transparent 58%)`,
    }),
  },
  {
    id: 'isometric-grid',
    name: 'Isometric Grid',
    tag: 'Geometric · 60deg',
    build: ({ stroke, baseBg }) => ({
      backgroundColor: baseBg,
      backgroundImage: `linear-gradient(30deg, ${stroke} 1px, transparent 1px), linear-gradient(150deg, ${stroke} 1px, transparent 1px)`,
      backgroundSize: '28px 16px',
    }),
  },
  {
    id: 'noise-grain-overlay',
    name: 'Noise-Grain Overlay',
    tag: 'Texture · SVG',
    build: ({ glowSoft, baseBg }) => ({
      backgroundColor: baseBg,
      backgroundImage: `url("${NOISE_SVG_URI}"), radial-gradient(circle at 50% 0%, ${glowSoft} 0%, transparent 70%)`,
    }),
  },
  {
    id: 'top-glow-saas-hero',
    name: 'Top-Glow SaaS Hero',
    tag: 'Hero · Zenith',
    build: ({ glowStrong, glowSoft, baseBg }) => ({
      backgroundColor: baseBg,
      backgroundImage: `radial-gradient(ellipse 80% 55% at 50% 0%, ${glowStrong} 0%, ${glowSoft} 45%, transparent 80%)`,
    }),
  },
  {
    id: 'crosshatch-blueprint',
    name: 'Crosshatch Blueprint',
    tag: 'Layered · 64/16px',
    build: ({ stroke, strokeFaint, baseBg }) => ({
      backgroundColor: baseBg,
      backgroundImage: `linear-gradient(to right, ${stroke} 1px, transparent 1px), linear-gradient(to bottom, ${stroke} 1px, transparent 1px), linear-gradient(to right, ${strokeFaint} 1px, transparent 1px), linear-gradient(to bottom, ${strokeFaint} 1px, transparent 1px)`,
      backgroundSize: '64px 64px, 64px 64px, 16px 16px, 16px 16px',
    }),
  },
  {
    id: 'horizon-halo',
    name: 'Bottom Horizon Halo',
    tag: 'Glow · Horizon',
    build: ({ glowStrong, glowSoft, baseBg }) => ({
      backgroundColor: baseBg,
      backgroundImage: `radial-gradient(ellipse 85% 50% at 50% 100%, ${glowStrong} 0%, ${glowSoft} 48%, transparent 80%)`,
    }),
  },
  {
    id: 'radial-fade-matrix',
    name: 'Radial Fade Matrix',
    tag: 'Dots · Masked',
    build: ({ stroke, baseBg }) => ({
      backgroundColor: baseBg,
      backgroundImage: `radial-gradient(${stroke} 1.4px, transparent 1.4px)`,
      backgroundSize: '18px 18px',
      WebkitMaskImage:
        'radial-gradient(ellipse 75% 75% at 50% 50%, #000 35%, transparent 90%)',
      maskImage:
        'radial-gradient(ellipse 75% 75% at 50% 50%, #000 35%, transparent 90%)',
    }),
  },
  {
    id: 'vertical-beam-columns',
    name: 'Vertical Beam Columns',
    tag: 'Columns · SaaS',
    build: ({ stroke, glowSoft, baseBg }) => ({
      backgroundColor: baseBg,
      backgroundImage: `linear-gradient(to bottom, ${glowSoft} 0%, transparent 75%), linear-gradient(to right, ${stroke} 1px, transparent 1px)`,
      backgroundSize: '100% 100%, 40px 40px',
    }),
  },
  {
    id: 'micro-checkerboard',
    name: 'Micro Checkerboard',
    tag: 'Tile · Matte',
    build: ({ strokeFaint, baseBg }) => ({
      backgroundColor: baseBg,
      backgroundImage: `conic-gradient(${strokeFaint} 90deg, transparent 90deg 180deg, ${strokeFaint} 180deg 270deg, transparent 270deg)`,
      backgroundSize: '20px 20px',
    }),
  },
  {
    id: 'orbital-corner-wash',
    name: 'Orbital Corner Wash',
    tag: 'Gradient · Crisp',
    build: ({ glowStrong, strokeFaint, baseBg }) => ({
      backgroundColor: baseBg,
      backgroundImage: `radial-gradient(circle at 90% 10%, ${glowStrong} 0%, transparent 52%), repeating-linear-gradient(-45deg, ${strokeFaint} 0, ${strokeFaint} 1px, transparent 1px, transparent 18px)`,
    }),
  },
  {
    id: 'graph-paper-vignette',
    name: 'Graph Paper Vignette',
    tag: 'Grid · Masked',
    build: ({ stroke, baseBg }) => ({
      backgroundColor: baseBg,
      backgroundImage: `linear-gradient(to right, ${stroke} 1px, transparent 1px), linear-gradient(to bottom, ${stroke} 1px, transparent 1px)`,
      backgroundSize: '24px 24px',
      WebkitMaskImage:
        'radial-gradient(ellipse at center, #000 45%, transparent 92%)',
      maskImage:
        'radial-gradient(ellipse at center, #000 45%, transparent 92%)',
    }),
  },
  {
    id: 'concentric-ripple-halo',
    name: 'Concentric Ripple Halo',
    tag: 'Rings · Radial',
    build: ({ stroke, strokeFaint, baseBg }) => ({
      backgroundColor: baseBg,
      backgroundImage: `repeating-radial-gradient(circle at 50% 50%, ${stroke} 0, ${stroke} 1px, ${strokeFaint} 1px, transparent 22px)`,
    }),
  },
];

function formatPresetCss(preset, styleObj) {
  const lines = [
    `/* ${preset.name} (${preset.tag}) — DeveloprKit */`,
    '.pattern-surface {',
    `  background-color: ${styleObj.backgroundColor};`,
    `  background-image: ${styleObj.backgroundImage};`,
  ];
  if (styleObj.backgroundSize) {
    lines.push(`  background-size: ${styleObj.backgroundSize};`);
  }
  if (styleObj.maskImage) {
    lines.push(`  -webkit-mask-image: ${styleObj.WebkitMaskImage};`);
    lines.push(`  mask-image: ${styleObj.maskImage};`);
  }
  lines.push('}');
  return lines.join('\n');
}

function formatPresetTailwind(preset, styleObj) {
  const entries = [
    `    backgroundColor: '${styleObj.backgroundColor}',`,
    `    backgroundImage: '${styleObj.backgroundImage}',`,
  ];
  if (styleObj.backgroundSize) {
    entries.push(`    backgroundSize: '${styleObj.backgroundSize}',`);
  }
  if (styleObj.maskImage) {
    entries.push(`    WebkitMaskImage: '${styleObj.WebkitMaskImage}',`);
    entries.push(`    maskImage: '${styleObj.maskImage}',`);
  }

  return [
    `{/* ${preset.name} — Tailwind + inline pattern tokens */}`,
    '<div',
    '  className="relative min-h-[320px] w-full overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-800"',
    '  style={{',
    ...entries,
    '  }}',
    '>',
    '  {/* Section content */}',
    '</div>',
  ].join('\n');
}

function formatPresetAiPrompt(preset, styleObj, isDark) {
  return [
    `Apply the "${preset.name}" (${preset.tag}, ${isDark ? 'dark' : 'light'} mode) CSS background pattern behind this section:`,
    '- Keep foreground text crisp (WCAG AA+) and place content inside a relative z-10 wrapper above the background pattern.',
    '',
    'CSS implementation:',
    '```css',
    formatPresetCss(preset, styleObj),
    '```',
  ].join('\n');
}

export default function CssPatternsGallery({ copyText, copiedKey }) {
  const [isDarkCanvas, setIsDarkCanvas] = useState(true);
  const [accentHex, setAccentHex] = useState('#6366F1');
  const [opacityPct, setOpacityPct] = useState(30);

  const resolvedCards = useMemo(() => {
    const baseBg = isDarkCanvas ? '#09090B' : '#FFFFFF';
    const alpha = opacityPct / 100;
    const stroke = hexToRgba(accentHex, Math.min(1, alpha));
    const strokeFaint = hexToRgba(accentHex, Math.max(0.04, alpha * 0.45));
    const glowStrong = hexToRgba(accentHex, Math.min(0.65, alpha * 0.95));
    const glowSoft = hexToRgba(accentHex, Math.max(0.05, alpha * 0.35));
    const altGlow = isDarkCanvas
      ? `rgba(6, 182, 212, ${Number((alpha * 0.65).toFixed(3))})`
      : `rgba(14, 165, 233, ${Number((alpha * 0.45).toFixed(3))})`;

    return CSS_PATTERN_PRESETS.map((preset) => {
      const styleObj = preset.build({
        stroke,
        strokeFaint,
        glowStrong,
        glowSoft,
        altGlow,
        baseBg,
      });
      return {
        preset,
        styleObj,
        css: formatPresetCss(preset, styleObj),
        tailwind: formatPresetTailwind(preset, styleObj),
        aiPrompt: formatPresetAiPrompt(preset, styleObj, isDarkCanvas),
      };
    });
  }, [isDarkCanvas, accentHex, opacityPct]);

  return (
    <div className="space-y-4">
      {/* Shared Controls Bar: Light/Dark Toggle + Accent Picker + Opacity Slider */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Pattern preview mode"
            className="inline-flex rounded-lg border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900"
          >
            <button
              type="button"
              onClick={() => setIsDarkCanvas(false)}
              className={`inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-2.5 text-[11px] font-medium transition-colors ${
                !isDarkCanvas
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              <Sun className="h-3 w-3 shrink-0" />
              <span>Light</span>
            </button>
            <button
              type="button"
              onClick={() => setIsDarkCanvas(true)}
              className={`inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-2.5 text-[11px] font-medium transition-colors ${
                isDarkCanvas
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              <Moon className="h-3 w-3 shrink-0" />
              <span>Dark</span>
            </button>
          </div>

          <label className="inline-flex h-8 cursor-pointer items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs dark:border-zinc-800 dark:bg-zinc-900">
            <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
              Accent
            </span>
            <input
              type="color"
              value={accentHex}
              onChange={(e) => setAccentHex(e.target.value.toUpperCase())}
              className="h-4 w-5 cursor-pointer rounded border-0 bg-transparent p-0"
              aria-label="Pattern accent color"
            />
            <span className="font-mono text-[11px] font-medium text-zinc-800 dark:text-zinc-200">
              {accentHex}
            </span>
          </label>
        </div>

        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
            <span className="whitespace-nowrap text-[11px]">Opacity</span>
            <input
              type="range"
              min={10}
              max={100}
              step={5}
              value={opacityPct}
              onChange={(e) => setOpacityPct(Number(e.target.value))}
              className="w-28 accent-zinc-900 dark:accent-zinc-100"
              aria-label="Pattern opacity"
            />
            <span className="w-9 font-mono text-[11px] font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
              {opacityPct}%
            </span>
          </label>
        </div>
      </div>

      {/* 16 Curated CSS / Tailwind Background Presets Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {resolvedCards.map(({ preset, styleObj, css, tailwind, aiPrompt }) => (
          <article
            key={preset.id}
            className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
          >
            {/* Live Preview Canvas */}
            <div
              className={`relative flex h-32 items-end justify-between overflow-hidden border-b border-zinc-100 p-3 dark:border-zinc-900 ${
                isDarkCanvas ? 'bg-zinc-950' : 'bg-white'
              }`}
            >
              <div className="absolute inset-0" style={styleObj} />
              <span
                className={`relative z-10 rounded-md border px-2 py-0.5 font-mono text-[10px] font-medium backdrop-blur-sm ${
                  isDarkCanvas
                    ? 'border-white/15 bg-black/50 text-zinc-200'
                    : 'border-black/10 bg-white/80 text-zinc-700'
                }`}
              >
                {preset.tag}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between p-3">
              <div>
                <h4 className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  {preset.name}
                </h4>
                <p className="mt-0.5 font-mono text-[10px] text-zinc-400">
                  MIT · Pattern Craft
                </p>
              </div>

              <div className="mt-3 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      css,
                      `Copied CSS for ${preset.name}!`,
                      `pc-css-${preset.id}`
                    )
                  }
                  className="inline-flex h-8 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-md bg-zinc-900 px-2.5 text-[10px] font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                >
                  {copiedKey === `pc-css-${preset.id}` ? (
                    <Check className="h-3 w-3 shrink-0 text-emerald-400 dark:text-emerald-600" />
                  ) : (
                    <Copy className="h-3 w-3 shrink-0" />
                  )}
                  <span>CSS</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      tailwind,
                      `Copied Tailwind snippet for ${preset.name}!`,
                      `pc-tw-${preset.id}`
                    )
                  }
                  className="inline-flex h-8 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2 text-[10px] font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                >
                  {copiedKey === `pc-tw-${preset.id}` ? (
                    <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                  ) : (
                    <Code2 className="h-3 w-3 shrink-0" />
                  )}
                  <span>Tailwind</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      aiPrompt,
                      `Copied AI prompt for ${preset.name}!`,
                      `pc-ai-${preset.id}`
                    )
                  }
                  className="inline-flex h-8 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2.5 text-[10px] font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
                >
                  {copiedKey === `pc-ai-${preset.id}` ? (
                    <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                  ) : (
                    <Sparkles className="h-3 w-3 shrink-0" />
                  )}
                  <span>AI Prompt</span>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

