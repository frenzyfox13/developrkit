// ============================================================================
// Open-Source Alternatives Gallery — DeveloprKit
// Calm, logo-first Paid -> Open-Source directory inspired by awesomeosai.com:
//   - Search + Category pills (with live counts) + Stackable Quick-Filter Chips
//     (Self-host, Local-first, Docker, MIT License, Apache-2.0)
//   - 3-card Starter Stacks strip with overlapped mini logo chips, click-to-
//     filter & direct deep-link sharing (?tab=alternatives&item=<stack-slug>)
//   - Logo-swap cards (40x40 muted Paid -> 44x44 brand-tinted OSS) with
//     cached GitHub ★ badge (24h TTL, silent fallback), quiet license pill,
//     and decluttered action bar (Visit ↗ + GitHub + Copy Link)
//   - Quiet "Suggest a Swap ↗" GitHub Issue footer bar
// Add or update swaps & stacks inside src/data/alternatives.js.
// ============================================================================

import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  X,
  ArrowRight,
  ArrowUpRight,
  Link2,
  Check,
  Code2,
  Star,
  Layers,
  ExternalLink,
} from 'lucide-react';
import {
  ALTERNATIVE_CATEGORIES,
  OSS_ALTERNATIVES,
  QUICK_FILTER_CHIPS,
  STARTER_STACKS,
} from '../data/alternatives.js';
import {
  fetchGitHubStars,
  formatStarCount,
  getCachedStarCount,
} from '../utils/githubStars.js';
import ViewModeToggle from '../components/ViewModeToggle.jsx';

const CANONICAL_SITE_URL = 'https://developrkit.netlify.app';
const ICONIFY_SIMPLE_ICONS_BASE = 'https://api.iconify.design/simple-icons';
const SUGGEST_ISSUE_URL =
  'https://github.com/frenzyfox13/developrkit/issues/new?title=Alternative%20Swap%3A%20%5BPaid%5D%20%E2%86%92%20%5BOSS%5D&body=Paid%20tool%3A%0AOpen-source%20alternative%3A%0AOfficial%20URL%3A%0AGitHub%20URL%3A%0ALicense%3A%0AWhy%20switch%3A';

