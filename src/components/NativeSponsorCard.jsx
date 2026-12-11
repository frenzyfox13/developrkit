// ============================================================================
// NativeSponsorCard Component — DeveloprKit
// Blended in-grid sponsor card inspired by EveryIcon:
//   - Warm amber/yellow highlight border + soft tint on all AD cards
//   - variant="icon": Top-left AD badge, top-right ↗ arrow, centered rounded
//     icon container, bold title & 1-line truncated subtitle
//   - variant="directory": Matches Curated Directory card height & h-8 footer
// Controlled centrally via IN_GRID_SPONSOR in src/data/sponsors.js.
// ============================================================================

import { useState } from 'react';
import { Sparkles, ArrowUpRight, Wrench } from 'lucide-react';
import { IN_GRID_SPONSOR } from '../data/sponsors.js';

function getDomainLabel(url) {
  return String(url || '')
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/\/$/, '');
}

function BrandAvatar({ sizeClass = 'h-9 w-9', roundedClass = 'rounded-xl' }) {
  const [imgError, setImgError] = useState(false);

  if (IN_GRID_SPONSOR.logoUrl && !imgError && !IN_GRID_SPONSOR.available) {
    return (
      <span
        className={`flex shrink-0 items-center justify-center overflow-hidden border border-amber-200/80 bg-white p-1.5 shadow-xs dark:border-amber-800/50 dark:bg-zinc-900 ${roundedClass} ${sizeClass}`}
      >
        <img
          src={IN_GRID_SPONSOR.logoUrl}
          alt={`${IN_GRID_SPONSOR.title} icon`}
          onError={() => setImgError(true)}
          className="h-full w-full object-contain"
          loading="lazy"
        />
      </span>
    );
  }

  if (!IN_GRID_SPONSOR.available) {
    return (
      <span
        className={`flex shrink-0 items-center justify-center text-white shadow-xs ${roundedClass} ${sizeClass}`}
        style={{ backgroundColor: IN_GRID_SPONSOR.accentBg || '#4F46E5' }}
      >
        <Wrench className="h-4 w-4" />
      </span>
    );
  }

  return (
    <span
      className={`flex shrink-0 items-center justify-center border border-amber-300/70 bg-white text-amber-600 shadow-xs dark:border-amber-700/50 dark:bg-zinc-900 dark:text-amber-300 ${roundedClass} ${sizeClass}`}
    >
      <Sparkles className="h-4 w-4" />
    </span>
  );
}

