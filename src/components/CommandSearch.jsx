// ============================================================================
// CommandSearch Modal (Ctrl+K / ⌘K) — DeveloprKit
// Lets visitors quickly filter and jump between all 6 resource tabs using
// either mouse clicks or keyboard arrows + Enter.
// Future chunks can also register individual resource items into this modal.
// ============================================================================

import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, ArrowRight, X } from 'lucide-react';
import { DIRECTORY_TABS } from '../data/tabs.js';

export default function CommandSearch({
  isOpen,
  activeTab,
  onClose,
  onSelectTab,
}) {
  const [query, setQuery] = useState('');
  const [highlightedIndex, setHighlightedIndex] = useState(0);
  const inputRef = useRef(null);

  // Filter the 6 tabs by label, description, or keywords
  const filteredTabs = useMemo(() => {
    const clean = query.trim().toLowerCase();
    if (!clean) return DIRECTORY_TABS;

    return DIRECTORY_TABS.filter(
      (tab) =>
        tab.label.toLowerCase().includes(clean) ||
        tab.description.toLowerCase().includes(clean) ||
        tab.keywords.some((kw) => kw.includes(clean))
    );
  }, [query]);

  // Reset query and focus the search field each time the modal opens
  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setHighlightedIndex(0);

    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 10);

    return () => clearTimeout(timer);
  }, [isOpen]);

  // Keep highlighted index valid when filtering narrows the list
  useEffect(() => {
    if (highlightedIndex >= filteredTabs.length) {
      setHighlightedIndex(0);
    }
  }, [filteredTabs.length, highlightedIndex]);

  // Keyboard navigation inside the open search modal
  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }

    if (filteredTabs.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlightedIndex((prev) => (prev + 1) % filteredTabs.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlightedIndex((prev) => (prev - 1 + filteredTabs.length) % filteredTabs.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const target = filteredTabs[highlightedIndex];
      if (target) {
        onSelectTab(target.id);
        onClose();
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-950/50 px-4 pt-20 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick command search"
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
        onClick={(event) => event.stopPropagation()}
        onKeyDown={handleKeyDown}
      >
        {/* ------------------------------------------------------------------
            Search Input Row
           ------------------------------------------------------------------ */}
        <div className="flex items-center gap-2.5 border-b border-zinc-200 px-3.5 py-3 dark:border-zinc-800">
          <Search className="h-4 w-4 shrink-0 text-zinc-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Jump to Color Palettes, Font Pairings, SVG Icons..."
            className="w-full bg-transparent text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100 dark:placeholder:text-zinc-500"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-zinc-200 p-1 text-zinc-400 transition-colors hover:text-zinc-700 dark:border-zinc-800 dark:hover:text-zinc-200"
            aria-label="Close search"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* ------------------------------------------------------------------
            Matching Tab Results
           ------------------------------------------------------------------ */}
        <div className="max-h-80 overflow-y-auto p-2">
          <div className="px-2 pb-1.5 pt-1 text-[11px] font-medium uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
            Jump to Section
          </div>

          {filteredTabs.length === 0 ? (
            <div className="px-3 py-6 text-center text-xs text-zinc-500 dark:text-zinc-400">
              No sections match &ldquo;{query}&rdquo;. Try palettes, fonts, icons, or radar.
            </div>
          ) : (
            <ul className="space-y-1">
              {filteredTabs.map((tab, index) => {
                const isHighlighted = index === highlightedIndex;
                const isCurrent = tab.id === activeTab;

                return (
                  <li key={tab.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setHighlightedIndex(index)}
                      onClick={() => {
                        onSelectTab(tab.id);
                        onClose();
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors ${
                        isHighlighted
                          ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100'
                          : 'text-zinc-700 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-900/60'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold">{tab.label}</span>
                          {isCurrent && (
                            <span className="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
                              Active
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 truncate text-xs text-zinc-500 dark:text-zinc-400">
                          {tab.description}
                        </p>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* ------------------------------------------------------------------
            Keyboard Shortcut Footer Hints
           ------------------------------------------------------------------ */}
        <div className="flex items-center justify-between border-t border-zinc-200 bg-zinc-50/70 px-3.5 py-2 text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400">
          <span>Use ↑↓ to move, Enter to open</span>
          <span className="font-mono">Esc to close</span>
        </div>
      </div>
    </div>
  );
}

