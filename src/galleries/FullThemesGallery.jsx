// ============================================================================
// Full Themes / DESIGN.md Gallery — DeveloprKit (Chunk 5)
// Features:
//   - 8 complete starter design systems from src/data/themes.js
//   - Live mini landing-page preview rendered with each theme's exact tokens,
//     fonts, border radius, borders, and shadows
//   - Palette swatches (click any swatch to copy hex) + font lockup metadata
//   - 1-click "Copy DESIGN.md" and "Download .md" for AI coding agents
// Add or customize themes inside src/data/themes.js.
// ============================================================================

import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Copy,
  Download,
  Check,
  Sparkles,
} from 'lucide-react';
import { STARTER_THEMES, buildDesignMarkdown } from '../data/themes.js';

// Google Fonts needed by the 8 starter themes (Inter is already loaded in index.html)
const GOOGLE_THEME_FONTS = [
  'Plus Jakarta Sans',
  'Space Grotesk',
  'DM Sans',
  'Playfair Display',
  'Sora',
  'Outfit',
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

export default function FullThemesGallery({ onShowToast }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState('');

  useEffect(() => {
    ensureThemeFontsLoaded();
  }, []);

  const filteredThemes = useMemo(() => {
    const clean = searchQuery.trim().toLowerCase();
    if (!clean) return STARTER_THEMES;
    return STARTER_THEMES.filter(
      (theme) =>
        theme.name.toLowerCase().includes(clean) ||
        theme.tagline.toLowerCase().includes(clean) ||
        theme.headingFont.toLowerCase().includes(clean) ||
        theme.bodyFont.toLowerCase().includes(clean)
    );
  }, [searchQuery]);

  const copyText = async (text, toastText, flashKey) => {
    try {
      await navigator.clipboard.writeText(text);
      onShowToast(toastText);
      setCopiedId(flashKey);
      setTimeout(() => {
        setCopiedId((current) => (current === flashKey ? '' : current));
      }, 1200);
    } catch {
      onShowToast('Clipboard unavailable — please copy manually.');
    }
  };

  const handleDownloadMarkdown = (theme) => {
    const markdown = buildDesignMarkdown(theme);
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${theme.slug}-DESIGN.md`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);

    onShowToast(`Downloaded ${theme.slug}-DESIGN.md`);
  };

  return (
    <div className="mt-5 space-y-5">
      {/* --------------------------------------------------------------------
          Top Bar: Search Themes & Overview Badge
         -------------------------------------------------------------------- */}
      <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-zinc-50/60 p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4 dark:border-zinc-800 dark:bg-zinc-900/30">
        <div className="relative w-full sm:max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search themes (e.g. Linear, Brutalist, Serif)..."
            className="h-9 w-full rounded-lg border border-zinc-200 bg-white pl-8 pr-3 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600"
          />
        </div>

        <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
          <Sparkles className="h-3.5 w-3.5" />
          <span>
            {filteredThemes.length} complete{' '}
            <code className="font-mono text-[11px]">DESIGN.md</code> blueprints
          </span>
        </div>
      </div>

      {/* --------------------------------------------------------------------
          Themes Grid
         -------------------------------------------------------------------- */}
      {filteredThemes.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-10 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/30 dark:text-zinc-400">
          No themes match &ldquo;{searchQuery}&rdquo;. Try clearing the search box.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filteredThemes.map((theme) => {
            const isCopied = copiedId === `${theme.id}-md`;
            const { tokens } = theme;

            return (
              <article
                key={theme.id}
                className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
              >
                {/* Card Header */}
                <div className="flex items-center justify-between gap-2 border-b border-zinc-100 px-4 py-3 dark:border-zinc-900">
                  <div className="min-w-0">
                    <h3 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      {theme.name}
                    </h3>
                    <p className="mt-0.5 truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                      {theme.tagline}
                    </p>
                  </div>
                  <span className="shrink-0 rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                    {theme.radius}
                  </span>
                </div>

                {/* Realistic Mini Landing-Page Preview */}
                <div className="p-3.5">
                  <div
                    className="overflow-hidden p-4 transition-all"
                    style={{
                      backgroundColor: tokens.bg,
                      color: tokens.text,
                      borderRadius: theme.radius,
                      border: theme.borderStyle,
                      boxShadow: theme.shadow,
                      fontFamily: `'${theme.bodyFont}', ${theme.bodyFallback}`,
                    }}
                  >
                    {/* Mini Navbar */}
                    <div
                      className="flex items-center justify-between pb-3"
                      style={{ borderBottom: `1px solid ${tokens.border}` }}
                    >
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold">
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: tokens.accent }}
                        />
                        <span>{theme.name}</span>
                      </div>
                      <div
                        className="flex items-center gap-3 text-[10px]"
                        style={{ color: tokens.muted }}
                      >
                        <span>Docs</span>
                        <span>Pricing</span>
                        <span
                          className="px-2 py-0.5 font-medium"
                          style={{
                            backgroundColor: tokens.accent,
                            color: tokens.accentText,
                            borderRadius: theme.radius,
                          }}
                        >
                          Start
                        </span>
                      </div>
                    </div>

                    {/* Mini Hero + Elevated Card */}
                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-5 sm:items-center">
                      <div className="sm:col-span-3">
                        <div
                          className="text-base font-bold leading-snug tracking-tight"
                          style={{
                            fontFamily: `'${theme.headingFont}', ${theme.headingFallback}`,
                          }}
                        >
                          Craft clarity into every pixel.
                        </div>
                        <p
                          className="mt-1 text-[11px] leading-relaxed"
                          style={{ color: tokens.muted }}
                        >
                          Balanced color tokens, radius, and typography ready to ship.
                        </p>
                        <div className="mt-3 flex items-center gap-2">
                          <span
                            className="inline-block px-2.5 py-1 text-[10px] font-semibold"
                            style={{
                              backgroundColor: tokens.accent,
                              color: tokens.accentText,
                              borderRadius: theme.radius,
                              border:
                                theme.id === 'gumroad-brutalist'
                                  ? '2px solid #000000'
                                  : 'none',
                            }}
                          >
                            Launch App
                          </span>
                          <span
                            className="inline-block px-2.5 py-1 text-[10px] font-medium"
                            style={{
                              backgroundColor: tokens.surface,
                              color: tokens.text,
                              borderRadius: theme.radius,
                              border: theme.borderStyle,
                            }}
                          >
                            Learn more
                          </span>
                        </div>
                      </div>

                      {/* Mini Feature Card */}
                      <div
                        className="p-3 sm:col-span-2"
                        style={{
                          backgroundColor: tokens.surface,
                          borderRadius: theme.radius,
                          border: theme.borderStyle,
                        }}
                      >
                        <div
                          className="font-mono text-[9px] uppercase tracking-wider"
                          style={{ color: tokens.muted }}
                        >
                          Active Tokens
                        </div>
                        <div className="mt-1 text-xs font-semibold">
                          WCAG AA+
                        </div>
                        <div
                          className="mt-1 text-[10px]"
                          style={{ color: tokens.muted }}
                        >
                          {theme.headingFont} + {theme.bodyFont}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Swatches & Typography Summary */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 pb-3">
                  <div className="flex items-center gap-1.5">
                    {theme.swatches.map((hex, index) => (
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
                    {theme.headingFont} / {theme.bodyFont}
                  </span>
                </div>

                {/* Bottom Actions: Copy DESIGN.md & Download .md */}
                <div className="mt-auto grid grid-cols-2 gap-2 border-t border-zinc-100 bg-zinc-50/50 p-2.5 dark:border-zinc-900 dark:bg-zinc-900/20">
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        buildDesignMarkdown(theme),
                        `Copied DESIGN.md blueprint for ${theme.name}.`,
                        `${theme.id}-md`
                      )
                    }
                    className="inline-flex h-8 items-center justify-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                  >
                    {isCopied ? (
                      <Check className="h-3 w-3 text-emerald-500" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    <span>{isCopied ? 'Copied DESIGN.md' : 'Copy DESIGN.md'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDownloadMarkdown(theme)}
                    className="inline-flex h-8 items-center justify-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                  >
                    <Download className="h-3 w-3" />
                    <span>Download .md</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

