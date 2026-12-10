// ============================================================================
// UI Blocks Expansion Dataset — 12 Animated Buttons + 12 Pure CSS Loaders
// Imported and merged into src/data/uiBlocks.js (zero external dependencies).
// All custom @keyframes and CSS classes are uniquely prefixed (dk-*) so all
// components animate smoothly side-by-side without style collisions.
// ============================================================================

export const ANIMATED_BUTTON_BLOCKS = [
  {
    id: 'btn-split-badge-action',
    title: 'Split Badge Action Button',
    category: 'Buttons',
    description: 'Pill button pairing bold action text with a contrasting sliding icon badge.',
    variants: [
      {
        label: 'Primary',
        html: `<button type="button" class="group inline-flex items-center overflow-hidden rounded-full bg-zinc-900 text-xs font-medium text-white shadow-sm transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200">
  <span class="px-4 py-2">Deploy Project</span>
  <span class="flex h-8 w-8 items-center justify-center bg-indigo-600 text-white transition-transform duration-200 group-hover:translate-x-0.5">&rarr;</span>
</button>`,
      },
      {
        label: 'Secondary',
        html: `<button type="button" class="group inline-flex items-center overflow-hidden rounded-full border border-zinc-200 bg-white text-xs font-medium text-zinc-900 shadow-xs transition hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100">
  <span class="px-4 py-2">Export Tokens</span>
  <span class="flex h-8 w-8 items-center justify-center border-l border-zinc-200 bg-zinc-50 text-zinc-700 transition group-hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">&rarr;</span>
</button>`,
      },
      {
        label: 'Ghost',
        html: `<button type="button" class="group inline-flex items-center overflow-hidden rounded-full px-1 py-1 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800/80">
  <span class="px-3 py-1">Explore Docs</span>
  <span class="flex h-6 w-6 items-center justify-center rounded-full bg-zinc-900 text-[11px] text-white transition-transform group-hover:scale-105 dark:bg-zinc-100 dark:text-zinc-900">&rarr;</span>
</button>`,
      },
      {
        label: 'Outline',
        html: `<button type="button" class="group inline-flex items-center overflow-hidden rounded-full border border-indigo-500/70 bg-transparent text-xs font-medium text-indigo-600 transition hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-indigo-950/40">
  <span class="px-4 py-2">Book Slot</span>
  <span class="flex h-8 w-8 items-center justify-center border-l border-indigo-500/40 transition-transform group-hover:translate-x-0.5">&rarr;</span>
</button>`,
      },
    ],
    html: `<button type="button" class="group inline-flex items-center overflow-hidden rounded-full bg-zinc-900 text-xs font-medium text-white shadow-sm transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200">
  <span class="px-4 py-2">Deploy Project</span>
  <span class="flex h-8 w-8 items-center justify-center bg-indigo-600 text-white transition-transform duration-200 group-hover:translate-x-0.5">&rarr;</span>
</button>`,
  },
  {
    id: 'btn-sliding-arrow-outline',
    title: 'Sliding Arrow Outline Button',
    category: 'Buttons',
    description: 'Clean button whose directional arrow glides smoothly forward on hover.',
    variants: [
      {
        label: 'Primary',
        html: `<button type="button" class="group inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-indigo-500">
  <span>Get Started</span>
  <span class="inline-block transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
</button>`,
      },
      {
        label: 'Secondary',
        html: `<button type="button" class="group inline-flex items-center gap-2 rounded-lg bg-zinc-100 px-4 py-2 text-xs font-medium text-zinc-900 transition hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-100 dark:hover:bg-zinc-700">
  <span>Continue</span>
  <span class="inline-block transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
</button>`,
      },
      {
        label: 'Ghost',
        html: `<button type="button" class="group inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100">
  <span>Read Guide</span>
  <span class="inline-block transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
</button>`,
      },
      {
        label: 'Outline',
        html: `<button type="button" class="group inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-xs font-medium text-zinc-800 transition hover:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-zinc-400">
  <span>View Changelog</span>
  <span class="inline-block transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
</button>`,
      },
    ],
    html: `<button type="button" class="group inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-xs font-medium text-white transition hover:bg-indigo-500">
  <span>Get Started</span>
  <span class="inline-block transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
</button>`,
  },
  {
    id: 'btn-pill-expand-circle',
    title: 'Pill Expand-Circle CTA Button',
    category: 'Buttons',
    description: 'Dot indicator expands smoothly into a crisp arrow circle on hover.',
    variants: [
      {
        label: 'Primary',
        html: `<button type="button" class="group inline-flex items-center gap-2.5 rounded-full bg-zinc-900 py-2 pl-4 pr-3 text-xs font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900">
  <span>Start Free Trial</span>
  <span class="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-[10px] transition-all duration-200 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white dark:bg-zinc-900/15">&rarr;</span>
</button>`,
      },
      {
        label: 'Secondary',
        html: `<button type="button" class="group inline-flex items-center gap-2.5 rounded-full border border-zinc-200 bg-zinc-50 py-2 pl-4 pr-3 text-xs font-medium text-zinc-900 transition hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100">
  <span>Browse Components</span>
  <span class="flex h-5 w-5 items-center justify-center rounded-full bg-zinc-200 text-[10px] text-zinc-700 transition-transform duration-200 group-hover:scale-110 dark:bg-zinc-800 dark:text-zinc-200">&rarr;</span>
</button>`,
      },
      {
        label: 'Ghost',
        html: `<button type="button" class="group inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800">
  <span class="h-2 w-2 rounded-full bg-emerald-500 transition-transform duration-200 group-hover:scale-150"></span>
  <span>Live Preview</span>
</button>`,
      },
      {
        label: 'Outline',
        html: `<button type="button" class="group inline-flex items-center gap-2.5 rounded-full border border-zinc-300 py-2 pl-4 pr-3 text-xs font-medium text-zinc-800 transition hover:border-zinc-900 dark:border-zinc-700 dark:text-zinc-200 dark:hover:border-zinc-400">
  <span>Launch Studio</span>
  <span class="flex h-5 w-5 items-center justify-center rounded-full border border-current text-[10px] transition-transform duration-200 group-hover:rotate-45">&nearr;</span>
</button>`,
      },
    ],
    html: `<button type="button" class="group inline-flex items-center gap-2.5 rounded-full bg-zinc-900 py-2 pl-4 pr-3 text-xs font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900">
  <span>Start Free Trial</span>
  <span class="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-[10px] transition-all duration-200 group-hover:scale-110 group-hover:bg-emerald-500 group-hover:text-white dark:bg-zinc-900/15">&rarr;</span>
</button>`,
  },
  {
    id: 'btn-shimmer-gradient-border',
    title: 'Shimmer Gradient Border Button',
    category: 'Buttons',
    description: 'Animated sweeping sheen framed inside a crisp gradient border wrapper.',
    variants: [
      {
        label: 'Primary',
        html: `<style>
@keyframes dk-btn-shimmer { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
.dk-shimmer-border { background: linear-gradient(90deg, #6366f1, #06b6d4, #10b981, #6366f1); background-size: 200% 100%; animation: dk-btn-shimmer 3s linear infinite; }
</style>
<button type="button" class="dk-shimmer-border inline-flex rounded-xl p-[1.5px] transition active:scale-[0.98]">
  <span class="rounded-[10.5px] bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition hover:bg-zinc-900">Generate with AI</span>
</button>`,
      },
      {
        label: 'Secondary',
        html: `<style>
@keyframes dk-btn-shimmer-s { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
.dk-shimmer-soft { background: linear-gradient(90deg, #a1a1aa, #6366f1, #a1a1aa); background-size: 200% 100%; animation: dk-btn-shimmer-s 3.5s linear infinite; }
</style>
<button type="button" class="dk-shimmer-soft inline-flex rounded-xl p-[1.5px] transition active:scale-[0.98]">
  <span class="rounded-[10.5px] bg-white px-4 py-2 text-xs font-medium text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">Sync Tokens</span>
</button>`,
      },
      {
        label: 'Ghost',
        html: `<button type="button" class="relative overflow-hidden rounded-xl px-4 py-2 text-xs font-medium text-indigo-600 transition hover:bg-indigo-500/10 dark:text-indigo-400">
  <span>&#10024; Magic Enhance</span>
</button>`,
      },
      {
        label: 'Outline',
        html: `<button type="button" class="rounded-xl border border-indigo-400/70 bg-transparent px-4 py-2 text-xs font-medium text-indigo-600 shadow-[0_0_16px_rgba(99,102,241,0.18)] transition hover:border-indigo-500 hover:shadow-[0_0_22px_rgba(99,102,241,0.32)] dark:text-indigo-300">
  <span>Pro Feature</span>
</button>`,
      },
    ],
    html: `<style>
@keyframes dk-btn-shimmer { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
.dk-shimmer-border { background: linear-gradient(90deg, #6366f1, #06b6d4, #10b981, #6366f1); background-size: 200% 100%; animation: dk-btn-shimmer 3s linear infinite; }
</style>
<button type="button" class="dk-shimmer-border inline-flex rounded-xl p-[1.5px] transition active:scale-[0.98]">
  <span class="rounded-[10.5px] bg-zinc-950 px-4 py-2 text-xs font-medium text-white transition hover:bg-zinc-900">Generate with AI</span>
</button>`,
  },
  {
    id: 'btn-neo-brutalist-offset',
    title: 'Neo-Brutalist Offset Shadow Button',
    category: 'Buttons',
    description: 'High-contrast 2px border with crisp offset block shadow that snaps on press.',
    variants: [
      {
        label: 'Primary',
        html: `<button type="button" class="rounded-lg border-2 border-zinc-950 bg-amber-300 px-4 py-2 text-xs font-bold text-zinc-950 shadow-[4px_4px_0px_#09090b] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#09090b] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
  Ship Today &rarr;
</button>`,
      },
      {
        label: 'Secondary',
        html: `<button type="button" class="rounded-lg border-2 border-zinc-950 bg-white px-4 py-2 text-xs font-bold text-zinc-950 shadow-[4px_4px_0px_#09090b] transition hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none dark:border-zinc-100 dark:shadow-[4px_4px_0px_#f4f4f5]">
  Inspect Kit
</button>`,
      },
      {
        label: 'Ghost',
        html: `<button type="button" class="rounded-lg border-2 border-transparent px-4 py-2 text-xs font-bold text-zinc-900 underline decoration-2 underline-offset-4 transition hover:border-zinc-950 hover:bg-amber-200 hover:no-underline dark:text-zinc-100 dark:hover:text-zinc-950">
  Skip Step
</button>`,
      },
      {
        label: 'Outline',
        html: `<button type="button" class="rounded-lg border-2 border-zinc-950 bg-transparent px-4 py-2 text-xs font-bold text-zinc-950 shadow-[3px_3px_0px_#f59e0b] transition hover:bg-amber-100 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none dark:border-zinc-100 dark:text-zinc-100 dark:hover:bg-zinc-900">
  Fork Repo
</button>`,
      },
    ],
    html: `<button type="button" class="rounded-lg border-2 border-zinc-950 bg-amber-300 px-4 py-2 text-xs font-bold text-zinc-950 shadow-[4px_4px_0px_#09090b] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#09090b] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
  Ship Today &rarr;
</button>`,
  },
  {
    id: 'btn-tactile-3d-press',
    title: 'Tactile 3D Press Button',
    category: 'Buttons',
    description: 'Physical keycap ledge that sinks smoothly downward when clicked.',
    variants: [
      {
        label: 'Primary',
        html: `<button type="button" class="rounded-xl border border-indigo-700 border-b-4 bg-indigo-500 px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-indigo-400 active:translate-y-0.5 active:border-b-2">
  Confirm Action
</button>`,
      },
      {
        label: 'Secondary',
        html: `<button type="button" class="rounded-xl border border-zinc-300 border-b-4 bg-white px-4 py-2 text-xs font-semibold text-zinc-800 transition-all hover:bg-zinc-50 active:translate-y-0.5 active:border-b-2 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100">
  Save Draft
</button>`,
      },
      {
        label: 'Ghost',
        html: `<button type="button" class="rounded-xl border border-transparent border-b-2 px-4 py-2 text-xs font-semibold text-zinc-600 transition hover:border-zinc-300 hover:bg-zinc-100 active:translate-y-0.5 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-800">
  Reset View
</button>`,
      },
      {
        label: 'Outline',
        html: `<button type="button" class="rounded-xl border-2 border-emerald-600 border-b-4 bg-transparent px-4 py-2 text-xs font-semibold text-emerald-600 transition-all hover:bg-emerald-50 active:translate-y-0.5 active:border-b-2 dark:text-emerald-400 dark:hover:bg-emerald-950/30">
  Verify Token
</button>`,
      },
    ],
    html: `<button type="button" class="rounded-xl border border-indigo-700 border-b-4 bg-indigo-500 px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-indigo-400 active:translate-y-0.5 active:border-b-2">
  Confirm Action
</button>`,
  },
  {
    id: 'btn-magnetic-glow-hover',
    title: 'Magnetic Glow Hover Button',
    category: 'Buttons',
    description: 'Ambient halo glow behind the pill intensifies gently on pointer hover.',
    variants: [
      {
        label: 'Primary',
        html: `<div class="group relative inline-flex">
  <div class="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 opacity-45 blur transition duration-300 group-hover:opacity-90"></div>
  <button type="button" class="relative rounded-xl bg-zinc-950 px-5 py-2 text-xs font-medium text-white transition active:scale-[0.98]">Launch Workspace</button>
</div>`,
      },
      {
        label: 'Secondary',
        html: `<button type="button" class="rounded-xl border border-zinc-200 bg-white px-5 py-2 text-xs font-medium text-zinc-900 shadow-[0_0_20px_rgba(99,102,241,0.18)] transition hover:shadow-[0_0_28px_rgba(99,102,241,0.34)] dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100">
  Open Playground
</button>`,
      },
      {
        label: 'Ghost',
        html: `<button type="button" class="rounded-xl px-4 py-2 text-xs font-medium text-zinc-700 transition hover:bg-indigo-500/10 hover:text-indigo-600 hover:shadow-[0_0_16px_rgba(99,102,241,0.2)] dark:text-zinc-300 dark:hover:text-indigo-300">
  Quick Preview
</button>`,
      },
      {
        label: 'Outline',
        html: `<button type="button" class="rounded-xl border border-cyan-500/60 bg-transparent px-4 py-2 text-xs font-medium text-cyan-600 transition hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.32)] dark:text-cyan-400">
  Connect API
</button>`,
      },
    ],
    html: `<div class="group relative inline-flex">
  <div class="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 opacity-45 blur transition duration-300 group-hover:opacity-90"></div>
  <button type="button" class="relative rounded-xl bg-zinc-950 px-5 py-2 text-xs font-medium text-white transition active:scale-[0.98]">Launch Workspace</button>
</div>`,
  },
  {
    id: 'btn-dual-text-flip',
    title: 'Dual-Text Flip Hover Button',
    category: 'Buttons',
    description: 'Smooth vertical slide-up reveals a secondary action label on hover.',
    variants: [
      {
        label: 'Primary',
        html: `<button type="button" class="group relative inline-flex h-9 items-center overflow-hidden rounded-lg bg-zinc-900 px-4 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">
  <span class="inline-block transition-transform duration-300 group-hover:-translate-y-8">Hover Me</span>
  <span class="absolute inset-x-0 flex translate-y-8 items-center justify-center transition-transform duration-300 group-hover:translate-y-0">Let&apos;s Go &rarr;</span>
</button>`,
      },
      {
        label: 'Secondary',
        html: `<button type="button" class="group relative inline-flex h-9 items-center overflow-hidden rounded-lg border border-zinc-200 bg-zinc-100 px-4 text-xs font-medium text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100">
  <span class="inline-block transition-transform duration-300 group-hover:-translate-y-8">Free Tier</span>
  <span class="absolute inset-x-0 flex translate-y-8 items-center justify-center transition-transform duration-300 group-hover:translate-y-0">$0 / mo</span>
</button>`,
      },
      {
        label: 'Ghost',
        html: `<button type="button" class="group relative inline-flex h-9 items-center overflow-hidden rounded-lg px-4 text-xs font-medium text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800">
  <span class="inline-block transition-transform duration-300 group-hover:-translate-y-8">Details</span>
  <span class="absolute inset-x-0 flex translate-y-8 items-center justify-center transition-transform duration-300 group-hover:translate-y-0">Open &nearr;</span>
</button>`,
      },
      {
        label: 'Outline',
        html: `<button type="button" class="group relative inline-flex h-9 items-center overflow-hidden rounded-lg border border-zinc-300 bg-white px-4 text-xs font-medium text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200">
  <span class="inline-block transition-transform duration-300 group-hover:-translate-y-8">Copy Token</span>
  <span class="absolute inset-x-0 flex translate-y-8 items-center justify-center text-emerald-600 transition-transform duration-300 group-hover:translate-y-0 dark:text-emerald-400">Ready!</span>
</button>`,
      },
    ],
    html: `<button type="button" class="group relative inline-flex h-9 items-center overflow-hidden rounded-lg bg-zinc-900 px-4 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">
  <span class="inline-block transition-transform duration-300 group-hover:-translate-y-8">Hover Me</span>
  <span class="absolute inset-x-0 flex translate-y-8 items-center justify-center transition-transform duration-300 group-hover:translate-y-0">Let&apos;s Go &rarr;</span>
</button>`,
  },
  {
    id: 'btn-loading-spinner-submit',
    title: 'Loading Spinner Submit Button',
    category: 'Buttons',
    description: 'Inline SVG spinner integrated cleanly beside async processing labels.',
    variants: [
      {
        label: 'Primary',
        html: `<button type="button" class="inline-flex h-9 items-center gap-2 rounded-lg bg-zinc-900 px-4 text-xs font-medium text-white opacity-90 dark:bg-zinc-100 dark:text-zinc-900">
  <span class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"></span>
  <span>Publishing...</span>
</button>`,
      },
      {
        label: 'Secondary',
        html: `<button type="button" class="inline-flex h-9 items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-100 px-4 text-xs font-medium text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
  <span class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-indigo-500 border-t-transparent"></span>
  <span>Building Bundle</span>
</button>`,
      },
      {
        label: 'Ghost',
        html: `<button type="button" class="inline-flex h-9 items-center gap-2 rounded-lg px-3 text-xs font-medium text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800">
  <span class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"></span>
  <span>Syncing</span>
</button>`,
      },
      {
        label: 'Outline',
        html: `<button type="button" class="inline-flex h-9 items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 text-xs font-medium text-zinc-800 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200">
  <span class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent"></span>
  <span>Deploying</span>
</button>`,
      },
    ],
    html: `<button type="button" class="inline-flex h-9 items-center gap-2 rounded-lg bg-zinc-900 px-4 text-xs font-medium text-white opacity-90 dark:bg-zinc-100 dark:text-zinc-900">
  <span class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"></span>
  <span>Publishing...</span>
</button>`,
  },
  {
    id: 'btn-glass-pill-notification',
    title: 'Glass Pill Notification Button',
    category: 'Buttons',
    description: 'Frosted pill button featuring a live ping dot and compact unread badge.',
    variants: [
      {
        label: 'Primary',
        html: `<button type="button" class="inline-flex h-9 items-center gap-2 rounded-full border border-zinc-200/80 bg-white/80 px-3.5 text-xs font-medium text-zinc-900 shadow-xs backdrop-blur-md transition hover:bg-white dark:border-zinc-700/80 dark:bg-zinc-900/80 dark:text-zinc-100 dark:hover:bg-zinc-900">
  <span class="relative flex h-2 w-2"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span><span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span></span>
  <span>Updates</span>
  <span class="rounded-full bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-white dark:bg-zinc-100 dark:text-zinc-900">3</span>
</button>`,
      },
      {
        label: 'Secondary',
        html: `<button type="button" class="inline-flex h-9 items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3.5 text-xs font-medium text-indigo-800 backdrop-blur-md transition hover:bg-indigo-100 dark:border-indigo-800/60 dark:bg-indigo-950/60 dark:text-indigo-200">
  <span>Inbox</span>
  <span class="rounded-full bg-indigo-600 px-1.5 py-0.5 font-mono text-[10px] text-white">12</span>
</button>`,
      },
      {
        label: 'Ghost',
        html: `<button type="button" class="inline-flex h-9 items-center gap-2 rounded-full px-3 text-xs font-medium text-zinc-700 transition hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800">
  <span class="h-2 w-2 rounded-full bg-amber-500"></span>
  <span>Alerts (2)</span>
</button>`,
      },
      {
        label: 'Outline',
        html: `<button type="button" class="inline-flex h-9 items-center gap-2 rounded-full border border-zinc-300 bg-transparent px-3.5 text-xs font-medium text-zinc-800 transition hover:border-zinc-500 dark:border-zinc-700 dark:text-zinc-200">
  <span>Release v2.1</span>
  <span class="rounded-full border border-emerald-500/40 px-1.5 py-0.5 font-mono text-[9px] text-emerald-600 dark:text-emerald-400">NEW</span>
</button>`,
      },
    ],
    html: `<button type="button" class="inline-flex h-9 items-center gap-2 rounded-full border border-zinc-200/80 bg-white/80 px-3.5 text-xs font-medium text-zinc-900 shadow-xs backdrop-blur-md transition hover:bg-white dark:border-zinc-700/80 dark:bg-zinc-900/80 dark:text-zinc-100 dark:hover:bg-zinc-900">
  <span class="relative flex h-2 w-2"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span><span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span></span>
  <span>Updates</span>
  <span class="rounded-full bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-white dark:bg-zinc-100 dark:text-zinc-900">3</span>
</button>`,
  },
  {
    id: 'btn-command-shortcut-trigger',
    title: 'Command Shortcut (⌘K) Trigger Button',
    category: 'Buttons',
    description: 'Quick-search button featuring crisp monospace keyboard shortcut keycap.',
    variants: [
      {
        label: 'Primary',
        html: `<button type="button" class="inline-flex h-9 items-center gap-3 rounded-lg border border-zinc-200 bg-white px-3 text-xs text-zinc-600 shadow-xs transition hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600">
  <span>Search anything...</span>
  <kbd class="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">&#8984;K</kbd>
</button>`,
      },
      {
        label: 'Secondary',
        html: `<button type="button" class="inline-flex h-9 items-center gap-3 rounded-lg bg-zinc-900 px-3 text-xs font-medium text-zinc-200 transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900">
  <span>Quick Actions</span>
  <kbd class="rounded bg-white/15 px-1.5 py-0.5 font-mono text-[10px] dark:bg-black/10">Ctrl+K</kbd>
</button>`,
      },
      {
        label: 'Ghost',
        html: `<button type="button" class="inline-flex h-9 items-center gap-2 rounded-lg px-2.5 text-xs font-medium text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100">
  <span>Command Menu</span>
  <kbd class="rounded border border-zinc-200 px-1 font-mono text-[10px] dark:border-zinc-700">/</kbd>
</button>`,
      },
      {
        label: 'Outline',
        html: `<button type="button" class="inline-flex h-9 items-center gap-3 rounded-lg border border-dashed border-zinc-300 bg-transparent px-3 text-xs text-zinc-600 transition hover:border-zinc-500 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-300">
  <span>Jump to File</span>
  <kbd class="rounded border border-zinc-300 px-1.5 py-0.5 font-mono text-[10px] dark:border-zinc-700">&#8984;P</kbd>
</button>`,
      },
    ],
    html: `<button type="button" class="inline-flex h-9 items-center gap-3 rounded-lg border border-zinc-200 bg-white px-3 text-xs text-zinc-600 shadow-xs transition hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-600">
  <span>Search anything...</span>
  <kbd class="rounded border border-zinc-200 bg-zinc-50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">&#8984;K</kbd>
</button>`,
  },
  {
    id: 'btn-icon-reveal-hover',
    title: 'Icon-Reveal Micro-Interaction Button',
    category: 'Buttons',
    description: 'Compact button that smoothly expands width to reveal an inline icon on hover.',
    variants: [
      {
        label: 'Primary',
        html: `<button type="button" class="group inline-flex h-9 items-center rounded-lg bg-zinc-900 px-4 text-xs font-medium text-white transition-all hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900">
  <span>Download</span>
  <span class="max-w-0 overflow-hidden opacity-0 transition-all duration-200 group-hover:ml-2 group-hover:max-w-[20px] group-hover:opacity-100">&darr;</span>
</button>`,
      },
      {
        label: 'Secondary',
        html: `<button type="button" class="group inline-flex h-9 items-center rounded-lg border border-zinc-200 bg-zinc-100 px-4 text-xs font-medium text-zinc-900 transition-all hover:bg-zinc-200 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100">
  <span>Copy Snippet</span>
  <span class="max-w-0 overflow-hidden opacity-0 transition-all duration-200 group-hover:ml-2 group-hover:max-w-[20px] group-hover:opacity-100">&#10003;</span>
</button>`,
      },
      {
        label: 'Ghost',
        html: `<button type="button" class="group inline-flex h-9 items-center rounded-lg px-3 text-xs font-medium text-zinc-700 transition-all hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800">
  <span>Bookmark</span>
  <span class="max-w-0 overflow-hidden text-amber-500 opacity-0 transition-all duration-200 group-hover:ml-1.5 group-hover:max-w-[20px] group-hover:opacity-100">&#9733;</span>
</button>`,
      },
      {
        label: 'Outline',
        html: `<button type="button" class="group inline-flex h-9 items-center rounded-lg border border-zinc-300 bg-white px-4 text-xs font-medium text-zinc-800 transition-all hover:border-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-200">
  <span>Open App</span>
  <span class="max-w-0 overflow-hidden opacity-0 transition-all duration-200 group-hover:ml-2 group-hover:max-w-[20px] group-hover:opacity-100">&nearr;</span>
</button>`,
      },
    ],
    html: `<button type="button" class="group inline-flex h-9 items-center rounded-lg bg-zinc-900 px-4 text-xs font-medium text-white transition-all hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900">
  <span>Download</span>
  <span class="max-w-0 overflow-hidden opacity-0 transition-all duration-200 group-hover:ml-2 group-hover:max-w-[20px] group-hover:opacity-100">&darr;</span>
</button>`,
  },
];

