// ============================================================================
// LiveRadarTicker Component — Compact Auto-Scrolling Live Dispatch Strip
// Features:
//   - Always-visible slim h-10 bar above SponsorStrip (no click required to spot news)
//   - Smooth infinite horizontal glide pausing on hover (prefers-reduced-motion safe)
//   - Clicking any headline opens the source; clicking "Board ->" opens LiveRadarDrawer
//   - Shares memory-cached /live-feed.json loader via src/utils/liveFeed.js
// ============================================================================

import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { loadLiveFeed } from '../utils/liveFeed.js';

export default function LiveRadarTicker({ onOpenRadar }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    let active = true;
    loadLiveFeed(false)
      .then((data) => {
        if (active && Array.isArray(data.items)) {
          setItems(data.items.slice(0, 12));
        }
      })
      .catch(() => {
        // Hide quietly if /live-feed.json is temporarily unavailable
      });
    return () => {
      active = false;
    };
  }, []);

  if (items.length === 0) return null;

  const loopedItems = [...items, ...items];

  return (
    <section
      aria-label="Live design radar ticker"
      className="mx-auto mb-5 max-w-6xl px-4 sm:px-6"
    >
      <div className="flex h-10 items-center overflow-hidden rounded-xl border border-zinc-200/90 bg-zinc-50/80 dark:border-zinc-800 dark:bg-zinc-900/40">
        {/* Fixed Left Live Label */}
        <button
          type="button"
          onClick={onOpenRadar}
          className="inline-flex h-full shrink-0 items-center gap-1.5 border-r border-zinc-200/80 bg-white/90 px-3 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-800 transition-colors hover:bg-zinc-100/80 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-200 dark:hover:bg-zinc-900"
          title="Open WorldMonitor Live Radar board"
        >
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500" />
          <span>Radar</span>
        </button>

        {/* Auto-Scrolling Seamless Marquee Track (pauses on hover) */}
        <div className="dk-radar-marquee relative min-w-0 flex-1 overflow-hidden">
          <div className="dk-radar-track items-center gap-6 px-4">
            {loopedItems.map((item, idx) => (
              <a
                key={`${item.id || item.url}-${idx}`}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-xs text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
              >
                <span className="rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">
                  {item.source}
                </span>
                <span className="max-w-[260px] truncate font-medium sm:max-w-[360px]">
                  {item.title}
                </span>
                <span
                  className="text-zinc-300 dark:text-zinc-700"
                  aria-hidden="true"
                >
                  ·
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Fixed Right Board Opener */}
        <button
          type="button"
          onClick={onOpenRadar}
          className="inline-flex h-full shrink-0 items-center gap-1 whitespace-nowrap border-l border-zinc-200/80 bg-white/90 px-3 text-[11px] font-medium text-zinc-700 transition-colors hover:bg-zinc-100/80 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950/80 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-white"
        >
          <span>Board</span>
          <ArrowRight className="h-3 w-3 shrink-0" />
        </button>
      </div>
    </section>
  );
}

