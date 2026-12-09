// ============================================================================
// Font Pairings Gallery — DeveloprKit (Chunk 3)
// Features:
//   - 16 hand-picked starter Google Font pairings tagged by vibe
//   - Fetches live MIT Google Fonts category manifests (serif, sans-serif,
//     display, monospace) and caches them in sessionStorage
//   - "Shuffle 12 New Pairings" generates fresh Heading + Body combinations
//   - Dynamically injects deduplicated Google Fonts <link> tags into <head>
//   - Search by font name or vibe, Vibe filter pills, live "Preview Text" box
//   - 1-click "Copy CSS + Link" and "Copy AI Prompt" with Toast feedback
// Customize starter pairings in STARTER_PAIRINGS or recipes below.
// ============================================================================

import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Shuffle,
  Copy,
  Sparkles,
  Check,
  Type as TypeIcon,
  Plus,
} from 'lucide-react';

const GOOGLE_FONTS_BASE =
  'https://cdn.jsdelivr.net/gh/hasinhayder/google-fonts@latest/categories';
const FONT_MANIFEST_URLS = {
  serif: `${GOOGLE_FONTS_BASE}/serif/fonts.json`,
  sans: `${GOOGLE_FONTS_BASE}/sans-serif/fonts.json`,
  display: `${GOOGLE_FONTS_BASE}/display/fonts.json`,
  mono: `${GOOGLE_FONTS_BASE}/monospace/fonts.json`,
};
const SESSION_CACHE_KEY = 'developrkit-google-fonts-v1';

const VIBE_FILTERS = ['All', 'SaaS', 'Editorial', 'Minimal', 'Bold', 'Mono'];

const DEFAULT_HEADLINE = 'Design interfaces that feel effortless.';
const DEFAULT_BODY =
  'Thoughtful typography builds instant trust, clear hierarchy, and calm reading rhythm across every screen.';

// Built-in category fallback so Shuffle works even if offline
const FALLBACK_CATALOG = {
  serif: [
    'Playfair Display',
    'Instrument Serif',
    'Fraunces',
    'Cormorant Garamond',
    'Lora',
    'Newsreader',
    'DM Serif Display',
    'Libre Baskerville',
    'Merriweather',
    'Bitter',
  ],
  sans: [
    'Inter',
    'Plus Jakarta Sans',
    'DM Sans',
    'Work Sans',
    'Source Sans 3',
    'Lato',
    'Manrope',
    'Public Sans',
    'Open Sans',
    'IBM Plex Sans',
    'Rubik',
    'Nunito Sans',
  ],
  display: [
    'Space Grotesk',
    'Syne',
    'Bricolage Grotesque',
    'Outfit',
    'Sora',
    'Archivo Black',
    'Unbounded',
    'Clash Display',
    'Bebas Neue',
    'Anton',
  ],
  mono: [
    'JetBrains Mono',
    'IBM Plex Mono',
    'Fira Code',
    'Space Mono',
    'Source Code Pro',
    'Roboto Mono',
    'Inconsolata',
  ],
};