// ============================================================================
// 12 Pure CSS Loaders (Self-Contained Keyframes + Default / Small / With Label)
// ============================================================================
export const PURE_CSS_LOADER_BLOCKS = [
  {
    id: 'loader-rotating-hourglass',
    title: 'Rotating Hourglass',
    category: 'Loaders',
    description: 'Pure CSS stepped rotating hourglass timer with zero SVG overhead.',
    variants: [
      {
        label: 'Default',
        html: `<style>
@keyframes dk-hourglass { 0%, 40% { transform: rotate(0deg); } 50%, 90% { transform: rotate(180deg); } 100% { transform: rotate(360deg); } }
.dk-hourglass-box { width: 28px; height: 28px; border: 2.5px solid #6366f1; border-radius: 6px; position: relative; animation: dk-hourglass 1.8s ease-in-out infinite; }
.dk-hourglass-box::before, .dk-hourglass-box::after { content: ''; position: absolute; left: 4px; right: 4px; height: 8px; background: #6366f1; border-radius: 2px; }
.dk-hourglass-box::before { top: 4px; opacity: 0.35; }
.dk-hourglass-box::after { bottom: 4px; }
</style>
<div class="dk-hourglass-box" role="status" aria-label="Loading"></div>`,
      },
      {
        label: 'Small',
        html: `<style>
@keyframes dk-hourglass-s { 0%, 40% { transform: rotate(0deg); } 50%, 90% { transform: rotate(180deg); } 100% { transform: rotate(360deg); } }
.dk-hourglass-sm { width: 18px; height: 18px; border: 2px solid #6366f1; border-radius: 4px; position: relative; animation: dk-hourglass-s 1.6s ease-in-out infinite; }
.dk-hourglass-sm::after { content: ''; position: absolute; inset: 3px; background: #6366f1; border-radius: 2px; opacity: 0.7; }
</style>
<div class="dk-hourglass-sm" role="status" aria-label="Loading"></div>`,
      },
      {
        label: 'With Label',
        html: `<style>
@keyframes dk-hourglass-l { 0%, 40% { transform: rotate(0deg); } 50%, 90% { transform: rotate(180deg); } 100% { transform: rotate(360deg); } }
.dk-hourglass-lbl { width: 22px; height: 22px; border: 2px solid #6366f1; border-radius: 5px; position: relative; animation: dk-hourglass-l 1.8s ease-in-out infinite; }
.dk-hourglass-lbl::after { content: ''; position: absolute; left: 3px; right: 3px; bottom: 3px; height: 6px; background: #6366f1; border-radius: 1.5px; }
</style>
<div class="inline-flex items-center gap-2.5 text-xs font-medium text-zinc-700 dark:text-zinc-300" role="status">
  <span class="dk-hourglass-lbl"></span>
  <span>Compiling assets...</span>
</div>`,
      },
    ],
    html: `<style>
@keyframes dk-hourglass { 0%, 40% { transform: rotate(0deg); } 50%, 90% { transform: rotate(180deg); } 100% { transform: rotate(360deg); } }
.dk-hourglass-box { width: 28px; height: 28px; border: 2.5px solid #6366f1; border-radius: 6px; position: relative; animation: dk-hourglass 1.8s ease-in-out infinite; }
.dk-hourglass-box::before, .dk-hourglass-box::after { content: ''; position: absolute; left: 4px; right: 4px; height: 8px; background: #6366f1; border-radius: 2px; }
.dk-hourglass-box::before { top: 4px; opacity: 0.35; }
.dk-hourglass-box::after { bottom: 4px; }
</style>
<div class="dk-hourglass-box" role="status" aria-label="Loading"></div>`,
  },
  {
    id: 'loader-tally-wave-bars',
    title: 'Tally Wave Bars',
    category: 'Loaders',
    description: 'Staggered vertical capsule bars surging in a fluid rhythmic wave.',
    variants: [
      {
        label: 'Default',
        html: `<style>
@keyframes dk-tally-wave { 0%, 40%, 100% { transform: scaleY(0.4); opacity: 0.45; } 20% { transform: scaleY(1); opacity: 1; } }
.dk-tally span { display: inline-block; width: 4px; height: 26px; border-radius: 99px; background: #6366f1; animation: dk-tally-wave 1.1s ease-in-out infinite; }
.dk-tally span:nth-child(2) { animation-delay: 0.12s; }
.dk-tally span:nth-child(3) { animation-delay: 0.24s; }
.dk-tally span:nth-child(4) { animation-delay: 0.36s; }
</style>
<div class="dk-tally inline-flex items-center gap-1" role="status" aria-label="Loading">
  <span></span><span></span><span></span><span></span>
</div>`,
      },
      {
        label: 'Small',
        html: `<style>
@keyframes dk-tally-wave-s { 0%, 40%, 100% { transform: scaleY(0.4); opacity: 0.45; } 20% { transform: scaleY(1); opacity: 1; } }
.dk-tally-s span { display: inline-block; width: 3px; height: 16px; border-radius: 99px; background: #6366f1; animation: dk-tally-wave-s 1.1s ease-in-out infinite; }
.dk-tally-s span:nth-child(2) { animation-delay: 0.12s; }
.dk-tally-s span:nth-child(3) { animation-delay: 0.24s; }
</style>
<div class="dk-tally-s inline-flex items-center gap-1" role="status" aria-label="Loading">
  <span></span><span></span><span></span>
</div>`,
      },
      {
        label: 'With Label',
        html: `<style>
@keyframes dk-tally-wave-l { 0%, 40%, 100% { transform: scaleY(0.45); opacity: 0.45; } 20% { transform: scaleY(1); opacity: 1; } }
.dk-tally-l span { display: inline-block; width: 3.5px; height: 18px; border-radius: 99px; background: #6366f1; animation: dk-tally-wave-l 1.1s ease-in-out infinite; }
.dk-tally-l span:nth-child(2) { animation-delay: 0.12s; }
.dk-tally-l span:nth-child(3) { animation-delay: 0.24s; }
.dk-tally-l span:nth-child(4) { animation-delay: 0.36s; }
</style>
<div class="inline-flex items-center gap-2.5 text-xs font-medium text-zinc-700 dark:text-zinc-300" role="status">
  <span class="dk-tally-l inline-flex items-center gap-1"><span></span><span></span><span></span><span></span></span>
  <span>Fetching feeds...</span>
</div>`,
      },
    ],
    html: `<style>
@keyframes dk-tally-wave { 0%, 40%, 100% { transform: scaleY(0.4); opacity: 0.45; } 20% { transform: scaleY(1); opacity: 1; } }
.dk-tally span { display: inline-block; width: 4px; height: 26px; border-radius: 99px; background: #6366f1; animation: dk-tally-wave 1.1s ease-in-out infinite; }
.dk-tally span:nth-child(2) { animation-delay: 0.12s; }
.dk-tally span:nth-child(3) { animation-delay: 0.24s; }
.dk-tally span:nth-child(4) { animation-delay: 0.36s; }
</style>
<div class="dk-tally inline-flex items-center gap-1" role="status" aria-label="Loading">
  <span></span><span></span><span></span><span></span>
</div>`,
  },
  {
    id: 'loader-orbital-planet-ring',
    title: 'Orbital Planet Ring',
    category: 'Loaders',
    description: 'Central core surrounded by an orbiting satellite dot on a crisp hairline ring.',
    variants: [
      {
        label: 'Default',
        html: `<style>
@keyframes dk-orbit-rot { to { transform: rotate(360deg); } }
.dk-orbit { width: 34px; height: 34px; border: 1.5px solid rgba(99,102,241,0.28); border-radius: 999px; position: relative; display: grid; place-items: center; animation: dk-orbit-rot 1.3s linear infinite; }
.dk-orbit-core { width: 10px; height: 10px; border-radius: 999px; background: #6366f1; }
.dk-orbit::after { content: ''; width: 7px; height: 7px; border-radius: 999px; background: #06b6d4; position: absolute; top: -4px; left: 50%; transform: translateX(-50%); }
</style>
<div class="dk-orbit" role="status" aria-label="Loading"><span class="dk-orbit-core"></span></div>`,
      },
      {
        label: 'Small',
        html: `<style>
@keyframes dk-orbit-rot-s { to { transform: rotate(360deg); } }
.dk-orbit-sm { width: 22px; height: 22px; border: 1.5px solid rgba(99,102,241,0.3); border-radius: 999px; position: relative; display: grid; place-items: center; animation: dk-orbit-rot-s 1.2s linear infinite; }
.dk-orbit-sm-core { width: 6px; height: 6px; border-radius: 999px; background: #6366f1; }
.dk-orbit-sm::after { content: ''; width: 5px; height: 5px; border-radius: 999px; background: #06b6d4; position: absolute; top: -3px; left: 50%; transform: translateX(-50%); }
</style>
<div class="dk-orbit-sm" role="status" aria-label="Loading"><span class="dk-orbit-sm-core"></span></div>`,
      },
      {
        label: 'With Label',
        html: `<style>
@keyframes dk-orbit-rot-l { to { transform: rotate(360deg); } }
.dk-orbit-lbl { width: 24px; height: 24px; border: 1.5px solid rgba(99,102,241,0.3); border-radius: 999px; position: relative; display: grid; place-items: center; animation: dk-orbit-rot-l 1.3s linear infinite; }
.dk-orbit-lbl-core { width: 7px; height: 7px; border-radius: 999px; background: #6366f1; }
.dk-orbit-lbl::after { content: ''; width: 5px; height: 5px; border-radius: 999px; background: #06b6d4; position: absolute; top: -3px; left: 50%; transform: translateX(-50%); }
</style>
<div class="inline-flex items-center gap-2.5 text-xs font-medium text-zinc-700 dark:text-zinc-300" role="status">
  <span class="dk-orbit-lbl"><span class="dk-orbit-lbl-core"></span></span>
  <span>Connecting node...</span>
</div>`,
      },
    ],
    html: `<style>
@keyframes dk-orbit-rot { to { transform: rotate(360deg); } }
.dk-orbit { width: 34px; height: 34px; border: 1.5px solid rgba(99,102,241,0.28); border-radius: 999px; position: relative; display: grid; place-items: center; animation: dk-orbit-rot 1.3s linear infinite; }
.dk-orbit-core { width: 10px; height: 10px; border-radius: 999px; background: #6366f1; }
.dk-orbit::after { content: ''; width: 7px; height: 7px; border-radius: 999px; background: #06b6d4; position: absolute; top: -4px; left: 50%; transform: translateX(-50%); }
</style>
<div class="dk-orbit" role="status" aria-label="Loading"><span class="dk-orbit-core"></span></div>`,
  },
  {
    id: 'loader-three-dot-bounce',
    title: 'Three-Dot Bounce',
    category: 'Loaders',
    description: 'Elastic three-dot bounce with smooth sequential timing delay.',
    variants: [
      {
        label: 'Default',
        html: `<style>
@keyframes dk-dot-bounce { 0%, 80%, 100% { transform: translateY(0); opacity: 0.4; } 40% { transform: translateY(-7px); opacity: 1; } }
.dk-bounce span { width: 8px; height: 8px; border-radius: 999px; background: #6366f1; display: inline-block; animation: dk-dot-bounce 1s ease-in-out infinite; }
.dk-bounce span:nth-child(2) { animation-delay: 0.14s; }
.dk-bounce span:nth-child(3) { animation-delay: 0.28s; }
</style>
<div class="dk-bounce inline-flex items-center gap-1.5" role="status" aria-label="Loading">
  <span></span><span></span><span></span>
</div>`,
      },
      {
        label: 'Small',
        html: `<style>
@keyframes dk-dot-bounce-s { 0%, 80%, 100% { transform: translateY(0); opacity: 0.4; } 40% { transform: translateY(-4px); opacity: 1; } }
.dk-bounce-sm span { width: 5px; height: 5px; border-radius: 999px; background: #6366f1; display: inline-block; animation: dk-dot-bounce-s 1s ease-in-out infinite; }
.dk-bounce-sm span:nth-child(2) { animation-delay: 0.14s; }
.dk-bounce-sm span:nth-child(3) { animation-delay: 0.28s; }
</style>
<div class="dk-bounce-sm inline-flex items-center gap-1" role="status" aria-label="Loading">
  <span></span><span></span><span></span>
</div>`,
      },
      {
        label: 'With Label',
        html: `<style>
@keyframes dk-dot-bounce-l { 0%, 80%, 100% { transform: translateY(0); opacity: 0.4; } 40% { transform: translateY(-5px); opacity: 1; } }
.dk-bounce-lbl span { width: 6px; height: 6px; border-radius: 999px; background: #6366f1; display: inline-block; animation: dk-dot-bounce-l 1s ease-in-out infinite; }
.dk-bounce-lbl span:nth-child(2) { animation-delay: 0.14s; }
.dk-bounce-lbl span:nth-child(3) { animation-delay: 0.28s; }
</style>
<div class="inline-flex items-center gap-2.5 text-xs font-medium text-zinc-700 dark:text-zinc-300" role="status">
  <span class="dk-bounce-lbl inline-flex items-center gap-1"><span></span><span></span><span></span></span>
  <span>Generating response...</span>
</div>`,
      },
    ],
    html: `<style>
@keyframes dk-dot-bounce { 0%, 80%, 100% { transform: translateY(0); opacity: 0.4; } 40% { transform: translateY(-7px); opacity: 1; } }
.dk-bounce span { width: 8px; height: 8px; border-radius: 999px; background: #6366f1; display: inline-block; animation: dk-dot-bounce 1s ease-in-out infinite; }
.dk-bounce span:nth-child(2) { animation-delay: 0.14s; }
.dk-bounce span:nth-child(3) { animation-delay: 0.28s; }
</style>
<div class="dk-bounce inline-flex items-center gap-1.5" role="status" aria-label="Loading">
  <span></span><span></span><span></span>
</div>`,
  },
  {
    id: 'loader-dual-ring-spinner',
    title: 'Dual-Ring Spinner',
    category: 'Loaders',
    description: 'Counter-rotating concentric arc rings for crisp technical dashboards.',
    variants: [
      {
        label: 'Default',
        html: `<style>
@keyframes dk-dual-cw { to { transform: rotate(360deg); } }
@keyframes dk-dual-ccw { to { transform: rotate(-360deg); } }
.dk-dual { width: 34px; height: 34px; position: relative; }
.dk-dual::before, .dk-dual::after { content: ''; position: absolute; inset: 0; border-radius: 999px; border: 2.5px solid transparent; }
.dk-dual::before { border-top-color: #6366f1; border-right-color: #6366f1; animation: dk-dual-cw 0.9s linear infinite; }
.dk-dual::after { inset: 6px; border-bottom-color: #10b981; border-left-color: #10b981; animation: dk-dual-ccw 0.7s linear infinite; }
</style>
<div class="dk-dual" role="status" aria-label="Loading"></div>`,
      },
      {
        label: 'Small',
        html: `<style>
@keyframes dk-dual-cw-s { to { transform: rotate(360deg); } }
.dk-dual-sm { width: 20px; height: 20px; border-radius: 999px; border: 2px solid rgba(99,102,241,0.2); border-top-color: #6366f1; animation: dk-dual-cw-s 0.8s linear infinite; }
</style>
<div class="dk-dual-sm" role="status" aria-label="Loading"></div>`,
      },
      {
        label: 'With Label',
        html: `<style>
@keyframes dk-dual-cw-l { to { transform: rotate(360deg); } }
@keyframes dk-dual-ccw-l { to { transform: rotate(-360deg); } }
.dk-dual-lbl { width: 24px; height: 24px; position: relative; }
.dk-dual-lbl::before, .dk-dual-lbl::after { content: ''; position: absolute; inset: 0; border-radius: 999px; border: 2px solid transparent; }
.dk-dual-lbl::before { border-top-color: #6366f1; animation: dk-dual-cw-l 0.9s linear infinite; }
.dk-dual-lbl::after { inset: 5px; border-bottom-color: #10b981; animation: dk-dual-ccw-l 0.7s linear infinite; }
</style>
<div class="inline-flex items-center gap-2.5 text-xs font-medium text-zinc-700 dark:text-zinc-300" role="status">
  <span class="dk-dual-lbl"></span>
  <span>Verifying session...</span>
</div>`,
      },
    ],
    html: `<style>
@keyframes dk-dual-cw { to { transform: rotate(360deg); } }
@keyframes dk-dual-ccw { to { transform: rotate(-360deg); } }
.dk-dual { width: 34px; height: 34px; position: relative; }
.dk-dual::before, .dk-dual::after { content: ''; position: absolute; inset: 0; border-radius: 999px; border: 2.5px solid transparent; }
.dk-dual::before { border-top-color: #6366f1; border-right-color: #6366f1; animation: dk-dual-cw 0.9s linear infinite; }
.dk-dual::after { inset: 6px; border-bottom-color: #10b981; border-left-color: #10b981; animation: dk-dual-ccw 0.7s linear infinite; }
</style>
<div class="dk-dual" role="status" aria-label="Loading"></div>`,
  },
  {
    id: 'loader-pulse-ripple-target',
    title: 'Pulse Ripple Target',
    category: 'Loaders',
    description: 'Expanding sonar wave rings radiating outward from a soft beacon.',
    variants: [
      {
        label: 'Default',
        html: `<style>
@keyframes dk-ripple-ring { 0% { transform: scale(0.35); opacity: 0.9; } 100% { transform: scale(1.25); opacity: 0; } }
.dk-ripple { width: 36px; height: 36px; position: relative; display: grid; place-items: center; }
.dk-ripple::before, .dk-ripple::after { content: ''; position: absolute; inset: 0; border-radius: 999px; border: 2px solid #10b981; animation: dk-ripple-ring 1.6s cubic-bezier(0, 0.2, 0.8, 1) infinite; }
.dk-ripple::after { animation-delay: 0.8s; }
.dk-ripple-dot { width: 8px; height: 8px; border-radius: 999px; background: #10b981; }
</style>
<div class="dk-ripple" role="status" aria-label="Loading"><span class="dk-ripple-dot"></span></div>`,
      },
      {
        label: 'Small',
        html: `<style>
@keyframes dk-ripple-ring-s { 0% { transform: scale(0.4); opacity: 0.9; } 100% { transform: scale(1.3); opacity: 0; } }
.dk-ripple-sm { width: 20px; height: 20px; position: relative; display: grid; place-items: center; }
.dk-ripple-sm::before { content: ''; position: absolute; inset: 0; border-radius: 999px; border: 2px solid #10b981; animation: dk-ripple-ring-s 1.4s ease-out infinite; }
.dk-ripple-sm-dot { width: 6px; height: 6px; border-radius: 999px; background: #10b981; }
</style>
<div class="dk-ripple-sm" role="status" aria-label="Loading"><span class="dk-ripple-sm-dot"></span></div>`,
      },
      {
        label: 'With Label',
        html: `<style>
@keyframes dk-ripple-ring-l { 0% { transform: scale(0.4); opacity: 0.9; } 100% { transform: scale(1.25); opacity: 0; } }
.dk-ripple-lbl { width: 22px; height: 22px; position: relative; display: grid; place-items: center; }
.dk-ripple-lbl::before { content: ''; position: absolute; inset: 0; border-radius: 999px; border: 2px solid #10b981; animation: dk-ripple-ring-l 1.5s ease-out infinite; }
.dk-ripple-lbl-dot { width: 6px; height: 6px; border-radius: 999px; background: #10b981; }
</style>
<div class="inline-flex items-center gap-2 text-xs font-medium text-zinc-700 dark:text-zinc-300" role="status">
  <span class="dk-ripple-lbl"><span class="dk-ripple-lbl-dot"></span></span>
  <span>Listening for events</span>
</div>`,
      },
    ],
    html: `<style>
@keyframes dk-ripple-ring { 0% { transform: scale(0.35); opacity: 0.9; } 100% { transform: scale(1.25); opacity: 0; } }
.dk-ripple { width: 36px; height: 36px; position: relative; display: grid; place-items: center; }
.dk-ripple::before, .dk-ripple::after { content: ''; position: absolute; inset: 0; border-radius: 999px; border: 2px solid #10b981; animation: dk-ripple-ring 1.6s cubic-bezier(0, 0.2, 0.8, 1) infinite; }
.dk-ripple::after { animation-delay: 0.8s; }
.dk-ripple-dot { width: 8px; height: 8px; border-radius: 999px; background: #10b981; }
</style>
<div class="dk-ripple" role="status" aria-label="Loading"><span class="dk-ripple-dot"></span></div>`,
  },
  {
    id: 'loader-neon-progress-bar',
    title: 'Neon Progress Bar',
    category: 'Loaders',
    description: 'Indeterminate linear progress bar gliding seamlessly across a slim track.',
    variants: [
      {
        label: 'Default',
        html: `<style>
@keyframes dk-neon-slide { 0% { transform: translateX(-100%); } 100% { transform: translateX(260%); } }
.dk-neon-track { width: 180px; height: 5px; border-radius: 999px; overflow: hidden; background: rgba(99,102,241,0.16); }
.dk-neon-fill { width: 42%; height: 100%; border-radius: 999px; background: linear-gradient(90deg, #6366f1, #06b6d4); animation: dk-neon-slide 1.3s ease-in-out infinite; }
</style>
<div class="dk-neon-track" role="status" aria-label="Loading"><div class="dk-neon-fill"></div></div>`,
      },
      {
        label: 'Small',
        html: `<style>
@keyframes dk-neon-slide-s { 0% { transform: translateX(-100%); } 100% { transform: translateX(260%); } }
.dk-neon-track-sm { width: 110px; height: 3px; border-radius: 999px; overflow: hidden; background: rgba(99,102,241,0.18); }
.dk-neon-fill-sm { width: 45%; height: 100%; border-radius: 999px; background: #6366f1; animation: dk-neon-slide-s 1.2s ease-in-out infinite; }
</style>
<div class="dk-neon-track-sm" role="status" aria-label="Loading"><div class="dk-neon-fill-sm"></div></div>`,
      },
      {
        label: 'With Label',
        html: `<style>
@keyframes dk-neon-slide-l { 0% { transform: translateX(-100%); } 100% { transform: translateX(260%); } }
.dk-neon-track-lbl { width: 180px; height: 4px; border-radius: 999px; overflow: hidden; background: rgba(99,102,241,0.18); }
.dk-neon-fill-lbl { width: 42%; height: 100%; border-radius: 999px; background: linear-gradient(90deg, #6366f1, #06b6d4); animation: dk-neon-slide-l 1.3s ease-in-out infinite; }
</style>
<div class="flex flex-col items-center gap-2" role="status">
  <span class="text-[11px] font-medium text-zinc-600 dark:text-zinc-300">Uploading bundle...</span>
  <div class="dk-neon-track-lbl"><div class="dk-neon-fill-lbl"></div></div>
</div>`,
      },
    ],
    html: `<style>
@keyframes dk-neon-slide { 0% { transform: translateX(-100%); } 100% { transform: translateX(260%); } }
.dk-neon-track { width: 180px; height: 5px; border-radius: 999px; overflow: hidden; background: rgba(99,102,241,0.16); }
.dk-neon-fill { width: 42%; height: 100%; border-radius: 999px; background: linear-gradient(90deg, #6366f1, #06b6d4); animation: dk-neon-slide 1.3s ease-in-out infinite; }
</style>
<div class="dk-neon-track" role="status" aria-label="Loading"><div class="dk-neon-fill"></div></div>`,
  },
  {
    id: 'loader-morphing-square-circle',
    title: 'Morphing Square-Circle',
    category: 'Loaders',
    description: 'Smoothly rotating geometric shape morphing between rounded square and circle.',
    variants: [
      {
        label: 'Default',
        html: `<style>
@keyframes dk-morph-geo { 0%, 100% { border-radius: 6px; transform: rotate(0deg) scale(1); } 50% { border-radius: 999px; transform: rotate(180deg) scale(0.84); } }
.dk-morph { width: 26px; height: 26px; background: linear-gradient(135deg, #6366f1, #8b5cf6); animation: dk-morph-geo 1.5s ease-in-out infinite; }
</style>
<div class="dk-morph" role="status" aria-label="Loading"></div>`,
      },
      {
        label: 'Small',
        html: `<style>
@keyframes dk-morph-geo-s { 0%, 100% { border-radius: 4px; transform: rotate(0deg); } 50% { border-radius: 999px; transform: rotate(180deg); } }
.dk-morph-sm { width: 16px; height: 16px; background: #6366f1; animation: dk-morph-geo-s 1.4s ease-in-out infinite; }
</style>
<div class="dk-morph-sm" role="status" aria-label="Loading"></div>`,
      },
      {
        label: 'With Label',
        html: `<style>
@keyframes dk-morph-geo-l { 0%, 100% { border-radius: 5px; transform: rotate(0deg) scale(1); } 50% { border-radius: 999px; transform: rotate(180deg) scale(0.85); } }
.dk-morph-lbl { width: 18px; height: 18px; background: linear-gradient(135deg, #6366f1, #8b5cf6); animation: dk-morph-geo-l 1.5s ease-in-out infinite; }
</style>
<div class="inline-flex items-center gap-2.5 text-xs font-medium text-zinc-700 dark:text-zinc-300" role="status">
  <span class="dk-morph-lbl"></span>
  <span>Transforming layout...</span>
</div>`,
      },
    ],
    html: `<style>
@keyframes dk-morph-geo { 0%, 100% { border-radius: 6px; transform: rotate(0deg) scale(1); } 50% { border-radius: 999px; transform: rotate(180deg) scale(0.84); } }
.dk-morph { width: 26px; height: 26px; background: linear-gradient(135deg, #6366f1, #8b5cf6); animation: dk-morph-geo 1.5s ease-in-out infinite; }
</style>
<div class="dk-morph" role="status" aria-label="Loading"></div>`,
  },
  {
    id: 'loader-audio-equalizer-bars',
    title: 'Audio Equalizer Bars',
    category: 'Loaders',
    description: 'Bottom-anchored equalizer bars suited for voice, audio, or AI waveform UI.',
    variants: [
      {
        label: 'Default',
        html: `<style>
@keyframes dk-eq-bar { 0%, 100% { height: 7px; } 50% { height: 26px; } }
.dk-eq { height: 28px; display: inline-flex; align-items: flex-end; gap: 4px; }
.dk-eq span { width: 4px; border-radius: 3px; background: #10b981; animation: dk-eq-bar 0.9s ease-in-out infinite; }
.dk-eq span:nth-child(2) { animation-delay: 0.2s; }
.dk-eq span:nth-child(3) { animation-delay: 0.4s; }
.dk-eq span:nth-child(4) { animation-delay: 0.15s; }
</style>
<div class="dk-eq" role="status" aria-label="Active"><span ></span><span></span><span></span><span></span></div>`,
      },
      {
        label: 'Small',
        html: `<style>
@keyframes dk-eq-bar-s { 0%, 100% { height: 4px; } 50% { height: 15px; } }
.dk-eq-sm { height: 16px; display: inline-flex; align-items: flex-end; gap: 2.5px; }
.dk-eq-sm span { width: 2.5px; border-radius: 2px; background: #10b981; animation: dk-eq-bar-s 0.85s ease-in-out infinite; }
.dk-eq-sm span:nth-child(2) { animation-delay: 0.2s; }
.dk-eq-sm span:nth-child(3) { animation-delay: 0.4s; }
</style>
<div class="dk-eq-sm" role="status" aria-label="Active"><span></span><span></span><span></span></div>`,
      },
      {
        label: 'With Label',
        html: `<style>
@keyframes dk-eq-bar-l { 0%, 100% { height: 5px; } 50% { height: 18px; } }
.dk-eq-lbl { height: 18px; display: inline-flex; align-items: flex-end; gap: 3px; }
.dk-eq-lbl span { width: 3px; border-radius: 2px; background: #10b981; animation: dk-eq-bar-l 0.9s ease-in-out infinite; }
.dk-eq-lbl span:nth-child(2) { animation-delay: 0.2s; }
.dk-eq-lbl span:nth-child(3) { animation-delay: 0.4s; }
</style>
<div class="inline-flex items-center gap-2.5 text-xs font-medium text-zinc-700 dark:text-zinc-300" role="status">
  <span class="dk-eq-lbl"><span></span><span></span><span></span></span>
  <span>Streaming audio...</span>
</div>`,
      },
    ],
    html: `<style>
@keyframes dk-eq-bar { 0%, 100% { height: 7px; } 50% { height: 26px; } }
.dk-eq { height: 28px; display: inline-flex; align-items: flex-end; gap: 4px; }
.dk-eq span { width: 4px; border-radius: 3px; background: #10b981; animation: dk-eq-bar 0.9s ease-in-out infinite; }
.dk-eq span:nth-child(2) { animation-delay: 0.2s; }
.dk-eq span:nth-child(3) { animation-delay: 0.4s; }
.dk-eq span:nth-child(4) { animation-delay: 0.15s; }
</style>
<div class="dk-eq" role="status" aria-label="Active"><span></span><span></span><span></span><span></span></div>`,
  },
  {
    id: 'loader-typing-indicator-dots',
    title: 'Typing Indicator Dots',
    category: 'Loaders',
    description: 'Chat-bubble typing indicator with gentle opacity & scale cadence.',
    variants: [
      {
        label: 'Default',
        html: `<style>
@keyframes dk-typing-pulse { 0%, 60%, 100% { opacity: 0.3; transform: scale(0.85); } 30% { opacity: 1; transform: scale(1.1); } }
.dk-typing-dots span { width: 6px; height: 6px; border-radius: 999px; background: currentColor; animation: dk-typing-pulse 1.2s ease-in-out infinite; }
.dk-typing-dots span:nth-child(2) { animation-delay: 0.2s; }
.dk-typing-dots span:nth-child(3) { animation-delay: 0.4s; }
</style>
<div class="dk-typing-dots inline-flex items-center gap-1.5 rounded-2xl border border-zinc-200 bg-white px-3.5 py-2.5 text-zinc-600 shadow-xs dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300" role="status" aria-label="Typing">
  <span></span><span></span><span></span>
</div>`,
      },
      {
        label: 'Small',
        html: `<style>
@keyframes dk-typing-pulse-s { 0%, 60%, 100% { opacity: 0.3; transform: scale(0.85); } 30% { opacity: 1; transform: scale(1.1); } }
.dk-typing-dots-sm span { width: 4px; height: 4px; border-radius: 999px; background: currentColor; animation: dk-typing-pulse-s 1.2s ease-in-out infinite; }
.dk-typing-dots-sm span:nth-child(2) { animation-delay: 0.2s; }
.dk-typing-dots-sm span:nth-child(3) { animation-delay: 0.4s; }
</style>
<div class="dk-typing-dots-sm inline-flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-2.5 py-1.5 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300" role="status" aria-label="Typing">
  <span></span><span></span><span></span>
</div>`,
      },
      {
        label: 'With Label',
        html: `<style>
@keyframes dk-typing-pulse-l { 0%, 60%, 100% { opacity: 0.3; transform: scale(0.85); } 30% { opacity: 1; transform: scale(1.1); } }
.dk-typing-dots-lbl span { width: 5px; height: 5px; border-radius: 999px; background: currentColor; animation: dk-typing-pulse-l 1.2s ease-in-out infinite; }
.dk-typing-dots-lbl span:nth-child(2) { animation-delay: 0.2s; }
.dk-typing-dots-lbl span:nth-child(3) { animation-delay: 0.4s; }
</style>
<div class="inline-flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-3.5 py-2 text-[11px] font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300" role="status">
  <span>Assistant is typing</span>
  <span class="dk-typing-dots-lbl inline-flex items-center gap-1"><span></span><span></span><span></span></span>
</div>`,
      },
    ],
    html: `<style>
@keyframes dk-typing-pulse { 0%, 60%, 100% { opacity: 0.3; transform: scale(0.85); } 30% { opacity: 1; transform: scale(1.1); } }
.dk-typing-dots span { width: 6px; height: 6px; border-radius: 999px; background: currentColor; animation: dk-typing-pulse 1.2s ease-in-out infinite; }
.dk-typing-dots span:nth-child(2) { animation-delay: 0.2s; }
.dk-typing-dots span:nth-child(3) { animation-delay: 0.4s; }
</style>
<div class="dk-typing-dots inline-flex items-center gap-1.5 rounded-2xl border border-zinc-200 bg-white px-3.5 py-2.5 text-zinc-600 shadow-xs dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300" role="status" aria-label="Typing">
  <span></span><span></span><span></span>
</div>`,
  },
  {
    id: 'loader-shimmer-skeleton-card',
    title: 'Shimmer Skeleton Card',
    category: 'Loaders',
    description: 'Smooth gradient sweep skeleton card placeholder for async feeds.',
    variants: [
      {
        label: 'Default',
        html: `<style>
@keyframes dk-skel-sweep { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
.dk-skel-bar { background: linear-gradient(90deg, rgba(161,161,170,0.16) 25%, rgba(161,161,170,0.34) 50%, rgba(161,161,170,0.16) 75%); background-size: 200% 100%; animation: dk-skel-sweep 1.6s linear infinite; }
</style>
<div class="w-56 rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-950" role="status" aria-label="Loading card">
  <div class="flex items-center gap-2.5">
    <div class="dk-skel-bar h-8 w-8 shrink-0 rounded-full"></div>
    <div class="flex-1 space-y-1.5">
      <div class="dk-skel-bar h-2.5 w-3/4 rounded"></div>
      <div class="dk-skel-bar h-2 w-1/2 rounded"></div>
    </div>
  </div>
  <div class="dk-skel-bar mt-3 h-2 w-full rounded"></div>
  <div class="dk-skel-bar mt-1.5 h-2 w-5/6 rounded"></div>
</div>`,
      },
      {
        label: 'Small',
        html: `<style>
@keyframes dk-skel-sweep-s { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
.dk-skel-bar-s { background: linear-gradient(90deg, rgba(161,161,170,0.16) 25%, rgba(161,161,170,0.34) 50%, rgba(161,161,170,0.16) 75%); background-size: 200% 100%; animation: dk-skel-sweep-s 1.6s linear infinite; }
</style>
<div class="w-40 space-y-1.5" role="status" aria-label="Loading">
  <div class="dk-skel-bar-s h-2.5 w-full rounded"></div>
  <div class="dk-skel-bar-s h-2.5 w-2/3 rounded"></div>
</div>`,
      },
      {
        label: 'With Label',
        html: `<style>
@keyframes dk-skel-sweep-l { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
.dk-skel-bar-l { background: linear-gradient(90deg, rgba(161,161,170,0.16) 25%, rgba(161,161,170,0.34) 50%, rgba(161,161,170,0.16) 75%); background-size: 200% 100%; animation: dk-skel-sweep-l 1.6s linear infinite; }
</style>
<div class="w-56 space-y-2 rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-950" role="status">
  <div class="text-[10px] font-medium text-zinc-400">Loading profile...</div>
  <div class="dk-skel-bar-l h-2.5 w-4/5 rounded"></div>
  <div class="dk-skel-bar-l h-2 w-3/5 rounded"></div>
</div>`,
      },
    ],
    html: `<style>
@keyframes dk-skel-sweep { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
.dk-skel-bar { background: linear-gradient(90deg, rgba(161,161,170,0.16) 25%, rgba(161,161,170,0.34) 50%, rgba(161,161,170,0.16) 75%); background-size: 200% 100%; animation: dk-skel-sweep 1.6s linear infinite; }
</style>
<div class="w-56 rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-950" role="status" aria-label="Loading card">
  <div class="flex items-center gap-2.5">
    <div class="dk-skel-bar h-8 w-8 shrink-0 rounded-full"></div>
    <div class="flex-1 space-y-1.5">
      <div class="dk-skel-bar h-2.5 w-3/4 rounded"></div>
      <div class="dk-skel-bar h-2 w-1/2 rounded"></div>
    </div>
  </div>
  <div class="dk-skel-bar mt-3 h-2 w-full rounded"></div>
  <div class="dk-skel-bar mt-1.5 h-2 w-5/6 rounded"></div>
</div>`,
  },
  {
    id: 'loader-segmented-radar-sweep',
    title: 'Segmented Radar Sweep',
    category: 'Loaders',
    description: 'Conic-gradient radar scanner inside a precision crosshair dial.',
    variants: [
      {
        label: 'Default',
        html: `<style>
@keyframes dk-radar-spin { to { transform: rotate(360deg); } }
.dk-radar { width: 38px; height: 38px; border-radius: 999px; border: 1.5px solid rgba(16,185,129,0.45); position: relative; overflow: hidden; background: rgba(16,185,129,0.06); }
.dk-radar::before { content: ''; position: absolute; inset: 0; border-radius: 999px; background: conic-gradient(from 0deg, rgba(16,185,129,0.65) 0deg, rgba(16,185,129,0) 110deg); animation: dk-radar-spin 1.4s linear infinite; }
.dk-radar::after { content: ''; position: absolute; inset: 10px; border-radius: 999px; border: 1px dashed rgba(16,185,129,0.35); }
</style>
<div class="dk-radar" role="status" aria-label="Scanning"></div>`,
      },
      {
        label: 'Small',
        html: `<style>
@keyframes dk-radar-spin-s { to { transform: rotate(360deg); } }
.dk-radar-sm { width: 22px; height: 22px; border-radius: 999px; border: 1.5px solid rgba(16,185,129,0.45); position: relative; overflow: hidden; }
.dk-radar-sm::before { content: ''; position: absolute; inset: 0; border-radius: 999px; background: conic-gradient(from 0deg, rgba(16,185,129,0.7) 0deg, transparent 115deg); animation: dk-radar-spin-s 1.2s linear infinite; }
</style>
<div class="dk-radar-sm" role="status" aria-label="Scanning"></div>`,
      },
      {
        label: 'With Label',
        html: `<style>
@keyframes dk-radar-spin-l { to { transform: rotate(360deg); } }
.dk-radar-lbl { width: 24px; height: 24px; border-radius: 999px; border: 1.5px solid rgba(16,185,129,0.45); position: relative; overflow: hidden; }
.dk-radar-lbl::before { content: ''; position: absolute; inset: 0; border-radius: 999px; background: conic-gradient(from 0deg, rgba(16,185,129,0.7) 0deg, transparent 120deg); animation: dk-radar-spin-l 1.4s linear infinite; }
</style>
<div class="inline-flex items-center gap-2.5 text-xs font-medium text-zinc-700 dark:text-zinc-300" role="status">
  <span class="dk-radar-lbl"></span>
  <span>Scanning network...</span>
</div>`,
      },
    ],
    html: `<style>
@keyframes dk-radar-spin { to { transform: rotate(360deg); } }
.dk-radar { width: 38px; height: 38px; border-radius: 999px; border: 1.5px solid rgba(16,185,129,0.45); position: relative; overflow: hidden; background: rgba(16,185,129,0.06); }
.dk-radar::before { content: ''; position: absolute; inset: 0; border-radius: 999px; background: conic-gradient(from 0deg, rgba(16,185,129,0.65) 0deg, rgba(16,185,129,0) 110deg); animation: dk-radar-spin 1.4s linear infinite; }
.dk-radar::after { content: ''; position: absolute; inset: 10px; border-radius: 999px; border: 1px dashed rgba(16,185,129,0.35); }
</style>
<div class="dk-radar" role="status" aria-label="Scanning"></div>`,
  },
];

