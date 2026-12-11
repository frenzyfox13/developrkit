// ============================================================================
// Directory Gallery — DeveloprKit (Chunk 7)
// Features:
//   - Displays 35 curated design, UI component, icon, inspiration, and AI/MCP
//     resource sites from src/data/directorySites.js
//   - Search input (syncs with Ctrl+K jump when passed searchQuery prop)
//   - Category filter pills (All + 4 categories)
//   - Pricing filter pills (All, Free, Freemium, Paid)
//   - "AI / MCP Ready" toggle pill (aiReady === true)
//   - Card actions: Open ↗ in new tab + Copy URL with Toast feedback
// Customize sites or categories inside src/data/directorySites.js.
// ============================================================================

import { Fragment, useEffect, useMemo, useState } from 'react';
import NativeSponsorCard from '../components/NativeSponsorCard.jsx';
import ViewModeToggle from '../components/ViewModeToggle.jsx';
import {
  Search,
  ExternalLink,
  Copy,
  Check,
  Sparkles,
  Compass,
  X,
} from 'lucide-react';
import {
  DIRECTORY_CATEGORIES,
  DIRECTORY_SITES,
} from '../data/directorySites.js';

const PRICING_FILTERS = ['All', 'Free', 'Freemium', 'Paid'];

const PRICING_BADGE_STYLES = {
  Free: 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300',
  Freemium:
    'border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-900/60 dark:bg-sky-950/40 dark:text-sky-300',
  Paid: 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300',
};

// Strips protocol and leading www. for a clean domain label
function getDomainLabel(url) {
  return String(url || '')
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/\/$/, '');
}

