// ============================================================================
// ViewModeToggle Component — Shared List / Grid Switcher
// Keeps layout switching calm, consistent, and accessible across galleries.
// ============================================================================

import { LayoutGrid, List as ListIcon } from 'lucide-react';

export default function ViewModeToggle({
  viewMode = 'grid',
  onChange,
  label = 'Layout view',
}) {
  return (
    <div
      className="inline-flex h-9 shrink-0 items-center rounded-xl border border-zinc-200 bg-white p-0.5 dark:border-zinc-800 dark:bg-zinc-950"
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => onChange && onChange('list')}
        aria-pressed={viewMode === 'list'}
        title="List view"
        className={`inline-flex h-7 w-8 items-center justify-center rounded-lg transition-colors ${
          viewMode === 'list'
            ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
            : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
        }`}
      >
        <ListIcon className="h-3.5 w-3.5 shrink-0" />
      </button>

      <button
        type="button"
        onClick={() => onChange && onChange('grid')}
        aria-pressed={viewMode === 'grid'}
        title="Grid view"
        className={`inline-flex h-7 w-8 items-center justify-center rounded-lg transition-colors ${
          viewMode === 'grid'
            ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
            : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
        }`}
      >
        <LayoutGrid className="h-3.5 w-3.5 shrink-0" />
      </button>
    </div>
  );
}

