// ============================================================================
// LiveRadarDrawer Component — WorldMonitor-Style Design News Terminal
// Features:
//   - Slide-over drawer (full-width on mobile, wide 2-col news desk on desktop)
//   - Uses memory-cached /live-feed.json via src/utils/liveFeed.js
//   - WorldMonitor terminal styling: uppercase JetBrains Mono stream headers,
//     dark NEW count pills, 2px emerald/zinc left accent stripes, crisp single-tag
//     metadata rows, relative "Xh ago" timestamps & Breakthroughs marquee strip
//   - Clean wrapping source pills with zero clunky scrollbars
// ============================================================================

import { useEffect, useMemo, useState } from 'react';
import {
  Search,
  Radio,
  ExternalLink,
  RefreshCw,
  Clock,
  X,
} from 'lucide-react';
import {
  loadLiveFeed,
  isFreshItem,
  formatRelativeAge,
  formatSyncTimestamp,
} from '../utils/liveFeed.js';

const SOURCE_FILTERS = [
  'All',
  'GitHub UI',
  'Show HN',
  'Product Hunt',
  'Codrops',
  'CSS-Tricks',
  'Smashing',
  'DEV.to',
];

const NEWSROOM_STREAMS = [
  {
    id: 'github',
    title: 'GITHUB TRENDING UI',
    sources: ['GitHub UI'],
  },
  {
    id: 'show-hn',
    title: 'SHOW HN LAUNCHES',
    sources: ['Show HN'],
  },
  {
    id: 'product-hunt',
    title: 'PRODUCT HUNT',
    sources: ['Product Hunt'],
  },
  {
    id: 'web-craft',
    title: 'CSS & DESIGN ENGINEERING',
    sources: ['Codrops', 'CSS-Tricks', 'Smashing', 'DEV.to'],
  },
];

