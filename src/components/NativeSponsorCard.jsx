// ============================================================================
// NativeSponsorCard Component — DeveloprKit
// Blended in-grid sponsor card inspired by EveryIcon:
//   - variant="icon": Matches SVG Icon tiles across S / M / L grid densities
//   - variant="directory": Matches Curated Directory card height & h-8 footer
// Controlled centrally via IN_GRID_SPONSOR in src/data/sponsors.js.
// Clicking opens the Sponsor Modal while available, or external URL once active.
// ============================================================================

import { Sparkles, ArrowUpRight } from 'lucide-react';
import { IN_GRID_SPONSOR } from '../data/sponsors.js';

export default function NativeSponsorCard({
  variant = 'directory',
  cardDensity = 'M',
  onOpenSponsor,
}) {
  const isAvailable = IN_GRID_SPONSOR.available;

  // --------------------------------------------------------------------------
  // Variant A: Compact Icon Grid Tile (SvgIconsGallery)
  // --------------------------------------------------------------------------
  if (variant === 'icon') {
    const paddingClass =
      cardDensity === 'S' ? 'p-2' : cardDensity === 'L' ? 'p-4' : 'p-3';

    const innerContent = (
      <>
        <span className="absolute left-1.5 top-1.5 inline-flex h-4 items-center whitespace-nowrap rounded border border-amber-300 bg-amber-100/90 px-1 font-mono text-[9px] font-semibold uppercase tracking-wide text-amber-800 dark:border-amber-700/70 dark:bg-amber-950/80 dark:text-amber-300">
          {IN_GRID_SPONSOR.badge}
        </span>

        <div className="flex min-h-[48px] items-center justify-center py-2 text-amber-600 dark:text-amber-400">
          <Sparkles className="h-5 w-5 shrink-0" />
        </div>

        <div className="mt-1 w-full">
          <div className="truncate font-mono text-[10px] font-medium text-amber-900 dark:text-amber-200">
            {IN_GRID_SPONSOR.title}
          </div>
        </div>
      </>
    );

    const tileClasses = `group relative flex cursor-pointer flex-col items-center justify-between rounded-xl border border-dashed border-amber-300/80 bg-amber-50/40 text-center transition-colors hover:border-amber-500 hover:bg-amber-50/80 focus:outline-none focus:ring-2 focus:ring-amber-400 dark:border-amber-500/35 dark:bg-amber-950/15 dark:hover:border-amber-500/70 dark:hover:bg-amber-950/35 ${paddingClass}`;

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
  // Variant B: Full Card (DirectoryGallery)
  // --------------------------------------------------------------------------
  return (
    <article className="flex flex-col justify-between overflow-hidden rounded-xl border border-dashed border-amber-300/90 bg-amber-50/35 transition-colors hover:border-amber-500 hover:bg-amber-50/70 dark:border-amber-500/35 dark:bg-amber-950/15 dark:hover:border-amber-500/70 dark:hover:bg-amber-950/30">
      <div className="p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex h-5 shrink-0 items-center whitespace-nowrap rounded border border-amber-300 bg-amber-100 px-1.5 font-mono text-[10px] font-semibold uppercase tracking-wide text-amber-800 dark:border-amber-700/70 dark:bg-amber-950/80 dark:text-amber-300">
            {IN_GRID_SPONSOR.badge}
          </span>

          <span className="whitespace-nowrap font-mono text-[10px] text-amber-700/80 dark:text-amber-300/80">
            {isAvailable ? 'Open Slot' : 'Sponsor'}
          </span>
        </div>

        <h3 className="mt-3 truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          {IN_GRID_SPONSOR.title}
        </h3>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
          {IN_GRID_SPONSOR.description}
        </p>

        <div className="mt-3">
          <span className="inline-block whitespace-nowrap rounded border border-amber-200/80 bg-white/80 px-2 py-0.5 text-[10px] font-medium text-amber-800 dark:border-amber-800/50 dark:bg-zinc-950/60 dark:text-amber-300">
            Featured Grid Placement
          </span>
        </div>
      </div>

      {/* Matches Directory card uniform h-8 footer */}
      <div className="border-t border-amber-200/70 bg-amber-50/50 p-2.5 dark:border-amber-900/40 dark:bg-amber-950/20">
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

