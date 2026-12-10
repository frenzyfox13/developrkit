// ============================================================================
// SlidingPillTabs — Accessible Tabs with Spring CSS Sliding Active Pill
// Supports mouse click, focus, and ArrowLeft / ArrowRight / Home / End keys.
// Tunable props: pillColor, radius, gap, durationMs.
// ============================================================================

import { useEffect, useRef, useState } from 'react';

const TAB_ITEMS = [
  { id: 'overview', label: 'Overview', body: 'Smooth sliding background indicator tracked via live tab coordinates.' },
  { id: 'tokens', label: 'Tokens', body: 'Keyboard ArrowLeft / ArrowRight / Home / End focus & selection built in.' },
  { id: 'analytics', label: 'Metrics', body: 'Zero external animation libraries — pure CSS cubic-bezier transitions.' },
  { id: 'settings', label: 'Settings', body: 'Customize pill tint, radius, spacing, and spring timing dynamically.' },
];

export default function SlidingPillTabs({
  pillColor = '#18181b',
  radius = 10,
  gap = 4,
  durationMs = 240,
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, opacity: 0 });
  const tabRefs = useRef([]);

  const safeRadius = Math.max(0, Math.min(24, Number(radius) || 10));
  const safeGap = Math.max(0, Math.min(16, Number(gap) || 4));
  const safeDuration = Math.max(80, Math.min(600, Number(durationMs) || 240));

  useEffect(() => {
    const activeEl = tabRefs.current[activeIdx];
    if (!activeEl) return;
    setPillStyle({
      left: activeEl.offsetLeft,
      width: activeEl.offsetWidth,
      opacity: 1,
    });
  }, [activeIdx, gap, radius]);

  const handleKeyDown = (event, idx) => {
    let nextIdx = null;
    if (event.key === 'ArrowRight') nextIdx = (idx + 1) % TAB_ITEMS.length;
    else if (event.key === 'ArrowLeft') nextIdx = (idx - 1 + TAB_ITEMS.length) % TAB_ITEMS.length;
    else if (event.key === 'Home') nextIdx = 0;
    else if (event.key === 'End') nextIdx = TAB_ITEMS.length - 1;

    if (nextIdx !== null) {
      event.preventDefault();
      setActiveIdx(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col items-center gap-4 py-4">
      <div
        role="tablist"
        aria-label="Workspace sections"
        className="relative inline-flex flex-wrap items-center border border-zinc-200 bg-zinc-100/80 p-1 dark:border-zinc-800 dark:bg-zinc-900"
        style={{ gap: `${safeGap}px`, borderRadius: `${safeRadius + 2}px` }}
      >
        {/* Sliding active indicator pill */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 top-1 shadow-sm"
          style={{
            left: `${pillStyle.left}px`,
            width: `${pillStyle.width}px`,
            opacity: pillStyle.opacity,
            backgroundColor: pillColor,
            borderRadius: `${safeRadius}px`,
            transition: `left ${safeDuration}ms cubic-bezier(0.22, 1, 0.36, 1), width ${safeDuration}ms cubic-bezier(0.22, 1, 0.36, 1)`,
          }}
        />

        {TAB_ITEMS.map((tab, idx) => {
          const isSelected = activeIdx === idx;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              role="tab"
              type="button"
              tabIndex={isSelected ? 0 : -1}
              aria-selected={isSelected}
              onClick={() => setActiveIdx(idx)}
              onKeyDown={(event) => handleKeyDown(event, idx)}
              className={`relative z-10 inline-flex h-8 shrink-0 items-center whitespace-nowrap px-3.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
                isSelected
                  ? 'text-white'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
              style={{ borderRadius: `${safeRadius}px` }}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Active Tab Content Card */}
      <div
        role="tabpanel"
        className="w-full border border-zinc-200 bg-white p-4 text-center dark:border-zinc-800 dark:bg-zinc-950"
        style={{ borderRadius: `${safeRadius + 2}px` }}
      >
        <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
          {TAB_ITEMS[activeIdx].label} Panel
        </div>
        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
          {TAB_ITEMS[activeIdx].body}
        </p>
      </div>
    </div>
  );
}

