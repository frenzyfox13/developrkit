// ============================================================================
// Navbar Component — DeveloprKit
// Sticky top navigation bar with:
//   1. Brand logo & wordmark (clicks back to first tab)
//   2. Clickable "Search (Ctrl+K)" trigger for CommandSearch
//   3. Dark / Light mode toggle persisted in localStorage
//   4. GitHub Star link & Sponsor modal trigger
// Customize links or add header actions inside the right-hand action group.
// ============================================================================

import { useEffect, useState } from 'react';
import {
  Search,
  Sun,
  Moon,
  Star,
  Heart,
  Layers,
  Compass,
  Package,
  Wrench,
  Bot,
  Coffee,
  Cpu,
} from 'lucide-react';
import { SUPPORT_LINKS } from '../data/sponsors.js';

const GITHUB_REPO_URL = SUPPORT_LINKS.githubUrl;
const GITHUB_REPO_API = 'https://api.github.com/repos/frenzyfox13/developrkit';
const STARS_CACHE_KEY = 'developrkit_gh_stars_v1';
const STARS_CACHE_TTL_MS = 15 * 60 * 1000;

export default function Navbar({
  isDark,
  activeTab,
  kitCount = 0,
  onToggleTheme,
  onOpenSearch,
  onOpenSponsor,
  onOpenDirectory,
  onOpenSkills,
  onOpenTools,
  onOpenLab,
  onOpenAiDocs,
  onOpenStarterKit,
  onResetHome,
}) {
  const [starCount, setStarCount] = useState(() => {
    try {
      const cached = JSON.parse(sessionStorage.getItem(STARS_CACHE_KEY) || 'null');
      if (cached && typeof cached.count === 'number') {
        return cached.count;
      }
    } catch {
      // Ignore storage errors
    }
    return null;
  });

  // Fetch live GitHub star count once every 15 minutes (cached in sessionStorage)
  useEffect(() => {
    try {
      const cached = JSON.parse(sessionStorage.getItem(STARS_CACHE_KEY) || 'null');
      if (
        cached &&
        typeof cached.count === 'number' &&
        Date.now() - (cached.fetchedAt || 0) < STARS_CACHE_TTL_MS
      ) {
        return undefined;
      }
    } catch {
      // Ignore storage errors
    }

    const controller = new AbortController();
    fetch(GITHUB_REPO_API, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (typeof data?.stargazers_count === 'number') {
          setStarCount(data.stargazers_count);
          try {
            sessionStorage.setItem(
              STARS_CACHE_KEY,
              JSON.stringify({
                count: data.stargazers_count,
                fetchedAt: Date.now(),
              })
            );
          } catch {
            // Ignore storage quota errors
          }
        }
      })
      .catch(() => {
        // Silent fallback to plain Star button when offline or rate-limited
      });

    return () => controller.abort();
  }, []);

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
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap text-left focus:outline-none"
          aria-label="DeveloprKit home"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-900 transition-colors group-hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:group-hover:border-zinc-700">
            <Layers className="h-4 w-4 shrink-0" />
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
          className="flex h-9 min-w-[120px] flex-1 max-w-[175px] items-center justify-between gap-2 rounded-lg border border-zinc-200 bg-zinc-50/80 px-2.5 text-xs text-zinc-500 transition-colors hover:border-zinc-300 hover:bg-zinc-100/80 hover:text-zinc-800 xl:px-3 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-200"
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
            Right Action Controls: Directory, Theme Toggle, GitHub Star, Sponsor
            Add or reorder utility buttons here.
           ------------------------------------------------------------------ */}
        <div className="flex shrink-0 items-center gap-1.5 xl:gap-2">
          {/* Quick Jump to Interactive 3D & WebGL Lab */}
          {onOpenLab && (
            <button
              type="button"
              onClick={onOpenLab}
              className={`hidden h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium transition-colors xl:inline-flex ${
                activeTab === 'lab'
                  ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              <Cpu className="h-3.5 w-3.5 shrink-0" />
              <span>Lab</span>
            </button>
          )}

          {/* Quick Jump to Color & Theme Tools */}
          {onOpenTools && (
            <button
              type="button"
              onClick={onOpenTools}
              className={`hidden h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium transition-colors lg:inline-flex ${
                activeTab === 'tools'
                  ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              <Wrench className="h-3.5 w-3.5 shrink-0" />
              <span>Tools</span>
            </button>
          )}

          {/* Quick Jump to AI Skills Tab */}
          {onOpenSkills && (
            <button
              type="button"
              onClick={onOpenSkills}
              className={`hidden h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium transition-colors xl:inline-flex ${
                activeTab === 'skills'
                  ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              <Bot className="h-3.5 w-3.5 shrink-0" />
              <span>AI Skills</span>
            </button>
          )}

          {/* Quick Jump to Curated Directory Tab */}
          {onOpenDirectory && (
            <button
              type="button"
              onClick={onOpenDirectory}
              className={`hidden h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border px-2.5 text-xs font-medium transition-colors md:inline-flex ${
                activeTab === 'directory'
                  ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                  : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              <Compass className="h-3.5 w-3.5 shrink-0" />
              <span>Directory</span>
            </button>
          )}

          {/* AI Agent Docs / llms.txt Modal Trigger */}
          {onOpenAiDocs && (
            <button
              type="button"
              onClick={onOpenAiDocs}
              className="hidden h-9 shrink-0 items-center gap-1 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 font-mono text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 sm:inline-flex dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
              title="AI Agent Ready (/llms.txt)"
            >
              <span className="text-zinc-400 dark:text-zinc-500">&lt;/&gt;</span>
              <span>llms.txt</span>
            </button>
          )}

          {/* My Starter Kit Drawer Trigger with Live Count Badge */}
          {onOpenStarterKit && (
            <button
              type="button"
              onClick={onOpenStarterKit}
              className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-700 dark:hover:bg-zinc-900"
              title="Open My Starter Kit drawer"
            >
              <Package className="h-3.5 w-3.5 shrink-0 text-zinc-500 dark:text-zinc-400" />
              <span className="hidden sm:inline">Starter Kit</span>
              <span
                className={`inline-flex min-w-[18px] items-center justify-center rounded-full px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                  kitCount > 0
                    ? 'bg-emerald-500/15 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                    : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400'
                }`}
              >
                {kitCount}
              </span>
            </button>
          )}

          {/* Dark / Light Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Buy Me a Coffee Support Link */}
          <a
            href={SUPPORT_LINKS.coffeeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-amber-300/80 bg-amber-50 px-2.5 text-xs font-medium text-amber-900 transition-colors hover:border-amber-400 hover:bg-amber-100/80 sm:inline-flex dark:border-amber-700/60 dark:bg-amber-950/35 dark:text-amber-200 dark:hover:border-amber-600 dark:hover:bg-amber-950/60"
            title="Support DeveloprKit on Buy Me a Coffee"
          >
            <Coffee className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
            <span className="hidden 2xl:inline">Support</span>
          </a>

          {/* GitHub Star Link (with live sessionStorage-cached stargazers_count) */}
          <a
            href={GITHUB_REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-900 sm:inline-flex xl:px-3 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
          >
            <Star className="h-3.5 w-3.5 shrink-0 fill-amber-400 text-amber-500" />
            <span>Star</span>
            {starCount !== null && (
              <span className="inline-flex min-w-[18px] items-center justify-center rounded-full bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
                {starCount.toLocaleString()}
              </span>
            )}
          </a>

          {/* Sponsor Modal Trigger */}
          <button
            type="button"
            onClick={onOpenSponsor}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-900 bg-zinc-900 px-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            <Heart className="h-3.5 w-3.5 shrink-0" />
            <span>Sponsor</span>
          </button>
        </div>
      </div>
    </header>
  );
}

