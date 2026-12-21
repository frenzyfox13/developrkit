// ============================================================================
// FeaturedStrip — Compact Original 3-Card Spotlight Below the Hero
// Gives first-time visitors an instant sense of DeveloprKit's highest-value
// areas (Interactive Lab, AI Skills, Latest X Drop) without copying any other
// site's grid or adding visual clutter.
// ============================================================================

import { ArrowUpRight, Bot, Sparkles, Zap } from 'lucide-react';
import xDrops from '../data/xDrops.json';

export default function FeaturedStrip({ onOpenLab, onOpenSkills }) {
  const latestDrop = xDrops[0];

  const cards = [
    {
      id: 'lab',
      icon: Sparkles,
      badge: '25 live',
      title: 'Interactive Lab',
      summary: 'AI status orbs, wireframe spheres, liquid shaders & pure CSS toys.',
      action: 'Open Lab',
      onClick: onOpenLab,
      accent: 'text-violet-600 bg-violet-50 border-violet-200/70 dark:text-violet-300 dark:bg-violet-950/50 dark:border-violet-900/60',
    },
    {
      id: 'skills',
      icon: Bot,
      badge: '23 + MCP',
      title: 'AI Skills & MCP',
      summary: 'Copy-ready SKILL.md rules & zero-auth /api/mcp for Cursor and Claude.',
      action: 'Browse Skills',
      onClick: onOpenSkills,
      accent: 'text-sky-700 bg-sky-50 border-sky-200/70 dark:text-sky-300 dark:bg-sky-950/50 dark:border-sky-900/60',
    },
    {
      id: 'drop',
      icon: Zap,
      badge: 'X Drop',
      title: latestDrop?.title || 'Latest Drop',
      summary: 'Fresh hand-picked finds shared on @mujebolnedo with direct unlock links.',
      action: 'Open Drop',
      href: latestDrop ? `/drop/${latestDrop.slug}` : '/make-drop',
      accent: 'text-amber-700 bg-amber-50 border-amber-200/70 dark:text-amber-300 dark:bg-amber-950/50 dark:border-amber-900/60',
    },
  ];

  return (
    <section
      aria-label="Featured highlights"
      className="mx-auto mt-5 max-w-6xl px-4 sm:px-6"
    >
      <div className="grid gap-3 sm:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          const content = (
            <>
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-xl border ${card.accent}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="rounded-full border border-zinc-200/80 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] font-medium text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                  {card.badge}
                </span>
              </div>

              <div className="mt-3">
                <h2 className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                  {card.title}
                </h2>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {card.summary}
                </p>
              </div>

              <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-zinc-700 transition-colors group-hover:text-zinc-950 dark:text-zinc-300 dark:group-hover:text-white">
                <span>{card.action}</span>
                <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
            </>
          );

          const classes =
            'group flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white/85 p-4 text-left transition-all hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-white hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:border-zinc-700 dark:hover:bg-zinc-900';

          return card.href ? (
            <a key={card.id} href={card.href} className={classes}>
              {content}
            </a>
          ) : (
            <button key={card.id} type="button" onClick={card.onClick} className={classes}>
              {content}
            </button>
          );
        })}
      </div>
    </section>
  );
}

