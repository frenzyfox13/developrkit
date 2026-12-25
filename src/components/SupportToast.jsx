// ============================================================================
// Dismissible "Love DeveloprKit?" Support Card — DeveloprKit
// Appears smoothly in the bottom-right corner 45 seconds after page load
// (waiting until the tab bar is clear on shorter viewports) unless already
// dismissed (persisted under localStorage key 'developrkit_support_dismissed').
// Customize links inside src/data/sponsors.js (SUPPORT_LINKS).
// ============================================================================

import { useEffect, useState } from 'react';
import { Coffee, Star, X } from 'lucide-react';
import { SUPPORT_LINKS } from '../data/sponsors.js';

const DISMISS_STORAGE_KEY = 'developrkit_support_dismissed';
const APPEAR_DELAY_MS = 45000;
const MIN_SAFE_VIEWPORT_HEIGHT = 700;
const MIN_SCROLL_Y_ON_SHORT_VIEWPORT = 140;

export default function SupportToast() {
  const [isVisible, setIsVisible] = useState(false);
  const [isEntered, setIsEntered] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(DISMISS_STORAGE_KEY) === '1') {
        return undefined;
      }
    } catch {
      // Ignore storage read errors in restricted browsing modes
    }

    let timerElapsed = false;
    let scrollListener = null;

    const revealIfSafe = () => {
      const hasEnoughRoom =
        window.innerHeight >= MIN_SAFE_VIEWPORT_HEIGHT ||
        window.scrollY >= MIN_SCROLL_Y_ON_SHORT_VIEWPORT;

      if (!hasEnoughRoom) return false;

      setIsVisible(true);
      requestAnimationFrame(() => {
        setIsEntered(true);
      });
      return true;
    };

    const showTimer = setTimeout(() => {
      timerElapsed = true;
      if (!revealIfSafe()) {
        scrollListener = () => {
          if (timerElapsed && revealIfSafe() && scrollListener) {
            window.removeEventListener('scroll', scrollListener);
            scrollListener = null;
          }
        };
        window.addEventListener('scroll', scrollListener, { passive: true });
      }
    }, APPEAR_DELAY_MS);

    return () => {
      clearTimeout(showTimer);
      if (scrollListener) {
        window.removeEventListener('scroll', scrollListener);
      }
    };
  }, []);

  const handleDismiss = () => {
    setIsEntered(false);
    setIsVisible(false);
    try {
      localStorage.setItem(DISMISS_STORAGE_KEY, '1');
    } catch {
      // Ignore storage write errors
    }
  };

  if (!isVisible) return null;

  return (
    <aside
      role="dialog"
      aria-label="Support DeveloprKit"
      className={`fixed bottom-16 right-4 z-40 w-[calc(100vw-2rem)] max-w-xs rounded-xl border border-zinc-200 bg-white p-3.5 shadow-xl transition-all duration-300 dark:border-zinc-800 dark:bg-zinc-950 ${
        isEntered ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      }`}
    >
      <div className="flex items-start justify-between gap-2.5">
        <div className="min-w-0">
          <h3 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
            Love DeveloprKit?
          </h3>
          <p className="mt-0.5 text-[11px] leading-snug text-zinc-600 dark:text-zinc-400">
            100% free &amp; open source. Star on GitHub or buy me a coffee.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close support reminder"
          className="shrink-0 rounded-md border border-zinc-200 p-1 text-zinc-400 transition-colors hover:bg-zinc-50 hover:text-zinc-700 dark:border-zinc-800 dark:hover:bg-zinc-900 dark:hover:text-zinc-200"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Uniform h-8 Single-Line Action Row */}
      <div className="mt-2.5 flex items-center gap-1.5">
        <a
          href={SUPPORT_LINKS.coffeeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-amber-400 px-2.5 text-[11px] font-semibold text-zinc-950 transition-colors hover:bg-amber-300 dark:bg-amber-400 dark:text-zinc-950 dark:hover:bg-amber-300"
        >
          <Coffee className="h-3.5 w-3.5 shrink-0" />
          <span>Coffee</span>
        </a>

        <a
          href={SUPPORT_LINKS.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          <Star className="h-3.5 w-3.5 shrink-0 text-amber-500" />
          <span>Star</span>
        </a>

        <button
          type="button"
          onClick={handleDismiss}
          className="inline-flex h-8 shrink-0 items-center whitespace-nowrap rounded-lg px-2 text-[11px] font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-200"
        >
          Later
        </button>
      </div>
    </aside>
  );
}