// Convert "#5B6CFA" into "5B6CFA" for the Iconify color query parameter
function stripHash(hex, fallback = '52525B') {
  return String(hex || fallback).replace(/^#/, '');
}

// Convert "#5B6CFA" into a soft RGBA tint for the OSS icon tile background
function hexToSoftRgba(hex, alpha = 0.1) {
  const clean = stripHash(hex, '52525B');
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return `rgba(82, 82, 91, ${alpha})`;
  const num = parseInt(clean, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// Compact crisp brand icon tile with automatic monogram fallback on load error
function BrandLogoTile({
  slug,
  name,
  variant = 'oss',
  accentHex = '#52525B',
  size = 'md',
}) {
  const [failed, setFailed] = useState(false);

  const initials = String(name || '?')
    .replace(/[^a-zA-Z0-9]/g, '')
    .slice(0, 2)
    .toUpperCase();

  const isPaid = variant === 'paid';
  const iconColor = isPaid ? '71717A' : stripHash(accentHex);
  const iconUrl = slug
    ? `${ICONIFY_SIMPLE_ICONS_BASE}/${encodeURIComponent(slug)}.svg?color=%23${iconColor}`
    : '';
  const showFallback = !iconUrl || failed;

  if (size === 'mini') {
    return (
      <div
        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-white shadow-xs dark:border-zinc-950"
        style={{ backgroundColor: hexToSoftRgba(accentHex, 0.16) }}
        title={name}
      >
        {showFallback ? (
          <span
            className="text-[8px] font-bold leading-none"
            style={{ color: accentHex }}
          >
            {initials.slice(0, 2)}
          </span>
        ) : (
          <img
            src={iconUrl}
            alt={name}
            width={12}
            height={12}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-3 w-3 object-contain"
          />
        )}
      </div>
    );
  }

  if (isPaid) {
    return (
      <div
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-100/80 opacity-55 grayscale transition-opacity dark:border-zinc-800 dark:bg-zinc-900"
        title={name}
      >
        {showFallback ? (
          <span className="text-[11px] font-semibold tracking-tight text-zinc-500 dark:text-zinc-400">
            {initials}
          </span>
        ) : (
          <img
            src={iconUrl}
            alt={`${name} logo`}
            width={20}
            height={20}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-5 w-5 object-contain"
          />
        )}
      </div>
    );
  }

  return (
    <div
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 group-hover:shadow-sm"
      style={{
        backgroundColor: hexToSoftRgba(accentHex, 0.11),
        borderColor: hexToSoftRgba(accentHex, 0.28),
      }}
      title={name}
    >
      {showFallback ? (
        <span
          className="text-xs font-bold tracking-tight"
          style={{ color: accentHex }}
        >
          {initials}
        </span>
      ) : (
        <img
          src={iconUrl}
          alt={`${name} logo`}
          width={22}
          height={22}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-[22px] w-[22px] object-contain"
        />
      )}
    </div>
  );
}

export default function AlternativesGallery({
  searchQuery = '',
  onSearchChange,
  initialSearchSeed = null,
  showToast,
}) {
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeChips, setActiveChips] = useState([]);
  const [activeStackSlug, setActiveStackSlug] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [copiedSlug, setCopiedSlug] = useState('');
  const [highlightedSlug, setHighlightedSlug] = useState('');
  const [starCounts, setStarCounts] = useState(() => {
    const initial = {};
    OSS_ALTERNATIVES.forEach((item) => {
      const cached = getCachedStarCount(item.githubUrl);
      if (cached !== null) initial[item.slug] = cached;
    });
    return initial;
  });

  // Fetch uncached GitHub star counts in the background (staggered gently, silent fallback)
  useEffect(() => {
    let cancelled = false;
    const missing = OSS_ALTERNATIVES.filter(
      (item) => getCachedStarCount(item.githubUrl) === null
    );
    if (missing.length === 0) return undefined;

    const timerIds = [];
    missing.forEach((item, index) => {
      const id = setTimeout(() => {
        if (cancelled) return;
        fetchGitHubStars(item.githubUrl).then((count) => {
          if (!cancelled && typeof count === 'number') {
            setStarCounts((prev) =>
              prev[item.slug] === count ? prev : { ...prev, [item.slug]: count }
            );
          }
        });
      }, index * 120);
      timerIds.push(id);
    });

    return () => {
      cancelled = true;
      timerIds.forEach(clearTimeout);
    };
  }, []);

  // Keep local search in sync with App.jsx or Ctrl+K jump seed
  useEffect(() => {
    setLocalQuery(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    if (initialSearchSeed?.query) {
      if (onSearchChange) {
        onSearchChange(initialSearchSeed.query);
      } else {
        setLocalQuery(initialSearchSeed.query);
      }
      setActiveCategory('All');
      setActiveStackSlug('');
    }
  }, [initialSearchSeed, onSearchChange]);

  const activeQuery = onSearchChange ? searchQuery : localQuery;

  const updateQuery = (value) => {
    if (onSearchChange) {
      onSearchChange(value);
    } else {
      setLocalQuery(value);
    }
  };

  // Deep-link auto-focus for /alternatives/<slug> OR ?tab=alternatives&item=<slug>
  useEffect(() => {
    let targetSlug = '';
    try {
      const pathMatch = window.location.pathname.match(/^\/alternatives\/([^/]+)\/?$/i);
      if (pathMatch && pathMatch[1]) {
        targetSlug = decodeURIComponent(pathMatch[1]).trim();
      } else {
        targetSlug = (
          new URLSearchParams(window.location.search).get('item') || ''
        ).trim();
      }
    } catch {
      return undefined;
    }

    if (!targetSlug) return undefined;

    const stackMatch = STARTER_STACKS.find((s) => s.slug === targetSlug);
    if (stackMatch) {
      setActiveCategory('All');
      setActiveChips([]);
      setActiveStackSlug(stackMatch.slug);
      setHighlightedSlug(stackMatch.slug);

      const scrollTimer = setTimeout(() => {
        const el = document.getElementById(`alt-${stackMatch.slug}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 120);

      const clearTimer = setTimeout(() => {
        setHighlightedSlug((curr) => (curr === stackMatch.slug ? '' : curr));
      }, 2200);

      return () => {
        clearTimeout(scrollTimer);
        clearTimeout(clearTimer);
      };
    }

    const match = OSS_ALTERNATIVES.find((entry) => entry.slug === targetSlug);
    if (!match) return undefined;

    setActiveCategory('All');
    setActiveChips([]);
    setActiveStackSlug('');
    setHighlightedSlug(match.slug);

    const scrollTimer = setTimeout(() => {
      const el = document.getElementById(`alt-${match.slug}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 120);

    const clearRingTimer = setTimeout(() => {
      setHighlightedSlug((current) =>
        current === match.slug ? '' : current
      );
    }, 2200);

    return () => {
      clearTimeout(scrollTimer);
      clearTimeout(clearRingTimer);
    };
  }, []);

  const toggleChip = (chipId) => {
    setActiveStackSlug('');
    setActiveChips((prev) =>
      prev.includes(chipId)
        ? prev.filter((id) => id !== chipId)
        : [...prev, chipId]
    );
  };

  const handleToggleStack = (stack) => {
    setActiveCategory('All');
    setActiveChips([]);
    setActiveStackSlug((prev) => (prev === stack.slug ? '' : stack.slug));
  };

  const matchesQuickChips = (item) => {
    if (activeChips.length === 0) return true;
    const tagChips = activeChips.filter((id) =>
      QUICK_FILTER_CHIPS.some((c) => c.id === id && c.type === 'tag')
    );
    const licenseChips = activeChips.filter((id) =>
      QUICK_FILTER_CHIPS.some((c) => c.id === id && c.type === 'license')
    );

    const tagsOk = tagChips.every((tag) => (item.tags || []).includes(tag));
    const licenseOk =
      licenseChips.length === 0 || licenseChips.includes(item.license);
    return tagsOk && licenseOk;
  };

  // Category counts respecting active search & quick-filter chips
  const categoryCounts = useMemo(() => {
    const clean = activeQuery.trim().toLowerCase();
    const counts = Object.fromEntries(
      ALTERNATIVE_CATEGORIES.map((cat) => [cat, 0])
    );

    OSS_ALTERNATIVES.forEach((item) => {
      if (!matchesQuickChips(item)) return;
      const hay =
        `${item.paidName} ${item.ossName} ${item.license} ${item.category} ${item.whySwitch} ${(item.tags || []).join(' ')}`.toLowerCase();
      if (!clean || hay.includes(clean)) {
        counts.All += 1;
        if (counts[item.category] !== undefined) {
          counts[item.category] += 1;
        }
      }
    });

    return counts;
  }, [activeQuery, activeChips]);

  const activeStack = useMemo(
    () => STARTER_STACKS.find((s) => s.slug === activeStackSlug) || null,
    [activeStackSlug]
  );

  const filteredAlternatives = useMemo(() => {
    const clean = activeQuery.trim().toLowerCase();

    return OSS_ALTERNATIVES.filter((item) => {
      if (activeStack && !activeStack.items.includes(item.slug)) {
        return false;
      }
      if (activeCategory !== 'All' && item.category !== activeCategory) {
        return false;
      }
      if (!matchesQuickChips(item)) {
        return false;
      }
      if (!clean) return true;

      return (
        item.paidName.toLowerCase().includes(clean) ||
        item.ossName.toLowerCase().includes(clean) ||
        item.license.toLowerCase().includes(clean) ||
        item.category.toLowerCase().includes(clean) ||
        item.whySwitch.toLowerCase().includes(clean) ||
        item.slug.toLowerCase().includes(clean) ||
        (item.tags || []).some((tag) => tag.toLowerCase().includes(clean))
      );
    });
  }, [activeQuery, activeCategory, activeChips, activeStack]);

  // Copies clean canonical SEO URL for X replies & bookmarks
  const handleCopyShareLink = async (slug, label) => {
    const shareUrl = `${CANONICAL_SITE_URL}/alternatives/${encodeURIComponent(slug)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedSlug(slug);
      if (showToast) {
        showToast(`Copied link for ${label}!`);
      }
      setTimeout(() => {
        setCopiedSlug((current) => (current === slug ? '' : current));
      }, 1500);
    } catch {
      if (showToast) {
        showToast('Clipboard unavailable — please copy manually.');
      }
    }
  };

  const resetFilters = () => {
    updateQuery('');
    setActiveCategory('All');
    setActiveChips([]);
    setActiveStackSlug('');
  };

  const hasActiveFilters = Boolean(
    activeQuery || activeCategory !== 'All' || activeChips.length > 0 || activeStackSlug
  );

  return (
    <div className="mt-5 space-y-5">
      {/* --------------------------------------------------------------------
          Top Toolbar: Search + Category Pills + Stackable Quick-Filter Chips
         -------------------------------------------------------------------- */}
      <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-zinc-50/60 p-3 sm:p-4 dark:border-zinc-800 dark:bg-zinc-900/30">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={activeQuery}
              onChange={(event) => {
                setActiveStackSlug('');
                updateQuery(event.target.value);
              }}
              placeholder="Search Figma, n8n, Open WebUI, MIT..."
              className="h-9 w-full rounded-lg border border-zinc-200 bg-white pl-8 pr-8 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600"
            />
            {activeQuery && (
              <button
                type="button"
                onClick={() => updateQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                aria-label="Clear alternatives search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
            <span className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
              <span>Paid</span>
              <ArrowRight className="h-3 w-3 shrink-0 text-zinc-400" />
              <span className="text-zinc-900 dark:text-zinc-100">
                Open Source
              </span>
            </span>

            <ViewModeToggle
              viewMode={viewMode}
              onChange={setViewMode}
              label="Open-Source Alternatives layout view"
            />

            <span className="font-mono text-[11px] tabular-nums text-zinc-500 dark:text-zinc-400">
              {filteredAlternatives.length}{' '}
              {filteredAlternatives.length === 1 ? 'swap' : 'swaps'}
            </span>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/70 pt-2.5 dark:border-zinc-800/80">
          <div className="flex flex-wrap items-center gap-1.5">
            {ALTERNATIVE_CATEGORIES.map((category) => {
              const isActive = activeCategory === category && !activeStackSlug;
              const count = categoryCounts[category] ?? 0;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setActiveStackSlug('');
                    setActiveCategory(category);
                  }}
                  className={`inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                      : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] tabular-nums ${
                      isActive
                        ? 'bg-white/15 text-white dark:bg-zinc-900/15 dark:text-zinc-900'
                        : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-medium text-zinc-500 underline underline-offset-2 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Second Subtle Row: Stackable Quick-Filter Chips */}
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="mr-1 text-[10px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            Filter:
          </span>
          {QUICK_FILTER_CHIPS.map((chip) => {
            const selected = activeChips.includes(chip.id);
            return (
              <button
                key={chip.id}
                type="button"
                onClick={() => toggleChip(chip.id)}
                aria-pressed={selected}
                className={`inline-flex h-7 shrink-0 items-center whitespace-nowrap rounded-full border px-2.5 text-[11px] font-medium transition-colors ${
                  selected
                    ? 'border-sky-600 bg-sky-50 text-sky-800 dark:border-sky-500/70 dark:bg-sky-950/60 dark:text-sky-200'
                    : 'border-zinc-200/80 bg-white/80 text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950/60 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-200'
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* --------------------------------------------------------------------
          3-Card Starter Stacks Strip (Use-case recipes)
         -------------------------------------------------------------------- */}
      <section aria-label="Starter stacks">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-zinc-500 dark:text-zinc-400">
            <Layers className="h-3.5 w-3.5" />
            <span>Starter Stacks</span>
          </div>
          {activeStack && (
            <button
              type="button"
              onClick={() => setActiveStackSlug('')}
              className="text-[11px] font-medium text-sky-700 hover:underline dark:text-sky-300"
            >
              Showing {activeStack.title} · Show all {OSS_ALTERNATIVES.length}
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {STARTER_STACKS.map((stack) => {
            const isSelected = activeStackSlug === stack.slug;
            const isHighlighted = highlightedSlug === stack.slug;
            const isCopied = copiedSlug === stack.slug;
            const members = stack.items
              .map((slug) => OSS_ALTERNATIVES.find((a) => a.slug === slug))
              .filter(Boolean);

            return (
              <div
                key={stack.slug}
                id={`alt-${stack.slug}`}
                role="button"
                tabIndex={0}
                onClick={() => handleToggleStack(stack)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleToggleStack(stack);
                  }
                }}
                className={`group flex cursor-pointer items-center justify-between gap-3 rounded-xl border bg-white px-4 py-3 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm dark:bg-zinc-950 ${
                  isHighlighted
                    ? 'border-sky-500 ring-2 ring-sky-400/50 ring-offset-2 ring-offset-[#FAF8F5] dark:border-sky-400 dark:ring-sky-500/40 dark:ring-offset-zinc-950'
                    : isSelected
                      ? 'border-zinc-900 ring-1 ring-zinc-900/15 dark:border-zinc-100 dark:ring-zinc-100/20'
                      : 'border-zinc-200/90 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      {stack.title}
                    </h3>
                    {isSelected && (
                      <span className="shrink-0 rounded bg-zinc-900 px-1.5 py-0.5 text-[9px] font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">
                        Active
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-zinc-500 dark:text-zinc-400">
                    {stack.subtitle}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {/* Overlapped mini logo chips */}
                  <div className="flex -space-x-2">
                    {members.map((member) => (
                      <BrandLogoTile
                        key={member.slug}
                        slug={member.ossIcon}
                        name={member.ossName}
                        accentHex={member.ossAccent}
                        size="mini"
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      handleCopyShareLink(stack.slug, stack.title);
                    }}
                    title={`Copy share link to ${stack.title}`}
                    aria-label={`Copy share link to ${stack.title}`}
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isCopied
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-600 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400'
                        : 'border-zinc-200 bg-zinc-50 text-zinc-500 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                    }`}
                  >
                    {isCopied ? (
                      <Check className="h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <Link2 className="h-3.5 w-3.5 shrink-0" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* --------------------------------------------------------------------
          Logo-First Comparison Cards Grid
         -------------------------------------------------------------------- */}
      {filteredAlternatives.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-10 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/30 dark:text-zinc-400">
          No open-source alternatives match your filters.{' '}
          <button
            type="button"
            onClick={resetFilters}
            className="font-medium text-zinc-900 underline underline-offset-2 dark:text-zinc-100"
          >
            Show all {OSS_ALTERNATIVES.length} swaps
          </button>
        </div>
      ) : viewMode === 'list' ? (
        /* awesomeosai.com-Style Strict Aligned Table Rows */
        <div className="divide-y divide-zinc-100 overflow-hidden rounded-2xl border border-zinc-200/90 bg-white dark:divide-zinc-900 dark:border-zinc-800 dark:bg-zinc-950">
          {filteredAlternatives.map((item) => {
            const isCopied = copiedSlug === item.slug;
            const isHighlighted = highlightedSlug === item.slug;
            const starCount = starCounts[item.slug];
            const formattedStars =
              typeof starCount === 'number' ? formatStarCount(starCount) : '';

            return (
              <div
                key={item.slug}
                id={`alt-${item.slug}`}
                className={`group flex flex-col gap-2.5 px-4 py-3 transition-colors hover:bg-zinc-50/80 lg:grid lg:grid-cols-[190px_minmax(0,1fr)_88px_72px_84px_auto] lg:items-center lg:gap-4 dark:hover:bg-zinc-900/40 ${
                  isHighlighted
                    ? 'bg-sky-50/60 ring-2 ring-inset ring-sky-400/60 dark:bg-sky-950/30'
                    : ''
                }`}
              >
                {/* Col 1: Mini logo swap + OSS name */}
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex shrink-0 items-center -space-x-1.5">
                    <BrandLogoTile
                      slug={item.paidIcon}
                      name={item.paidName}
                      variant="paid"
                      size="mini"
                    />
                    <BrandLogoTile
                      slug={item.ossIcon}
                      name={item.ossName}
                      variant="oss"
                      accentHex={item.ossAccent}
                      size="mini"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                      {item.ossName}
                    </div>
                    <div className="truncate text-[10px] text-zinc-400 line-through decoration-zinc-400/60 dark:text-zinc-500">
                      {item.paidName}
                    </div>
                  </div>
                </div>

                {/* Col 2: Flex 1-line summary */}
                <p className="min-w-0 truncate text-xs text-zinc-500 dark:text-zinc-400">
                  {item.whySwitch}
                </p>

                {/* Col 3: Primary Language */}
                <span className="hidden truncate font-mono text-[11px] text-zinc-500 lg:block lg:text-right dark:text-zinc-400">
                  {item.language || '—'}
                </span>

                {/* Col 4: Stars */}
                <span className="hidden items-center justify-end gap-1 font-mono text-[11px] tabular-nums text-zinc-600 lg:inline-flex dark:text-zinc-300">
                  {formattedStars ? (
                    <>
                      <Star className="h-3 w-3 shrink-0 text-amber-500" />
                      <span>{formattedStars}</span>
                    </>
                  ) : (
                    <span className="text-zinc-300 dark:text-zinc-700">—</span>
                  )}
                </span>

                {/* Col 5: License pill */}
                <span className="hidden justify-self-end whitespace-nowrap rounded-full border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-500 lg:inline-flex dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                  {item.license}
                </span>

                {/* Col 6: Copy Link + Visit ↗ flush right */}
                <div className="flex shrink-0 items-center justify-end gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyShareLink(
                        item.slug,
                        `${item.paidName} -> ${item.ossName}`
                      )
                    }
                    title="Copy direct link"
                    aria-label={`Copy direct link to ${item.paidName} to ${item.ossName}`}
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isCopied
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-600 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400'
                        : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                    }`}
                  >
                    {isCopied ? (
                      <Check className="h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <Link2 className="h-3.5 w-3.5 shrink-0" />
                    )}
                  </button>

                  <a
                    href={item.ossUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={`Visit ${item.ossName}`}
                    aria-label={`Visit ${item.ossName}`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-900 bg-zinc-900 text-white transition-colors hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                  >
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredAlternatives.map((item) => {
            const isCopied = copiedSlug === item.slug;
            const isHighlighted = highlightedSlug === item.slug;
            const starCount = starCounts[item.slug];
            const formattedStars =
              typeof starCount === 'number' ? formatStarCount(starCount) : '';

            return (
              <article
                key={item.slug}
                id={`alt-${item.slug}`}
                className={`group flex h-full flex-col justify-between rounded-2xl border bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm dark:bg-zinc-950 ${
                  isHighlighted
                    ? 'border-sky-500 ring-2 ring-sky-400/50 ring-offset-2 ring-offset-[#FAF8F5] dark:border-sky-400 dark:ring-sky-500/40 dark:ring-offset-zinc-950'
                    : 'border-zinc-200/90 hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700'
                }`}
              >
                <div>
                  {/* Spacious Logo-Swap Header + Quiet Star & License Pills */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <BrandLogoTile
                        slug={item.paidIcon}
                        name={item.paidName}
                        variant="paid"
                      />
                      <ArrowRight
                        className="h-3.5 w-3.5 shrink-0 text-zinc-300 dark:text-zinc-600"
                        aria-hidden="true"
                      />
                      <BrandLogoTile
                        slug={item.ossIcon}
                        name={item.ossName}
                        variant="oss"
                        accentHex={item.ossAccent}
                      />
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-1.5">
                      {formattedStars && (
                        <span
                          className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] font-medium tabular-nums text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400"
                          title={`${starCount.toLocaleString()} GitHub stars`}
                        >
                          <Star className="h-2.5 w-2.5 shrink-0 text-amber-500" />
                          <span>{formattedStars}</span>
                        </span>
                      )}

                      <span className="inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-zinc-200/80 bg-zinc-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                        {item.license}
                      </span>
                    </div>
                  </div>

                  {/* Strong Typography Hierarchy */}
                  <div className="mt-4">
                    <h3 className="text-[18px] font-semibold leading-snug tracking-tight text-zinc-900 dark:text-zinc-50">
                      {item.ossName}
                    </h3>

                    <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                      <span>
                        Replaces{' '}
                        <span className="text-zinc-400 line-through decoration-zinc-400/70 dark:text-zinc-500">
                          {item.paidName}
                        </span>
                      </span>
                      {item.selfHostable && (
                        <>
                          <span
                            className="text-zinc-300 dark:text-zinc-700"
                            aria-hidden="true"
                          >
                            ·
                          </span>
                          <span>Self-hostable</span>
                        </>
                      )}
                    </p>
                  </div>

                  {/* Calm 2-Line Description */}
                  <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.whySwitch}
                  </p>

                  {/* Exact 3-Token Metadata Footer: Language · ★ Stars · License */}
                  <div className="mt-3.5 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                    {item.language && <span>{item.language}</span>}
                    {formattedStars && (
                      <>
                        <span className="text-zinc-300 dark:text-zinc-700">·</span>
                        <span className="inline-flex items-center gap-0.5 tabular-nums">
                          <Star className="h-2.5 w-2.5 text-amber-500" />
                          {formattedStars}
                        </span>
                      </>
                    )}
                    <span className="text-zinc-300 dark:text-zinc-700">·</span>
                    <span>{item.license}</span>
                  </div>
                </div>

                {/* Decluttered Action Row: Primary Visit + 2 Sleek Icon Buttons */}
                <div className="mt-5 flex items-center gap-2 pt-1">
                  <a
                    href={item.ossUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                  >
                    <span>Visit</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>

                  <a
                    href={item.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View on GitHub"
                    aria-label={`View ${item.ossName} on GitHub`}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                  >
                    <Code2 className="h-4 w-4 shrink-0" />
                  </a>

                  <button
                    type="button"
                    onClick={() =>
                      handleCopyShareLink(
                        item.slug,
                        `${item.paidName} -> ${item.ossName}`
                      )
                    }
                    title="Copy direct link"
                    aria-label={`Copy direct link to ${item.paidName} to ${item.ossName}`}
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isCopied
                        ? 'border-emerald-300 bg-emerald-50 text-emerald-600 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400'
                        : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
                    }`}
                  >
                    {isCopied ? (
                      <Check className="h-4 w-4 shrink-0" />
                    ) : (
                      <Link2 className="h-4 w-4 shrink-0" />
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* --------------------------------------------------------------------
          Quiet 1-Line Footer: Suggest an Alternative
         -------------------------------------------------------------------- */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-t border-zinc-200/70 pt-5 text-xs text-zinc-500 dark:border-zinc-800/80 dark:text-zinc-400">
        <span>Know a great open-source alternative?</span>
        <a
          href={SUGGEST_ISSUE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-zinc-800 underline underline-offset-2 transition-colors hover:text-zinc-950 dark:text-zinc-200 dark:hover:text-white"
        >
          <span>Suggest a Swap</span>
          <ExternalLink className="h-3 w-3 shrink-0" />
        </a>
      </div>
    </div>
  );
}