export default function DirectoryGallery({
  searchQuery = '',
  onSearchChange,
  onOpenSponsor,
  showToast,
}) {
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [activeCategory, setActiveCategory] = useState('All');
  const [activePricing, setActivePricing] = useState('All');
  const [aiReadyOnly, setAiReadyOnly] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [copiedId, setCopiedId] = useState('');

  useEffect(() => {
    setLocalQuery(searchQuery);
  }, [searchQuery]);

  const activeQuery = onSearchChange ? searchQuery : localQuery;

  const updateQuery = (value) => {
    if (onSearchChange) {
      onSearchChange(value);
    } else {
      setLocalQuery(value);
    }
  };

  const filteredSites = useMemo(() => {
    const clean = activeQuery.trim().toLowerCase();

    return DIRECTORY_SITES.filter((site) => {
      if (activeCategory !== 'All' && site.category !== activeCategory) {
        return false;
      }
      if (activePricing !== 'All' && site.pricing !== activePricing) {
        return false;
      }
      if (aiReadyOnly && !site.aiReady) {
        return false;
      }
      if (!clean) return true;

      return (
        site.name.toLowerCase().includes(clean) ||
        site.description.toLowerCase().includes(clean) ||
        site.category.toLowerCase().includes(clean) ||
        site.url.toLowerCase().includes(clean) ||
        site.tags.some((tag) => tag.toLowerCase().includes(clean))
      );
    });
  }, [activeQuery, activeCategory, activePricing, aiReadyOnly]);

  const handleCopyUrl = async (site) => {
    try {
      await navigator.clipboard.writeText(site.url);
      if (showToast) {
        showToast(`Copied URL for ${site.name}.`);
      }
      setCopiedId(site.id);
      setTimeout(() => {
        setCopiedId((current) => (current === site.id ? '' : current));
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
    setActivePricing('All');
    setAiReadyOnly(false);
  };

  return (
    <div className="mt-5 space-y-5">
      {/* --------------------------------------------------------------------
          Top Controls Bar: Search, Category Pills, Pricing Pills & AI Toggle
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
              placeholder="Search sites, MCP tools, UI kits, or tags..."
              className="h-9 w-full rounded-lg border border-zinc-200 bg-white pl-8 pr-8 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-zinc-600"
            />
            {activeQuery && (
              <button
                type="button"
                onClick={() => updateQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
                aria-label="Clear directory search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Matching Count & Quick AI/MCP Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
              <Compass className="h-3.5 w-3.5" />
              <span>
                {filteredSites.length}{' '}
                {filteredSites.length === 1 ? 'resource' : 'resources'}
              </span>
            </span>

            <button
              type="button"
              onClick={() => setAiReadyOnly((prev) => !prev)}
              aria-pressed={aiReadyOnly}
              className={`inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                aiReadyOnly
                  ? 'border-violet-600 bg-violet-600 text-white dark:border-violet-500 dark:bg-violet-500 dark:text-zinc-950'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>AI / MCP Ready</span>
            </button>

            <a
              href="https://github.com/frenzyfox13/developrkit/issues/new?template=submit-resource.md"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
            >
              <span>Submit Resource</span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </a>

            <ViewModeToggle
              viewMode={viewMode}
              onChange={setViewMode}
              label="Directory layout view"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5">
          {['All', ...DIRECTORY_CATEGORIES].map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                    : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Pricing Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-zinc-200/70 pt-2.5 dark:border-zinc-800/80">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
              Pricing:
            </span>
            {PRICING_FILTERS.map((pricing) => {
              const isActive = activePricing === pricing;
              return (
                <button
                  key={pricing}
                  type="button"
                  onClick={() => setActivePricing(pricing)}
                  className={`rounded-md border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                    isActive
                      ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                      : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100'
                  }`}
                >
                  {pricing}
                </button>
              );
            })}
          </div>

          {(activeQuery ||
            activeCategory !== 'All' ||
            activePricing !== 'All' ||
            aiReadyOnly) && (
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
          Directory Cards Grid (1 col mobile, 2 md, 3 lg)
         -------------------------------------------------------------------- */}
      {filteredSites.length === 0 ? (
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/50 p-10 text-center text-xs text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/30 dark:text-zinc-400">
          No directory resources match your current filters.{' '}
          <button
            type="button"
            onClick={resetFilters}
            className="font-medium text-zinc-900 underline underline-offset-2 dark:text-zinc-100"
          >
            Show all 35 sites
          </button>
        </div>
      ) : viewMode === 'list' ? (
        <div className="divide-y divide-zinc-100 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:divide-zinc-900 dark:border-zinc-800 dark:bg-zinc-950">
          {filteredSites.map((site, idx) => {
            const isCopied = copiedId === site.id;
            const pricingStyle =
              PRICING_BADGE_STYLES[site.pricing] || PRICING_BADGE_STYLES.Free;

            return (
              <Fragment key={site.id}>
                {filteredSites.length >= 6 && idx === 5 && (
                  <NativeSponsorCard
                    variant="row"
                    onOpenSponsor={onOpenSponsor}
                  />
                )}

                <div className="flex items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-zinc-50/80 dark:hover:bg-zinc-900/40">
                  <div className="flex min-w-0 flex-1 items-center gap-2.5">
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 text-xs font-semibold text-zinc-900 hover:underline dark:text-zinc-100"
                    >
                      {site.name}
                    </a>
                    <span className="hidden truncate text-xs text-zinc-500 md:inline dark:text-zinc-400">
                      {site.description}
                    </span>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {site.aiReady && (
                      <span className="hidden items-center gap-1 whitespace-nowrap rounded border border-violet-200 bg-violet-50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-violet-700 sm:inline-flex dark:border-violet-900/60 dark:bg-violet-950/40 dark:text-violet-300">
                        AI/MCP
                      </span>
                    )}
                    <span
                      className={`hidden whitespace-nowrap rounded border px-1.5 py-0.5 font-mono text-[10px] font-medium sm:inline-block ${pricingStyle}`}
                    >
                      {site.pricing}
                    </span>

                    <button
                      type="button"
                      onClick={() => handleCopyUrl(site)}
                      className="inline-flex h-7 items-center gap-1 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100"
                      title={`Copy URL for ${site.name}`}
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
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-7 items-center gap-1 whitespace-nowrap rounded-lg border border-zinc-900 bg-zinc-900 px-2.5 text-[11px] font-medium text-white transition-colors hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                    >
                      <span>Open</span>
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>
                  </div>
                </div>
              </Fragment>
            );
          })}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredSites.map((site, idx) => {
            const isCopied = copiedId === site.id;
            const pricingStyle =
              PRICING_BADGE_STYLES[site.pricing] || PRICING_BADGE_STYLES.Free;

            return (
              <Fragment key={site.id}>
                {filteredSites.length >= 6 && idx === 5 && (
                  <NativeSponsorCard
                    variant="directory"
                    onOpenSponsor={onOpenSponsor}
                  />
                )}

                <article className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-200 bg-white transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700">
                  <div className="p-4">
                    {/* Top Row: Site Name + Domain Label & Badges */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                          {site.name}
                        </h3>
                        <p className="mt-0.5 truncate font-mono text-[11px] text-zinc-400 dark:text-zinc-500">
                          {getDomainLabel(site.url)}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        {site.aiReady && (
                          <span className="inline-flex items-center gap-1 whitespace-nowrap rounded border border-violet-200 bg-violet-50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-violet-700 dark:border-violet-900/60 dark:bg-violet-950/40 dark:text-violet-300">
                            <Sparkles className="h-2.5 w-2.5 shrink-0" />
                            <span>AI / MCP</span>
                          </span>
                        )}

                        <span
                          className={`whitespace-nowrap rounded border px-1.5 py-0.5 font-mono text-[10px] font-medium ${pricingStyle}`}
                        >
                          {site.pricing}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {site.description}
                    </p>

                    {/* Category Label */}
                    <div className="mt-3">
                      <span className="inline-block whitespace-nowrap rounded border border-zinc-100 bg-zinc-50 px-2 py-0.5 text-[10px] font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                        {site.category}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Action Row: Open ↗ & Copy URL */}
                  <div className="grid grid-cols-2 gap-2 border-t border-zinc-100 bg-zinc-50/50 p-2.5 dark:border-zinc-900 dark:bg-zinc-900/20">
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-zinc-900 bg-zinc-900 px-2.5 text-[11px] font-medium text-white transition-colors hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                    >
                      <span>Open</span>
                      <ExternalLink className="h-3 w-3 shrink-0" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyUrl(site)}
                      className="inline-flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                    >
                      {isCopied ? (
                        <Check className="h-3 w-3 shrink-0 text-emerald-500" />
                      ) : (
                        <Copy className="h-3 w-3 shrink-0" />
                      )}
                      <span>{isCopied ? 'Copied!' : 'Copy URL'}</span>
                    </button>
                  </div>
                </article>
              </Fragment>
            );
          })}
        </div>
      )}
    </div>
  );
}