// ============================================================================
// 16 Iconic Hand-Picked Starter Pairings
// Add or adjust curated pairings here anytime.
// ============================================================================
export const STARTER_PAIRINGS = [
  {
    id: 'starter-playfair-inter',
    heading: 'Playfair Display',
    body: 'Inter',
    headingFallback: 'serif',
    bodyFallback: 'sans-serif',
    headingWeights: '600;700',
    bodyWeights: '400;500',
    vibe: 'Editorial',
    note: 'Classic high-contrast editorial elegance paired with crisp UI readability.',
  },
  {
    id: 'starter-instrument-jakarta',
    heading: 'Instrument Serif',
    body: 'Plus Jakarta Sans',
    headingFallback: 'serif',
    bodyFallback: 'sans-serif',
    headingWeights: '400',
    bodyWeights: '400;500;600',
    vibe: 'Editorial',
    note: 'Refined magazine headline warmth balanced by modern geometric body text.',
  },
  {
    id: 'starter-space-inter',
    heading: 'Space Grotesk',
    body: 'Inter',
    headingFallback: 'sans-serif',
    bodyFallback: 'sans-serif',
    headingWeights: '600;700',
    bodyWeights: '400;500',
    vibe: 'SaaS',
    note: 'Sharp developer-first SaaS character with ultra-clean body legibility.',
  },
  {
    id: 'starter-syne-dm',
    heading: 'Syne',
    body: 'DM Sans',
    headingFallback: 'sans-serif',
    bodyFallback: 'sans-serif',
    headingWeights: '700',
    bodyWeights: '400;500',
    vibe: 'Bold',
    note: 'Expressive studio display voice grounded by friendly neutral paragraphs.',
  },
  {
    id: 'starter-fraunces-work',
    heading: 'Fraunces',
    body: 'Work Sans',
    headingFallback: 'serif',
    bodyFallback: 'sans-serif',
    headingWeights: '600;700',
    bodyWeights: '400;500',
    vibe: 'Editorial',
    note: 'Soft-serif warmth made for thoughtful storytelling and indie brands.',
  },
  {
    id: 'starter-bricolage-inter',
    heading: 'Bricolage Grotesque',
    body: 'Inter',
    headingFallback: 'sans-serif',
    bodyFallback: 'sans-serif',
    headingWeights: '600;700',
    bodyWeights: '400;500',
    vibe: 'SaaS',
    note: 'Playful yet disciplined product headlines that stand out from defaults.',
  },
  {
    id: 'starter-jetbrains-inter',
    heading: 'JetBrains Mono',
    body: 'Inter',
    headingFallback: 'monospace',
    bodyFallback: 'sans-serif',
    headingWeights: '500;700',
    bodyWeights: '400;500',
    vibe: 'Mono',
    note: 'Technical precision for dev tools, changelogs, and API docs.',
  },
  {
    id: 'starter-outfit-source',
    heading: 'Outfit',
    body: 'Source Sans 3',
    headingFallback: 'sans-serif',
    bodyFallback: 'sans-serif',
    headingWeights: '600;700',
    bodyWeights: '400;500',
    vibe: 'SaaS',
    note: 'Clean modern product voice with airy, easy-to-scan documentation prose.',
  },
  {
    id: 'starter-cormorant-lato',
    heading: 'Cormorant Garamond',
    body: 'Lato',
    headingFallback: 'serif',
    bodyFallback: 'sans-serif',
    headingWeights: '600;700',
    bodyWeights: '400;700',
    vibe: 'Editorial',
    note: 'Poetic display serif paired with approachable humanist sans-serif.',
  },
  {
    id: 'starter-sora-manrope',
    heading: 'Sora',
    body: 'Manrope',
    headingFallback: 'sans-serif',
    bodyFallback: 'sans-serif',
    headingWeights: '600;700',
    bodyWeights: '400;500',
    vibe: 'SaaS',
    note: 'Futuristic fintech geometry matched with smooth, balanced body copy.',
  },
  {
    id: 'starter-archivo-public',
    heading: 'Archivo Black',
    body: 'Public Sans',
    headingFallback: 'sans-serif',
    bodyFallback: 'sans-serif',
    headingWeights: '400',
    bodyWeights: '400;500',
    vibe: 'Bold',
    note: 'High-impact poster headlines paired with crisp civic-grade clarity.',
  },
  {
    id: 'starter-lora-opensans',
    heading: 'Lora',
    body: 'Open Sans',
    headingFallback: 'serif',
    bodyFallback: 'sans-serif',
    headingWeights: '600;700',
    bodyWeights: '400;500',
    vibe: 'Minimal',
    note: 'Calm, welcoming editorial balance built for long-form clarity.',
  },
  {
    id: 'starter-jakarta-inter',
    heading: 'Plus Jakarta Sans',
    body: 'Inter',
    headingFallback: 'sans-serif',
    bodyFallback: 'sans-serif',
    headingWeights: '600;700',
    bodyWeights: '400;500',
    vibe: 'Minimal',
    note: 'Linear-inspired geometric polish with effortless dashboard legibility.',
  },
  {
    id: 'starter-plexmono-plexsans',
    heading: 'IBM Plex Mono',
    body: 'IBM Plex Sans',
    headingFallback: 'monospace',
    bodyFallback: 'sans-serif',
    headingWeights: '500;600',
    bodyWeights: '400;500',
    vibe: 'Mono',
    note: 'Cohesive engineering-grade pairing from the same type family.',
  },
  {
    id: 'starter-unbounded-dm',
    heading: 'Unbounded',
    body: 'DM Sans',
    headingFallback: 'sans-serif',
    bodyFallback: 'sans-serif',
    headingWeights: '600;700',
    bodyWeights: '400;500',
    vibe: 'Bold',
    note: 'Wide, confident hero headlines tempered by clean everyday body copy.',
  },
  {
    id: 'starter-newsreader-inter',
    heading: 'Newsreader',
    body: 'Inter',
    headingFallback: 'serif',
    bodyFallback: 'sans-serif',
    headingWeights: '500;600',
    bodyWeights: '400;500',
    vibe: 'Minimal',
    note: 'Quiet reading craft designed for essays, notes, and product updates.',
  },
];

