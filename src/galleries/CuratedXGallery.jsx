// ============================================================================
// Curated from X Gallery — DeveloprKit
// Displays community-curated UI, animation, 3D, and SVG discoveries from X:
//   - Links directly to original X posts with @creatorHandle attribution
//   - Zero re-hosted media (metadata + attribution links only)
//   - Category filter pills with live counts + search/tag filtering
//   - Embeds one highlighted yellow NativeSponsorCard from src/data/sponsors.js
// Add or edit curated entries directly inside src/data/curatedX.json.
// ============================================================================

import { Fragment, useEffect, useMemo, useState } from 'react';
import {
  Search,
  ExternalLink,
  Copy,
  Check,
  X,
  AtSign,
  Calendar,
  Hash,
  Sparkles,
} from 'lucide-react';
import curatedXEntries from '../data/curatedX.json';
import NativeSponsorCard from '../components/NativeSponsorCard.jsx';
import ViewModeToggle from '../components/ViewModeToggle.jsx';

export const CURATED_X_CATEGORIES = [
  'All',
  'Web & App',
  'Animation',
  '3D',
  'SVG',
];

const CATEGORY_BADGE_STYLES = {
  'Web & App':
    'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900/60 dark:bg-sky-950/40 dark:text-sky-300',
  Animation:
    'border-violet-200 bg-violet-50 text-violet-700 dark:border-violet-900/60 dark:bg-violet-950/40 dark:text-violet-300',
  '3D': 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300',
  SVG: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300',
};

