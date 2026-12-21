// ============================================================================
// UI Blocks Dataset — DeveloprKit (Cleaned & Curated — 50 High-Craft Blocks)
// Contains 50 production-ready Tailwind CSS & Pure CSS snippets across:
//   Buttons (12), Loaders (12), Cards (7), Navbars (3), AI Chats (3),
//   Sign-in (3), Testimonials (2), Heroes (1), Footers (3), and CTA & Pricing (4).
// Add new blocks in BASE_UI_BLOCKS, uiBlocksExtras.js, or uiBlocksExpanded16.js.
// ============================================================================

import {
  ANIMATED_BUTTON_BLOCKS,
  PURE_CSS_LOADER_BLOCKS,
} from './uiBlocksExtras.js';
import { HIGH_DEMAND_UI_BLOCKS } from './uiBlocksExpanded16.js';

export const UI_BLOCK_CATEGORIES = [
  'All',
  'Buttons',
  'Loaders',
  'Cards',
  'Navbars',
  'AI Chats',
  'Sign-in',
  'Testimonials',
  'Heroes',
  'Footers',
  'CTA & Pricing',
];

const BASE_UI_BLOCKS = [
  {
    id: 'saas-hero-pill',
    title: 'SaaS Hero with Pill Badge',
    category: 'Heroes',
    description: 'Centered announcement pill, crisp headline, and dual primary/secondary CTA buttons.',
    html: `<section class="rounded-xl border border-zinc-200 bg-white px-6 py-10 text-center dark:border-zinc-800 dark:bg-zinc-950">
  <span class="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
    <span class="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
    Now in public beta v2.4
  </span>
  <h2 class="mx-auto mt-4 max-w-md text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
    Ship thoughtful interfaces in half the time.
  </h2>
  <p class="mx-auto mt-2.5 max-w-sm text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
    Clean building blocks crafted for fast React and Tailwind apps with zero bloat.
  </p>
  <div class="mt-6 flex flex-wrap items-center justify-center gap-2.5">
    <a href="#" class="rounded-lg bg-zinc-900 px-4 py-2 text-xs font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200">
      Start Building
    </a>
    <a href="#" class="rounded-lg border border-zinc-200 bg-white px-4 py-2 text-xs font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900">
      View Docs
    </a>
  </div>
</section>`,
  },
  {
    id: 'bento-feature-grid',
    title: '3-Tile Bento Feature Grid',
    category: 'Cards',
    description: 'Asymmetric 3-card bento showcase with subtle 1px borders and clean visual hierarchy.',
    html: `<div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
  <div class="rounded-xl border border-zinc-200 bg-white p-4 sm:col-span-2 dark:border-zinc-800 dark:bg-zinc-950">
    <span class="font-mono text-[10px] uppercase tracking-wider text-indigo-600 dark:text-indigo-400">Speed</span>
    <h3 class="mt-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">Instant Edge Caching</h3>
    <p class="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
      Serve static tokens and components globally in under 30ms.
    </p>
  </div>
  <div class="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
    <span class="font-mono text-[10px] uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Zero Lock-in</span>
    <h3 class="mt-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">Pure HTML</h3>
    <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">Copy straight into any app.</p>
  </div>
  <div class="rounded-xl border border-zinc-200 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-900/60">
    <span class="font-mono text-[10px] uppercase tracking-wider text-amber-600 dark:text-amber-400">Dark Mode</span>
    <h3 class="mt-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">Adaptive Contrast</h3>
    <p class="mt-1 text-xs text-zinc-500 dark:text-zinc-400">Built for day and night.</p>
  </div>
  <div class="rounded-xl border border-zinc-200 bg-white p-4 sm:col-span-2 dark:border-zinc-800 dark:bg-zinc-950">
    <span class="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Workflow</span>
    <h3 class="mt-1.5 text-sm font-semibold text-zinc-900 dark:text-zinc-100">AI-Ready Prompts Included</h3>
    <p class="mt-1 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
      Hand clean specs directly to Cursor, Claude, or Antigravity.
    </p>
  </div>
</div>`,
  },
  {
    id: 'dark-gradient-cta',
    title: 'Dark Gradient CTA Banner',
    category: 'CTA & Pricing',
    description: 'High-contrast dark gradient conversion banner ready for the bottom of landing pages.',
    html: `<section class="rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-950 via-zinc-900 to-indigo-950 p-6 text-white">
  <div class="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
    <div>
      <h3 class="text-base font-semibold tracking-tight">Ready to launch your next idea?</h3>
      <p class="mt-1 text-xs text-zinc-300">Start free today — no credit card or account setup needed.</p>
    </div>
    <a href="#" class="shrink-0 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200">
      Launch Free &rarr;
    </a>
  </div>
</section>`,
  },
  {
    id: 'newsletter-social-dark-footer',
    title: 'Newsletter + Social Dark Footer',
    category: 'Footers',
    description: 'High-contrast dark footer pairing a compact email signup form with clean link pills.',
    html: `<footer class="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 text-zinc-100">
  <div class="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
    <div class="max-w-xs">
      <div class="text-xs font-semibold text-white">Stay in the loop</div>
      <p class="mt-1 text-[11px] text-zinc-400">Monthly release notes and zero marketing fluff.</p>
    </div>
    <form class="flex w-full max-w-xs gap-2">
      <input type="email" placeholder="you@domain.com" class="h-8 flex-1 rounded-lg border border-zinc-800 bg-zinc-900 px-3 text-xs text-white placeholder:text-zinc-500 focus:border-zinc-600 focus:outline-none" />
      <button type="submit" class="h-8 shrink-0 rounded-lg bg-white px-3 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200">
        Join
      </button>
    </form>
  </div>
  <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-800/80 pt-4 text-[11px] text-zinc-400">
    <span>&copy; 2026 StudioKit</span>
    <div class="flex items-center gap-3">
      <a href="#" class="hover:text-white">GitHub</a>
      <a href="#" class="hover:text-white">X / Twitter</a>
      <a href="#" class="hover:text-white">Discord</a>
    </div>
  </div>
</footer>`,
  },
  {
    id: 'two-tier-saas-pricing-card',
    title: '2-Tier SaaS Pricing Comparison',
    category: 'CTA & Pricing',
    description: 'Clean Starter vs Pro pricing grid highlighting the recommended tier with a Popular badge.',
    html: `<div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
  <div class="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
    <div>
      <div class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Starter</div>
      <div class="mt-2 flex items-baseline gap-1">
        <span class="text-2xl font-bold text-zinc-900 dark:text-zinc-100">$0</span>
        <span class="text-[11px] text-zinc-500">/ forever</span>
      </div>
      <ul class="mt-3 space-y-1.5 text-[11px] text-zinc-600 dark:text-zinc-400">
        <li>&#10003; Unlimited local exports</li>
        <li>&#10003; MIT licensed components</li>
      </ul>
    </div>
    <button type="button" class="mt-4 w-full rounded-lg border border-zinc-200 bg-zinc-50 py-1.5 text-xs font-medium text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800">
      Start Free
    </button>
  </div>
  <div class="flex flex-col justify-between rounded-xl border-2 border-indigo-600 bg-white p-4 dark:border-indigo-500 dark:bg-zinc-950">
    <div>
      <div class="flex items-center justify-between gap-2">
        <span class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Team Pro</span>
        <span class="rounded-full bg-indigo-600 px-2 py-0.5 text-[10px] font-medium text-white">Popular</span>
      </div>
      <div class="mt-2 flex items-baseline gap-1">
        <span class="text-2xl font-bold text-zinc-900 dark:text-zinc-100">$29</span>
        <span class="text-[11px] text-zinc-500">/ month</span>
      </div>
      <ul class="mt-3 space-y-1.5 text-[11px] text-zinc-600 dark:text-zinc-300">
        <li>&#10003; Shared team design packs</li>
        <li>&#10003; Priority support &amp; updates</li>
      </ul>
    </div>
    <button type="button" class="mt-4 w-full rounded-lg bg-indigo-600 py-1.5 text-xs font-medium text-white transition hover:bg-indigo-500">
      Upgrade Now
    </button>
  </div>
</div>`,
  },
];

export const UI_BLOCKS = [
  ...ANIMATED_BUTTON_BLOCKS,
  ...PURE_CSS_LOADER_BLOCKS,
  ...HIGH_DEMAND_UI_BLOCKS,
  ...BASE_UI_BLOCKS,
];