// ============================================================================
// Google Fonts Injection & Manifest Parsing Helpers
// ============================================================================

// Tracks already-injected font families across re-renders to avoid duplicates
const injectedFonts = new Set(['Inter', 'JetBrains Mono']);

function formatGoogleFontParam(family, weights) {
  const encoded = encodeURIComponent(family).replace(/%20/g, '+');
  if (weights && weights.includes(';')) {
    return `${encoded}:wght@${weights}`;
  }
  return encoded;
}

function buildGoogleFontsHref(family, weights) {
  return `https://fonts.googleapis.com/css2?family=${formatGoogleFontParam(
    family,
    weights
  )}&display=swap`;
}

// Dynamically injects a <link> tag into <head> once per unique font family
function ensureGoogleFontLoaded(family, weights) {
  if (!family || injectedFonts.has(family)) return;
  const existing = document.head.querySelector(
    `link[data-dk-font="${CSS.escape(family)}"]`
  );
  if (existing) {
    injectedFonts.add(family);
    return;
  }

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = buildGoogleFontsHref(family, weights);
  link.setAttribute('data-dk-font', family);
  document.head.appendChild(link);
  injectedFonts.add(family);
}

// Normalizes manifest items (supports objects with .family/.name or raw strings)
function extractFontNames(payload) {
  if (!payload) return [];
  const rawList = Array.isArray(payload)
    ? payload
    : Array.isArray(payload.fonts)
      ? payload.fonts
      : Object.keys(payload);

  const names = [];
  for (const item of rawList) {
    let rawName = '';
    if (typeof item === 'string') {
      rawName = item;
    } else if (item && typeof item === 'object') {
      rawName = item.family || item.name || item.font || '';
    }
    const trimmed = String(rawName).trim();
    if (!trimmed) continue;

    // Convert hyphenated slugs (if any) to Title Case for Google Fonts CSS2
    const cleanName =
      trimmed.includes('-') && !trimmed.includes(' ')
        ? trimmed
            .split('-')
            .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
            .join(' ')
        : trimmed;

    names.push(cleanName);
  }
  return Array.from(new Set(names));
}

function pickRandom(list) {
  if (!list || list.length === 0) return 'Inter';
  return list[Math.floor(Math.random() * list.length)];
}

// Generates 12 fresh Heading + Body pairings using category contrast recipes
function generateRandomPairings(catalog, count = 12) {
  const recipes = [
    {
      vibe: 'Editorial',
      pickHeading: () => pickRandom(catalog.serif),
      pickBody: () => pickRandom(catalog.sans),
      headingFallback: 'serif',
      bodyFallback: 'sans-serif',
      note: 'Fresh serif heading paired with clean sans-serif reading flow.',
    },
    {
      vibe: 'SaaS',
      pickHeading: () => pickRandom(catalog.sans),
      pickBody: () => pickRandom(catalog.sans),
      headingFallback: 'sans-serif',
      bodyFallback: 'sans-serif',
      note: 'Modern dual sans-serif hierarchy shuffled from Google Fonts.',
    },
    {
      vibe: 'Bold',
      pickHeading: () => pickRandom(catalog.display),
      pickBody: () => pickRandom(catalog.sans),
      headingFallback: 'sans-serif',
      bodyFallback: 'sans-serif',
      note: 'Expressive display header anchored by readable neutral body text.',
    },
    {
      vibe: 'Mono',
      pickHeading: () => pickRandom(catalog.mono),
      pickBody: () => pickRandom(catalog.sans),
      headingFallback: 'monospace',
      bodyFallback: 'sans-serif',
      note: 'Technical monospace headline balanced with crisp UI paragraphs.',
    },
    {
      vibe: 'Minimal',
      pickHeading: () => pickRandom(catalog.serif),
      pickBody: () => pickRandom(catalog.sans),
      headingFallback: 'serif',
      bodyFallback: 'sans-serif',
      note: 'Quiet typographic contrast drawn from live open-source fonts.',
    },
  ];

  const batch = [];
  const usedPairs = new Set();
  const timestamp = Date.now();

  for (let i = 0; i < count; i += 1) {
    const recipe = recipes[i % recipes.length];
    let heading = recipe.pickHeading();
    let body = recipe.pickBody();

    // Ensure heading and body are distinct fonts
    let guard = 0;
    while ((heading === body || usedPairs.has(`${heading}|${body}`)) && guard < 10) {
      heading = recipe.pickHeading();
      body = recipe.pickBody();
      guard += 1;
    }

    usedPairs.add(`${heading}|${body}`);
    batch.push({
      id: `shuffle-${timestamp}-${i}`,
      heading,
      body,
      headingFallback: recipe.headingFallback,
      bodyFallback: recipe.bodyFallback,
      vibe: recipe.vibe,
      isShuffled: true,
      note: recipe.note,
    });
  }

  return batch;
}