export default function CuratedXGallery({
  searchQuery = '',
  onSearchChange,
  initialSearchSeed = null,
  onOpenSponsor,
  showToast,
}) {
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [copiedId, setCopiedId] = useState('');

  // Sync external search query or Ctrl+K jump seed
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

  // Live counts per category pill (respecting search query)
  const categoryCounts = useMemo(() => {
    const clean = activeQuery.trim().toLowerCase();
    const counts = { All: 0, 'Web & App': 0, Animation: 0, '3D': 0, SVG: 0 };

    curatedXEntries.forEach((item) => {
      const hay =
        `${item.title} ${item.creatorHandle} ${item.category} ${(item.tags || []).join(' ')}`.toLowerCase();
      if (!clean || hay.includes(clean)) {
        counts.All += 1;
        if (counts[item.category] !== undefined) {
          counts[item.category] += 1;
        }
      }
    });

    return counts;
  }, [activeQuery]);

  const filteredEntries = useMemo(() => {
    const clean = activeQuery.trim().toLowerCase();

    return curatedXEntries.filter((item) => {
      if (activeCategory !== 'All' && item.category !== activeCategory) {
        return false;
      }
      if (!clean) return true;

      return (
        item.title.toLowerCase().includes(clean) ||
        item.creatorHandle.toLowerCase().includes(clean) ||
        item.category.toLowerCase().includes(clean) ||
        (item.tags || []).some((tag) => tag.toLowerCase().includes(clean))
      );
    });
  }, [activeQuery, activeCategory]);

  const handleCopyPostUrl = async (item) => {
    try {
      await navigator.clipboard.writeText(item.xPostUrl);
      if (showToast) {
        showToast(`Copied X post link by @${item.creatorHandle}.`);
      }
      setCopiedId(item.id);
      setTimeout(() => {
        setCopiedId((current) => (current === item.id ? '' : current));
      }, 1200);
    } catch {
      if (showToast) {
        showToast('Clipboard unavailable — please copy manually.');
      }
    }
  };

  const resetFilters = () => {
    updateQuery('');
    setActiveCategory('All');
  };

  return (
    <div className="mt-5 space-y-5">
      {/* --------------------------------------------------------------------
          Top Toolbar: Search, Creator Note, Category Pills with Live Counts
         -------------------------------------------------------------------- */}
      <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-zinc-50/60 p-3 sm:p-4 dark:border-zinc-800 dark:bg-zinc-900/30">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          {/* Search Input */}
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={activeQuery}
              onChange={(event) => updateQuery(event.target.value)}
              placeholder="Search titles, @handles, or tags..."
              className="h-9 w-full rounded-lg border border-zinc-200 bg-white pl-8 pr-8 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600"
            />
            {activeQuery && (
              <button
                type="button"
                onClick={() => updateQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                aria-label="Clear X feed search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Right Attribution, Mobile Shortcut & Count */}
          <div className="flex flex-wrap items-center justify-between gap-2 sm:justify-end">
            <span className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
              <Sparkles className="h-3 w-3 shrink-0 text-amber-500" />
              <span>Direct X links · Zero re-hosted media</span>
            </span>

            <a
              href="https://github.com/frenzyfox13/developrkit/issues/new?template=add-curated-x.yml"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
              title="Add an X post from your phone via GitHub"
            >
              <span>Add Post</span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </a>

            <ViewModeToggle
              viewMode={viewMode}
              onChange={setViewMode}
              label="Curated from X layout view"
            />

            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              {filteredEntries.length}{' '}
              {filteredEntries.length === 1 ? 'post' : 'posts'}
            </span>
          </div>
        </div>

        {/* Category Pills with Live Counts */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/70 pt-2.5 dark:border-zinc-800/80">
          <div className="flex flex-wrap items-center gap-1.5">
            {CURATED_X_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count = categoryCounts[category] ?? 0;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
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

          {(activeQuery || activeCategory !== 'All') && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-medium text-zinc-500 underline underline-offset-2 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              Reset filters
            </button>
          )}
        </div>
      </div>

      {/* --------------------------------------------------------------------
          Attribution Cards Grid + Blended Yellow AD Card
         -------------------------------------------------------------------- */}
      {filteredEntries.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-10 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/30 dark:text-zinc-400">
          No curated X posts match your current filters.{' '}
          <button
            type="button"
            onClick={resetFilters}
            className="font-medium text-zinc-900 underline underline-offset-2 dark:text-zinc-100"
          >
            Show all {curatedXEntries.length} posts
          </button>
        </div>
      ) : viewMode === 'list' ? (
        <div className="divide-y divide-zinc-100 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:divide-zinc-900 dark:border-zinc-800 dark:bg-zinc-950">
          {filteredEntries.map((item, idx) => {
            const isCopied = copiedId === item.id;
            const badgeStyle =
              CATEGORY_BADGE_STYLES[item.category] ||
              CATEGORY_BADGE_STYLES['Web & App'];
            const profileUrl = `https://x.com/${item.creatorHandle}`;

            return (
              <Fragment key={item.id}>
                {filteredEntries.length >= 6 && idx === 5 && (
                  <NativeSponsorCard
                    variant="row"
                    onOpenSponsor={onOpenSponsor}
                  />
                )}

                <div className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-zinc-50/80 dark:hover:bg-zinc-900/40">
                  <div className="flex min-w-0 flex-1 items-center gap-2.5">
                    <span
                      className={`hidden shrink-0 items-center whitespace-nowrap rounded border px-1.5 py-0.5 font-mono text-[10px] font-medium sm:inline-flex ${badgeStyle}`}
                    >
                      {item.category}
                    </span>

                    <a
                      href={item.xPostUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-w-0 truncate text-xs font-semibold text-zinc-900 hover:underline dark:text-zinc-100"
                    >
                      {item.title}
                    </a>

                    <a
                      href={profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hidden shrink-0 font-mono text-[11px] text-zinc-500 hover:text-zinc-900 md:inline dark:text-zinc-400 dark:hover:text-zinc-100"
                    >
                      @{item.creatorHandle}
                    </a>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleCopyPostUrl(item)}
                      className="inline-flex h-7 items-center gap-1 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                      title={`Copy X post link by @${item.creatorHandle}`}
                    >
                      {isCopied ? (
                        <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                      ) : (
                        <Copy className="h-3 w-3 shrink-0" />
                      )}
                      <span className="hidden sm:inline">
                        {isCopied ? 'Copied' : 'Copy'}
                      </span>
                    </button>

                    <a
                      href={item.xPostUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-7 items-center gap-1 whitespace-nowrap rounded-lg border border-zinc-900 bg-zinc-900 px-2.5 text-[11px] font-medium text-white transition-colors hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                    >
                      <span>View</span>
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  </div>
                </div>
              </Fragment>
            );
          })}

          {filteredEntries.length > 0 && filteredEntries.length < 6 && (
            <NativeSponsorCard variant="row" onOpenSponsor={onOpenSponsor} />
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredEntries.map((item, idx) => {
            const isCopied = copiedId === item.id;
            const badgeStyle =
              CATEGORY_BADGE_STYLES[item.category] ||
              CATEGORY_BADGE_STYLES['Web & App'];
            const profileUrl = `https://x.com/${item.creatorHandle}`;

            return (
              <Fragment key={item.id}>
                {filteredEntries.length >= 6 && idx === 5 && (
                  <NativeSponsorCard
                    variant="directory"
                    onOpenSponsor={onOpenSponsor}
                  />
                )}

                <article className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700">
                  <div className="p-4">
                    {/* Top Metadata Row: Category Badge & Added Date */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex shrink-0 items-center whitespace-nowrap rounded border px-2 py-0.5 font-mono text-[10px] font-medium ${badgeStyle}`}
                      >
                        {item.category}
                      </span>

                      <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
                        <Calendar className="h-3 w-3 shrink-0" />
                        <span>{item.addedDate}</span>
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="mt-3 line-clamp-2 text-sm font-semibold leading-snug text-zinc-900 dark:text-zinc-100">
                      {item.title}
                    </h3>

                    {/* Creator @handle Attribution */}
                    <div className="mt-2.5">
                      <a
                        href={profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                      >
                        <AtSign className="h-3 w-3 shrink-0 text-zinc-400" />
                        <span>{item.creatorHandle}</span>
                      </a>
                    </div>

                    {/* Clickable Tag Chips */}
                    {Array.isArray(item.tags) && item.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        {item.tags.map((tag) => (
                          <button
                            key={tag}
                            type="button"
                            onClick={() => updateQuery(tag)}
                            className="inline-flex items-center gap-0.5 whitespace-nowrap rounded border border-zinc-100 bg-zinc-50/90 px-2 py-0.5 font-mono text-[10px] text-zinc-500 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                            title={`Filter by #${tag}`}
                          >
                            <Hash className="h-2.5 w-2.5 shrink-0 text-zinc-400" />
                            <span>{tag}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Uniform Equal-Column Footer: View on X & Copy Link */}
                  <div className="grid grid-cols-2 gap-2 border-t border-zinc-100 bg-zinc-50/50 p-2.5 dark:border-zinc-900 dark:bg-zinc-900/20">
                    <a
                      href={item.xPostUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-zinc-900 bg-zinc-900 px-2.5 text-[11px] font-medium text-white transition-colors hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                    >
                      <span>View on X</span>
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyPostUrl(item)}
                      className="inline-flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                    >
                      {isCopied ? (
                        <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                      ) : (
                        <Copy className="h-3 w-3 shrink-0" />
                      )}
                      <span>{isCopied ? 'Copied!' : 'Copy Link'}</span>
                    </button>
                  </div>
                </article>
              </Fragment>
            );
          })}

          {filteredEntries.length > 0 && filteredEntries.length < 6 && (
            <NativeSponsorCard
              variant="directory"
              onOpenSponsor={onOpenSponsor}
            />
          )}
        </div>
      )}
    </div>
  );
}