export default function LiveRadarDrawer({ isOpen, onClose }) {
  const [feedData, setFeedData] = useState({
    updatedAt: '',
    count: 0,
    items: [],
  });
  const [isLoading, setIsLoading] = useState(false);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(false);
  const [loadError, setLoadError] = useState('');

  const [searchQuery, setSearchQuery] = useState('');
  const [activeSource, setActiveSource] = useState('All');

  const fetchFeed = async (forceRefresh = false) => {
    setIsLoading(true);
    setLoadError('');

    try {
      const data = await loadLiveFeed(forceRefresh);
      setFeedData(data);
      setHasLoadedOnce(true);
    } catch {
      setLoadError(
        'Could not load /live-feed.json. Run "python scripts/sync_feeds.py" to populate it.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && !hasLoadedOnce) {
      fetchFeed(false);
    }
  }, [isOpen, hasLoadedOnce]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const filteredItems = useMemo(() => {
    const clean = searchQuery.trim().toLowerCase();

    return feedData.items.filter((item) => {
      if (activeSource !== 'All' && item.source !== activeSource) {
        return false;
      }
      if (!clean) return true;

      return (
        item.title?.toLowerCase().includes(clean) ||
        item.summary?.toLowerCase().includes(clean) ||
        item.source?.toLowerCase().includes(clean) ||
        item.tag?.toLowerCase().includes(clean)
      );
    });
  }, [feedData.items, searchQuery, activeSource]);

  if (!isOpen) return null;

  const isNewsroomOverview =
    activeSource === 'All' && searchQuery.trim() === '';
  const wireHeadlines = filteredItems.slice(0, 8);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/50 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Live Design and Tool Radar Newsroom"
    >
      <div
        className="flex h-full w-full max-w-4xl flex-col border-l border-zinc-200 bg-zinc-50/70 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(event) => event.stopPropagation()}
      >
        {/* ------------------------------------------------------------------
            Sticky Terminal Header + Search + Clean Wrapping Source Pills
           ------------------------------------------------------------------ */}
        <div className="shrink-0 space-y-3 border-b border-zinc-200 bg-white px-4 py-3.5 sm:px-6 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-emerald-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-emerald-400">
                <Radio className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="truncate font-mono text-sm font-semibold uppercase tracking-wide text-zinc-900 dark:text-zinc-100">
                    Live Design Radar
                  </h2>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-medium text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
                    <span>LIVE</span>
                  </span>
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                  <Clock className="h-3 w-3 shrink-0" />
                  <span>Synced {formatSyncTimestamp(feedData.updatedAt)}</span>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => fetchFeed(true)}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                aria-label="Reload live feed"
                title="Reload live feed"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${isLoading ? 'animate-spin' : ''}`}
                />
              </button>

              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
                aria-label="Close Live Radar"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Search Input + Clean Wrapping Source Pills (No Awkward Scrollbar) */}
          <div className="space-y-2.5">
            <div className="relative w-full">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search radar headlines, tools, or repos..."
                className="h-8 w-full rounded-lg border border-zinc-200 bg-zinc-50 pl-8 pr-8 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                  aria-label="Clear radar search"
                >
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {SOURCE_FILTERS.map((source) => {
                const isActive = activeSource === source;
                return (
                  <button
                    key={source}
                    type="button"
                    onClick={() => setActiveSource(source)}
                    className={`inline-flex h-7 shrink-0 items-center whitespace-nowrap rounded-full border px-2.5 text-[11px] font-medium transition-colors ${
                      isActive
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                        : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                    }`}
                  >
                    {source}
                  </button>
                );
              })}
            </div>
          </div>

          {loadError && (
            <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-300">
              {loadError}
            </div>
          )}
        </div>

        {/* ------------------------------------------------------------------
            Scrollable WorldMonitor Terminal Grid
           ------------------------------------------------------------------ */}
        <div className="flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
          {isLoading && feedData.items.length === 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-64 animate-pulse rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/40"
                />
              ))}
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="rounded-xl border border-zinc-200 bg-white p-10 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/30 dark:text-zinc-400">
              No headlines match &ldquo;{searchQuery}&rdquo; under{' '}
              {activeSource}.
            </div>
          ) : isNewsroomOverview ? (
            <div className="space-y-4">
              {/* Calm Breakthroughs / Latest Wire Strip */}
              {wireHeadlines.length > 0 && (
                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/60">
                  <div className="border-b border-zinc-100 px-3.5 py-2 text-[11px] font-medium text-zinc-600 dark:border-zinc-800 dark:text-zinc-300">
                    Breakthroughs &amp; Fresh Releases
                  </div>
                  <div className="dk-radar-marquee overflow-hidden bg-stone-50/90 py-2 dark:bg-zinc-950/70">
                    <div className="dk-radar-track items-center gap-6 px-3.5">
                      {[...wireHeadlines, ...wireHeadlines].map((item, idx) => (
                        <a
                          key={`wire-${item.id || item.url}-${idx}`}
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-xs text-zinc-700 hover:text-zinc-950 hover:underline dark:text-zinc-300 dark:hover:text-white"
                        >
                          <span className="font-mono text-[10px] font-semibold uppercase text-emerald-700 dark:text-emerald-400">
                            {item.source}
                          </span>
                          <span className="max-w-[280px] truncate">
                            {item.title}
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 4-Quadrant WorldMonitor Stream Boxes */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {NEWSROOM_STREAMS.map((stream) => {
                  const streamItems = filteredItems.filter((item) =>
                    stream.sources.includes(item.source)
                  );
                  if (streamItems.length === 0) return null;

                  const freshCount = streamItems.filter((item) =>
                    isFreshItem(item.date)
                  ).length;

                  return (
                    <section
                      key={stream.id}
                      className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900/40"
                    >
                      {/* Uppercase Monospace Header + NEW Pill + Status Dot */}
                      <div className="flex items-center justify-between gap-2 border-b border-zinc-200/80 bg-zinc-50/90 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-900">
                        <div className="flex min-w-0 items-center gap-2">
                          <h3 className="truncate font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                            {stream.title}
                          </h3>
                          {freshCount > 0 && (
                            <span className="shrink-0 rounded-full bg-zinc-900 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wide text-white dark:bg-zinc-100 dark:text-zinc-900">
                              {freshCount} NEW
                            </span>
                          )}
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <span
                            className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400"
                            aria-hidden="true"
                          />
                          <button
                            type="button"
                            onClick={() => setActiveSource(stream.sources[0])}
                            className="rounded border border-zinc-200 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                          >
                            Focus
                          </button>
                        </div>
                      </div>

                      {/* Story Rows with Left Accent Stripe & Relative Timestamps */}
                      <div className="max-h-72 divide-y divide-zinc-200/70 overflow-y-auto dark:divide-zinc-800/80">
                        {streamItems.slice(0, 15).map((item) => {
                          const fresh = isFreshItem(item.date);
                          const relTime = formatRelativeAge(item.date);

                          return (
                            <a
                              key={item.id || item.url}
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`group block border-l-2 px-3.5 py-3 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900/60 ${
                                fresh
                                  ? 'border-l-emerald-500'
                                  : 'border-l-zinc-200 dark:border-l-zinc-800'
                              }`}
                            >
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="font-mono text-[10px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                                  {item.source}
                                </span>

                                {fresh && (
                                  <span className="rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-300">
                                    NEW
                                  </span>
                                )}

                                {item.tag && (
                                  <span className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                                    {item.tag}
                                  </span>
                                )}
                              </div>

                              <div className="mt-1.5 font-mono text-xs font-medium leading-relaxed text-zinc-900 group-hover:underline dark:text-zinc-100">
                                {item.title}
                              </div>

                              <div className="mt-2 flex items-center justify-between text-[10px] text-zinc-400 dark:text-zinc-500">
                                <ExternalLink className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                                <span className="font-mono">{relTime}</span>
                              </div>
                            </a>
                          );
                        })}
                      </div>
                    </section>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Single-Source or Search Filtered Terminal Feed */
            <div className="divide-y divide-zinc-200/70 overflow-hidden rounded-xl border border-zinc-200 bg-white dark:divide-zinc-800/80 dark:border-zinc-800 dark:bg-zinc-900/40">
              {filteredItems.map((item) => {
                const fresh = isFreshItem(item.date);
                const relTime = formatRelativeAge(item.date);

                return (
                  <a
                    key={item.id || item.url}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-start justify-between gap-3 border-l-2 px-4 py-3 text-left transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-900/60 ${
                      fresh
                        ? 'border-l-emerald-500'
                        : 'border-l-zinc-200 dark:border-l-zinc-800'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                          {item.source}
                        </span>
                        {item.tag && (
                          <span className="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[9px] font-medium uppercase text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <div className="mt-1 font-mono text-xs font-medium leading-relaxed text-zinc-900 group-hover:underline dark:text-zinc-100">
                        {item.title}
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-1.5">
                      <ExternalLink className="h-3.5 w-3.5 text-zinc-400 transition-colors group-hover:text-zinc-900 dark:group-hover:text-zinc-100" />
                      <span className="font-mono text-[10px] text-zinc-400 dark:text-zinc-500">
                        {relTime}
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