// Formats combined Google Fonts <link> + CSS font-family rules
function buildCssSnippet(pairing) {
  const combinedFamilies = [
    formatGoogleFontParam(pairing.heading, pairing.headingWeights),
    pairing.body !== pairing.heading
      ? formatGoogleFontParam(pairing.body, pairing.bodyWeights)
      : null,
  ]
    .filter(Boolean)
    .join('&family=');

  const linkTag = `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${combinedFamilies}&display=swap" />`;

  return [
    `<!-- ${pairing.heading} + ${pairing.body} (${pairing.vibe}) — DeveloprKit -->`,
    linkTag,
    '',
    '<style>',
    '  :root {',
    `    --font-heading: '${pairing.heading}', ${pairing.headingFallback};`,
    `    --font-body: '${pairing.body}', ${pairing.bodyFallback};`,
    '  }',
    '  h1, h2, h3 { font-family: var(--font-heading); }',
    '  body, p, button { font-family: var(--font-body); }',
    '</style>',
  ].join('\n');
}

// Formats a concise AI typography prompt for Cursor / Claude / Antigravity
function buildAiPrompt(pairing) {
  return [
    `Apply the "${pairing.heading} + ${pairing.body}" (${pairing.vibe}) typography pairing:`,
    `- Headings (h1-h3): '${pairing.heading}', ${pairing.headingFallback}`,
    `- Body, UI controls & paragraphs: '${pairing.body}', ${pairing.bodyFallback}`,
    `- Google Fonts import: https://fonts.googleapis.com/css2?family=${formatGoogleFontParam(
      pairing.heading,
      pairing.headingWeights
    )}&family=${formatGoogleFontParam(pairing.body, pairing.bodyWeights)}&display=swap`,
    'Keep heading letter-spacing slightly tight (-0.02em) and body line-height comfortable (1.5-1.65).',
  ].join('\n');
}