export default function NativeSponsorCard({
  variant = 'directory',
  cardDensity = 'M',
  onOpenSponsor,
}) {
  const isAvailable = IN_GRID_SPONSOR.available;

  // --------------------------------------------------------------------------
  // Variant A: Compact Icon Grid Tile (SvgIconsGallery — EveryIcon AD style)
  // --------------------------------------------------------------------------
  if (variant === 'icon') {
    const paddingClass =
      cardDensity === 'S' ? 'p-2' : cardDensity === 'L' ? 'p-4' : 'p-2.5';

    const innerContent = (
      <>
        <span className="absolute left-1.5 top-1.5 inline-flex h-4 items-center whitespace-nowrap rounded border border-amber-300/80 bg-amber-100/90 px-1 font-mono text-[9px] font-semibold uppercase tracking-wide text-amber-800 dark:border-amber-700/70 dark:bg-amber-950/80 dark:text-amber-300">
          {IN_GRID_SPONSOR.badge}
        </span>

        <ArrowUpRight className="absolute right-1.5 top-1.5 h-3 w-3 text-amber-600/80 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 dark:text-amber-400/80" />

        <div className="flex min-h-[44px] items-center justify-center pt-3 pb-1">
          <BrandAvatar sizeClass="h-9 w-9" roundedClass="rounded-xl" />
        </div>

        <div className="mt-1 w-full">
          <div className="truncate text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
            {IN_GRID_SPONSOR.title}
          </div>
          {cardDensity !== 'S' && (
            <div className="truncate text-[9px] text-zinc-500 dark:text-zinc-400">
              {IN_GRID_SPONSOR.description}
            </div>
          )}
        </div>
      </>
    );

    const tileClasses = `group relative flex cursor-pointer flex-col items-center justify-between rounded-xl border text-center transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 ${
      isAvailable
        ? 'border-dashed border-amber-300/90 bg-amber-50/45 hover:border-amber-400 hover:bg-amber-50/80 dark:border-amber-500/40 dark:bg-amber-950/15 dark:hover:border-amber-500/70 dark:hover:bg-amber-950/35'
        : 'border-amber-300 bg-amber-50/45 hover:border-amber-400 hover:bg-amber-50/80 dark:border-amber-500/45 dark:bg-amber-950/20 dark:hover:border-amber-400/80 dark:hover:bg-amber-950/35'
    } ${paddingClass}`;

    if (isAvailable) {
      return (
        <button
          type="button"
          onClick={() => onOpenSponsor && onOpenSponsor()}
          title={IN_GRID_SPONSOR.description}
          className={tileClasses}
        >
          {innerContent}
        </button>
      );
    }

    return (
      <a
        href={IN_GRID_SPONSOR.url}
        target="_blank"
        rel="noopener noreferrer"
        title={IN_GRID_SPONSOR.description}
        className={tileClasses}
      >
        {innerContent}
      </a>
    );
  }

  // --------------------------------------------------------------------------
  // Variant B: Compact List Row (Directory & Curated from X List Modes)
  // --------------------------------------------------------------------------
  if (variant === 'row') {
    const rowContent = (
      <>
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <BrandAvatar sizeClass="h-6 w-6" roundedClass="rounded-md" />
          <span className="inline-flex h-4 shrink-0 items-center whitespace-nowrap rounded border border-amber-300 bg-amber-100 px-1 font-mono text-[9px] font-semibold uppercase tracking-wide text-amber-800 dark:border-amber-700/70 dark:bg-amber-950/80 dark:text-amber-300">
            {IN_GRID_SPONSOR.badge}
          </span>
          <span className="shrink-0 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
            {IN_GRID_SPONSOR.title}
          </span>
          <span className="hidden truncate text-xs text-zinc-500 sm:inline dark:text-zinc-400">
            {IN_GRID_SPONSOR.description}
          </span>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-amber-300 bg-white px-2.5 py-1 text-[11px] font-medium text-amber-900 dark:border-amber-700/70 dark:bg-zinc-950 dark:text-amber-200">
          <span>{isAvailable ? 'Reserve' : 'Visit'}</span>
          <ArrowUpRight className="h-3 w-3 shrink-0" />
        </span>
      </>
    );

    const rowClasses =
      'flex items-center justify-between gap-3 bg-amber-50/45 px-4 py-3 text-left transition-colors hover:bg-amber-50/80 dark:bg-amber-950/20 dark:hover:bg-amber-950/35';

    if (isAvailable) {
      return (
        <button
          type="button"
          onClick={() => onOpenSponsor && onOpenSponsor()}
          className={`w-full ${rowClasses}`}
        >
          {rowContent}
        </button>
      );
    }

    return (
      <a
        href={IN_GRID_SPONSOR.url}
        target="_blank"
        rel="noopener noreferrer"
        className={rowClasses}
      >
        {rowContent}
      </a>
    );
  }

  // --------------------------------------------------------------------------
  // Variant C: Full Card (DirectoryGallery & CuratedXGallery Grid Modes)
  // --------------------------------------------------------------------------
  return (
    <article
      className={`flex flex-col justify-between overflow-hidden rounded-xl border transition-colors ${
        isAvailable
          ? 'border-dashed border-amber-300/90 bg-amber-50/40 hover:border-amber-400 hover:bg-amber-50/75 dark:border-amber-500/40 dark:bg-amber-950/15 dark:hover:border-amber-500/70 dark:hover:bg-amber-950/30'
          : 'border-amber-300 bg-amber-50/35 hover:border-amber-400 hover:bg-amber-50/65 dark:border-amber-500/45 dark:bg-amber-950/20 dark:hover:border-amber-400/80 dark:hover:bg-amber-950/35'
      }`}
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <BrandAvatar sizeClass="h-9 w-9" roundedClass="rounded-lg" />
            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                {IN_GRID_SPONSOR.title}
              </h3>
              <p className="mt-0.5 truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                {isAvailable
                  ? 'sponsor-slot'
                  : getDomainLabel(IN_GRID_SPONSOR.url)}
              </p>
            </div>
          </div>

          <span className="inline-flex h-5 shrink-0 items-center whitespace-nowrap rounded border border-amber-300 bg-amber-100 px-1.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-amber-800 dark:border-amber-700/70 dark:bg-amber-950/80 dark:text-amber-300">
            {IN_GRID_SPONSOR.badge}
          </span>
        </div>

        <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
          {IN_GRID_SPONSOR.description}
        </p>

        <div className="mt-3">
          <span className="inline-block whitespace-nowrap rounded border border-amber-200/80 bg-white/85 px-2 py-0.5 text-[10px] font-medium text-amber-800 dark:border-amber-800/50 dark:bg-zinc-950/70 dark:text-amber-300">
            {IN_GRID_SPONSOR.tag || 'Featured Grid Placement'}
          </span>
        </div>
      </div>

      {/* Matches Directory card uniform h-8 footer */}
      <div className="border-t border-amber-200/70 bg-amber-50/50 p-2.5 dark:border-amber-900/40 dark:bg-amber-950/25">
        {isAvailable ? (
          <button
            type="button"
            onClick={() => onOpenSponsor && onOpenSponsor()}
            className="inline-flex h-8 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-amber-300 bg-white px-2.5 text-[11px] font-medium text-amber-900 transition-colors hover:border-amber-400 hover:bg-amber-50 dark:border-amber-700/70 dark:bg-zinc-950 dark:text-amber-200 dark:hover:bg-amber-950/60"
          >
            <span>Reserve This Spot</span>
            <ArrowUpRight className="h-3 w-3 shrink-0" />
          </button>
        ) : (
          <a
            href={IN_GRID_SPONSOR.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-zinc-900 bg-zinc-900 px-2.5 text-[11px] font-medium text-white transition-colors hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            <span>Visit Sponsor</span>
            <ArrowUpRight className="h-3 w-3 shrink-0" />
          </a>
        )}
      </div>
    </article>
  );
}
