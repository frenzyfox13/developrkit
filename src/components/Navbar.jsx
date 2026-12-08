// ============================================================================
// Navbar Component — DeveloprKit
// Sticky top navigation bar with:
//   1. Brand logo & wordmark (clicks back to first tab)
//   2. Clickable "Search (Ctrl+K)" trigger for CommandSearch
//   3. Dark / Light mode toggle persisted in localStorage
//   4. GitHub Star link & Sponsor modal trigger
// Customize links or add header actions inside the right-hand action group.
// ============================================================================

import { Search, Sun, Moon, Star, Heart, Layers } from 'lucide-react';

const GITHUB_REPO_URL = 'https://github.com/frenzyfox13/developrkit';

export default function Navbar({
  isDark,
  onToggleTheme,
  onOpenSearch,
  onOpenSponsor,
  onResetHome,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/85 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/85">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        {/* ------------------------------------------------------------------
            Brand Logo & Wordmark
            Modify the icon or title text here to adjust branding.
           ------------------------------------------------------------------ */}
        <button
          type="button"
          onClick={onResetHome}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
          aria-label="DeveloprKit home"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-900 transition-colors group-hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:group-hover:border-zinc-700">
            <Layers className="h-4 w-4" />
          </span>
          <span className="flex items-baseline gap-2">
            <span className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              DeveloprKit
            </span>
            <span className="hidden rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-500 sm:inline-block dark:border-zinc-800 dark:text-zinc-400">
              v0.1
            </span>
          </span>
        </button>

        {/* ------------------------------------------------------------------
            Center Clickable Search Trigger (Ctrl+K / ⌘K)
            Opens the CommandSearch modal to jump between resource tabs.
           ------------------------------------------------------------------ */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex h-9 w-full max-w-xs items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-zinc-50/80 px-3 text-xs text-zinc-500 transition-colors hover:border-zinc-300 hover:bg-zinc-100/80 hover:text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-200"
          aria-label="Search resources (Ctrl+K)"
        >
          <span className="flex items-center gap-2 truncate">
            <Search className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Search resources...</span>
          </span>
          <kbd className="hidden shrink-0 rounded border border-zinc-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-500 sm:inline-block dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">
            Ctrl+K
          </kbd>
        </button>

        {/* ------------------------------------------------------------------
            Right Action Controls: Theme Toggle, GitHub Star, Sponsor Button
            Add or reorder utility buttons here.
           ------------------------------------------------------------------ */}
        <div className="flex items-center gap-2">
          {/* Dark / Light Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* GitHub Star Link */}
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 sm:inline-flex dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
          >
            <Star className="h-3.5 w-3.5 text-amber-500" />
            <span>Star</span>
          </a>

          {/* Sponsor Modal Trigger */}
          <button
            type="button"
            onClick={onOpenSponsor}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-900 bg-zinc-900 px-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            <Heart className="h-3.5 w-3.5" />
            <span>Sponsor</span>
          </button>
        </div>
      </div>
    </header>
  );
}