// ============================================================================
// Main Gallery Component
// ============================================================================
export default function FontPairingsGallery({
  onShowToast,
  initialSearchSeed,
  starterKit,
  onPinFont,
}) {
  const [catalog, setCatalog] = useState(FALLBACK_CATALOG);
  const [isManifestReady, setIsManifestReady] = useState(false);

  const [shuffledPairings, setShuffledPairings] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (initialSearchSeed?.query) {
      setSearchQuery(initialSearchSeed.query);
      setActiveVibe('All');
    }
  }, [initialSearchSeed]);
  const [activeVibe, setActiveVibe] = useState('All');
  const [previewText, setPreviewText] = useState('');
  const [copiedId, setCopiedId] = useState('');

  // Fetch 4 Google Fonts category manifests once per session
  useEffect(() => {
    let isMounted = true;

    const loadCatalog = async () => {
      try {
        const cached = sessionStorage.getItem(SESSION_CACHE_KEY);
        if (cached) {
          const parsed = JSON.parse(cached);
          if (parsed?.serif?.length && parsed?.sans?.length) {
            if (isMounted) {
              setCatalog(parsed);
              setIsManifestReady(true);
            }
            return;
          }
        }

        const keys = Object.keys(FONT_MANIFEST_URLS);
        const results = await Promise.allSettled(
          keys.map((key) =>
            fetch(FONT_MANIFEST_URLS[key]).then((res) => {
              if (!res.ok) throw new Error(`HTTP ${res.status}`);
              return res.json();
            })
          )
        );

        const nextCatalog = { ...FALLBACK_CATALOG };
        keys.forEach((key, idx) => {
          const outcome = results[idx];
          if (outcome.status === 'fulfilled') {
            const parsedNames = extractFontNames(outcome.value);
            if (parsedNames.length > 0) {
              nextCatalog[key] = parsedNames;
            }
          }
        });

        try {
          sessionStorage.setItem(SESSION_CACHE_KEY, JSON.stringify(nextCatalog));
        } catch {
          // Ignore storage quota errors
        }

        if (isMounted) {
          setCatalog(nextCatalog);
          setIsManifestReady(true);
        }
      } catch {
        if (isMounted) setIsManifestReady(true);
      }
    };

    loadCatalog();
    return () => {
      isMounted = false;
    };
  }, []);

  // Combine newly shuffled pairings (on top) + 16 hand-picked starter pairings
  const allPairings = useMemo(
    () => [...shuffledPairings, ...STARTER_PAIRINGS],
    [shuffledPairings]
  );

  // Filter by vibe pill and search input
  const filteredPairings = useMemo(() => {
    const clean = searchQuery.trim().toLowerCase();

    return allPairings.filter((pair) => {
      if (activeVibe !== 'All' && pair.vibe !== activeVibe) return false;
      if (!clean) return true;

      return (
        pair.heading.toLowerCase().includes(clean) ||
        pair.body.toLowerCase().includes(clean) ||
        pair.vibe.toLowerCase().includes(clean)
      );
    });
  }, [allPairings, searchQuery, activeVibe]);

  // Dynamically load Google Fonts stylesheets for currently visible cards
  useEffect(() => {
    filteredPairings.forEach((pair) => {
      ensureGoogleFontLoaded(pair.heading, pair.headingWeights);
      ensureGoogleFontLoaded(pair.body, pair.bodyWeights);
    });
  }, [filteredPairings]);

  const handleShuffle = () => {
    const fresh = generateRandomPairings(catalog, 12);
    setShuffledPairings(fresh);
    setActiveVibe('All');
    onShowToast('Shuffled 12 fresh Google Font pairings.');
  };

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

  const totalCatalogCount =
    catalog.serif.length +
    catalog.sans.length +
    catalog.display.length +
    catalog.mono.length;

  const activeHeadline = previewText.trim() || DEFAULT_HEADLINE;

  return (
    <div className="mt-5 space-y-5">
      {/* --------------------------------------------------------------------
          Top Controls Bar: Search, Preview Text, Shuffle Button & Vibe Pills
         -------------------------------------------------------------------- */}
      <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-zinc-50/60 p-3 sm:p-4 dark:border-zinc-800 dark:bg-zinc-900/30">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="grid flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2">
            {/* Search Font Name or Vibe */}
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search font name or vibe (e.g. Fraunces, SaaS)..."
                className="h-9 w-full rounded-lg border border-zinc-200 bg-white pl-8 pr-3 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600"
              />
            </div>

            {/* Live Brand / Headline Preview Text Input */}
            <div className="relative">
              <TypeIcon className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={previewText}
                onChange={(event) => setPreviewText(event.target.value)}
                placeholder="Preview Text: type your brand or headline..."
                className="h-9 w-full rounded-lg border border-zinc-200 bg-white pl-8 pr-3 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600"
              />
            </div>
          </div>

          {/* Shuffle 12 New Pairings Button */}
          <div className="flex items-center justify-between gap-2 lg:justify-end">
            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              {filteredPairings.length} pairings ·{' '}
              {isManifestReady
                ? `${totalCatalogCount.toLocaleString()} Google Fonts`
                : 'Loading index...'}
            </span>

            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-zinc-900 bg-zinc-900 px-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>Shuffle 12 New Pairings</span>
            </button>
          </div>
        </div>

        {/* Vibe Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {VIBE_FILTERS.map((vibe) => {
              const isActive = activeVibe === vibe;
              return (
                <button
                  key={vibe}
                  type="button"
                  onClick={() => setActiveVibe(vibe)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                    isActive
                      ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                      : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                  }`}
                >
                  {vibe}
                </button>
              );
            })}
          </div>

          {shuffledPairings.length > 0 && (
            <button
              type="button"
              onClick={() => setShuffledPairings([])}
              className="text-xs font-medium text-zinc-500 underline underline-offset-2 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              Clear shuffled ({shuffledPairings.length})
            </button>
          )}
        </div>
      </div>

      {/* --------------------------------------------------------------------
          Pairings Grid (Mini Hero Cards)
         -------------------------------------------------------------------- */}
      {filteredPairings.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-10 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/30 dark:text-zinc-400">
          No font pairings match &ldquo;{searchQuery}&rdquo; in {activeVibe}. Try clearing the search or switching to All.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredPairings.map((pair) => {
            const cssCopied = copiedId === `${pair.id}-css`;
            const promptCopied = copiedId === `${pair.id}-prompt`;

            return (
              <article
                key={pair.id}
                className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700"
              >
                {/* Card Meta Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 px-4 py-2.5 dark:border-zinc-900">
                  <div className="flex min-w-0 items-center gap-1.5 text-xs">
                    <span className="truncate font-semibold text-zinc-900 dark:text-zinc-100">
                      {pair.heading}
                    </span>
                    <span className="text-zinc-400">+</span>
                    <span className="truncate font-medium text-zinc-600 dark:text-zinc-400">
                      {pair.body}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {pair.isShuffled && (
                      <span className="rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                        Shuffled
                      </span>
                    )}
                    <span className="rounded border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                      {pair.vibe}
                    </span>

                    {onPinFont && (() => {
                      const isPinned =
                        starterKit?.font?.heading === pair.heading &&
                        starterKit?.font?.body === pair.body;
                      return (
                        <button
                          type="button"
                          onClick={() => onPinFont(pair)}
                          className={`inline-flex items-center gap-1 rounded border px-1.5 py-0.5 text-[10px] font-medium transition-colors ${
                            isPinned
                              ? 'border-emerald-500/60 bg-emerald-50 text-emerald-700 dark:border-emerald-500/50 dark:bg-emerald-950/50 dark:text-emerald-300'
                              : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                          }`}
                          title={isPinned ? 'Remove from Starter Kit' : 'Pin font pairing to Starter Kit'}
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

                {/* Live Typography Mini Hero Preview */}
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3
                      style={{
                        fontFamily: `'${pair.heading}', ${pair.headingFallback}`,
                      }}
                      className="text-2xl font-semibold leading-tight tracking-tight text-zinc-900 dark:text-zinc-100"
                    >
                      {activeHeadline}
                    </h3>

                    <p
                      style={{
                        fontFamily: `'${pair.body}', ${pair.bodyFallback}`,
                      }}
                      className="mt-2.5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400"
                    >
                      {DEFAULT_BODY}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 pt-2">
                    <span
                      style={{
                        fontFamily: `'${pair.body}', ${pair.bodyFallback}`,
                      }}
                      className="inline-flex items-center rounded-md border border-zinc-900 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                    >
                      Sample CTA Button
                    </span>

                    <span className="hidden truncate text-[11px] text-zinc-400 sm:inline dark:text-zinc-500">
                      {pair.note}
                    </span>
                  </div>
                </div>

                {/* Bottom Action Buttons: Copy CSS + Link & Copy AI Prompt */}
                <div className="grid grid-cols-2 gap-2 border-t border-zinc-100 bg-zinc-50/50 p-2.5 dark:border-zinc-900 dark:bg-zinc-900/20">
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        buildCssSnippet(pair),
                        `Copied Google Fonts link & CSS for ${pair.heading} + ${pair.body}.`,
                        `${pair.id}-css`
                      )
                    }
                    className="inline-flex h-8 items-center justify-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                  >
                    {cssCopied ? (
                      <Check className="h-3 w-3 text-emerald-500" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    <span>{cssCopied ? 'Copied!' : 'Copy CSS + Link'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        buildAiPrompt(pair),
                        `Copied typography AI prompt for ${pair.heading} + ${pair.body}.`,
                        `${pair.id}-prompt`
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
            );
          })}
        </div>
      )}
    </div>
  );
}

