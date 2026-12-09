// ============================================================================
// Dismissible "Love DeveloprKit?" Support Card — DeveloprKit
// Appears smoothly in the bottom-right corner 45 seconds after page load
// unless already dismissed (persisted under localStorage key
// 'developrkit_support_dismissed').
// Customize links inside src/data/sponsors.js (SUPPORT_LINKS).
// ============================================================================

import { useEffect, useState } from 'react';
import { Coffee, Star, X } from 'lucide-react';
import { SUPPORT_LINKS } from '../data/sponsors.js';

const DISMISS_STORAGE_KEY = 'developrkit_support_dismissed';
const APPEAR_DELAY_MS = 45000;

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

    const showTimer = setTimeout(() => {
      setIsVisible(true);
      requestAnimationFrame(() => {
        setIsEntered(true);
      });
    }, APPEAR_DELAY_MS);

    return () => clearTimeout(showTimer);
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
      className={`fixed bottom-5 right-5 z-40 w-[calc(100vw-2.5rem)] max-w-sm rounded-xl border border-zinc-200 bg-white p-4 shadow-xl transition-all duration-300 dark:border-zinc-800 dark:bg-zinc-950 ${
        isEntered ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
            Love DeveloprKit?
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            100% free, browser-local &amp; open source. Star on GitHub or buy me a coffee to support future updates.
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
      <div className="mt-3.5 grid grid-cols-2 gap-2">
        <a
          href={SUPPORT_LINKS.coffeeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-amber-400 px-2.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-amber-300 dark:bg-amber-400 dark:text-zinc-950 dark:hover:bg-amber-300"
        >
          <Coffee className="h-3.5 w-3.5 shrink-0" />
          <span>Buy me a coffee</span>
        </a>

        <a
          href={SUPPORT_LINKS.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-8 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          <Star className="h-3.5 w-3.5 shrink-0 text-amber-500" />
          <span>Star on GitHub</span>
        </a>
      </div>

      <div className="mt-2.5 flex justify-end">
        <button
          type="button"
          onClick={handleDismiss}
          className="whitespace-nowrap text-[11px] font-medium text-zinc-500 transition-colors hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
        >
          Maybe later
        </button>
      </div>
    </aside>
  );
}

