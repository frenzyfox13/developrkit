// ============================================================================
// BentoGrid — Responsive 3-Column Feature Bento Grid
// Features subtle hover lift, Lucide icon badges, and configurable span/gap.
// Tunable props: columns, gap, radius, heroSpan, accentColor.
// ============================================================================

import { Zap, ShieldCheck, Layers, Sparkles } from 'lucide-react';

const BENTO_TILES = [
  {
    id: 'speed',
    title: 'Zero-Runtime Bloat',
    desc: 'Built strictly with standard React, CSS tokens, and crisp Lucide icons.',
    tag: 'Performance',
    Icon: Zap,
    featured: true,
  },
  {
    id: 'a11y',
    title: 'WCAG AA+ Contrast',
    desc: 'Adaptive Light and Dark surfaces out of the box.',
    tag: 'Accessibility',
    Icon: ShieldCheck,
    featured: false,
  },
  {
    id: 'tokens',
    title: 'Design Token Ready',
    desc: 'Drops neatly into Tailwind v3 or v4 @theme blocks.',
    tag: 'Systems',
    Icon: Layers,
    featured: false,
  },
  {
    id: 'ai',
    title: 'AI Agent Friendly',
    desc: 'Structured JSX & registry JSON ready for Cursor, Claude & Codex.',
    tag: 'Workflow',
    Icon: Sparkles,
    featured: true,
  },
];

export default function BentoGrid({
  columns = 3,
  gap = 14,
  radius = 14,
  heroSpan = 2,
  accentColor = '#6366f1',
}) {
  const safeCols = Math.max(2, Math.min(3, Math.round(Number(columns) || 3)));
  const safeGap = Math.max(6, Math.min(28, Number(gap) || 14));
  const safeRadius = Math.max(0, Math.min(24, Number(radius) || 14));
  const safeSpan = Math.max(1, Math.min(safeCols, Math.round(Number(heroSpan) || 2)));

  return (
    <div className="w-full py-2">
      <div
        className={`grid grid-cols-1 ${safeCols === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}
        style={{ gap: `${safeGap}px` }}
      >
        {BENTO_TILES.map((tile) => {
          const Icon = tile.Icon;
          const spanClass =
            tile.featured && safeSpan === 2
              ? 'md:col-span-2'
              : 'md:col-span-1';

          return (
            <div
              key={tile.id}
              className={`group flex flex-col justify-between border border-zinc-200 bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-700 ${spanClass}`}
              style={{ borderRadius: `${safeRadius}px` }}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 transition-transform group-hover:scale-105 dark:border-zinc-800 dark:bg-zinc-900"
                  style={{ color: accentColor }}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                </span>
                <span className="rounded-full border border-zinc-200 px-2 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                  {tile.tag}
                </span>
              </div>

              <div className="mt-4">
                <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                  {tile.title}
                </h4>
                <p className="mt-1 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {tile.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

