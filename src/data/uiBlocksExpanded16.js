// ============================================================================
// UI Blocks Expansion (16 High-Demand Components) — DeveloprKit
// Categories: Cards (5), Navbars (3), AI Chats (3), Sign-in (3), Testimonials (2)
// Each block provides 2 distinct variants so the live variant switcher works
// on every card. Imported & merged inside src/data/uiBlocks.js.
// ============================================================================

export const HIGH_DEMAND_UI_BLOCKS = [
  // --------------------------------------------------------------------------
  // CARDS (5 Blocks)
  // --------------------------------------------------------------------------
  {
    id: 'card-minimal-ecommerce-product',
    title: 'Minimal E-commerce Product Card',
    category: 'Cards',
    description: 'Clean product showcase with visual frame, star rating, price, and add-to-bag button.',
    variants: [
      {
        label: 'Default',
        html: `<div class="mx-auto w-full max-w-xs overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
  <div class="relative flex h-36 items-center justify-center bg-zinc-100 dark:bg-zinc-900">
    <span class="rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">Studio Edition</span>
    <span class="absolute right-2.5 top-2.5 rounded-md bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold text-amber-600 shadow-xs dark:bg-zinc-950/90 dark:text-amber-400">&#9733; 4.9</span>
  </div>
  <div class="p-4">
    <div class="flex items-start justify-between gap-2">
      <div>
        <h4 class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Mechanical Keycap Set</h4>
        <p class="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">PBT dye-sub monochrome</p>
      </div>
      <span class="font-mono text-xs font-bold text-zinc-900 dark:text-zinc-100">$69</span>
    </div>
    <button type="button" class="mt-3.5 h-8 w-full rounded-lg bg-zinc-900 text-xs font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200">
      Add to Bag
    </button>
  </div>
</div>`,
      },
      {
        label: 'Minimal',
        html: `<div class="mx-auto flex w-full max-w-sm items-center gap-3.5 rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
  <div class="flex h-16 w-16 shrink-0 items-center justify-center rounded-lg bg-zinc-100 font-mono text-[10px] text-zinc-500 dark:bg-zinc-900 dark:text-zinc-400">IMG</div>
  <div class="min-w-0 flex-1">
    <div class="flex items-center justify-between gap-2">
      <h4 class="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">Minimal Desk Mat</h4>
      <span class="font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">$34</span>
    </div>
    <div class="mt-1 flex items-center justify-between">
      <span class="text-[10px] text-amber-500">&#9733; 4.8 (120)</span>
      <button type="button" class="rounded-md border border-zinc-200 px-2.5 py-1 text-[11px] font-medium text-zinc-800 transition hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800">+ Add</button>
    </div>
  </div>
</div>`,
      },
    ],
    html: `<div class="mx-auto w-full max-w-xs overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
  <div class="relative flex h-36 items-center justify-center bg-zinc-100 dark:bg-zinc-900">
    <span class="rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">Studio Edition</span>
    <span class="absolute right-2.5 top-2.5 rounded-md bg-white/90 px-1.5 py-0.5 text-[10px] font-semibold text-amber-600 shadow-xs dark:bg-zinc-950/90 dark:text-amber-400">&#9733; 4.9</span>
  </div>
  <div class="p-4">
    <div class="flex items-start justify-between gap-2">
      <div>
        <h4 class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Mechanical Keycap Set</h4>
        <p class="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">PBT dye-sub monochrome</p>
      </div>
      <span class="font-mono text-xs font-bold text-zinc-900 dark:text-zinc-100">$69</span>
    </div>
    <button type="button" class="mt-3.5 h-8 w-full rounded-lg bg-zinc-900 text-xs font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200">
      Add to Bag
    </button>
  </div>
</div>`,
  },
  {
    id: 'card-kpi-metric-bento',
    title: 'KPI Metric Bento Card',
    category: 'Cards',
    description: 'Dashboard metric tile with large tabular figure, positive delta pill, and sparkline bars.',
    variants: [
      {
        label: 'Default',
        html: `<div class="mx-auto w-full max-w-xs rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
  <div class="flex items-center justify-between gap-2">
    <span class="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">Monthly Revenue</span>
    <span class="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">+14.2%</span>
  </div>
  <div class="mt-2 font-mono text-2xl font-bold tracking-tight tabular-nums text-zinc-900 dark:text-zinc-100">$48,920</div>
  <div class="mt-4 flex h-10 items-end gap-1.5">
    <span class="h-4 flex-1 rounded-sm bg-indigo-500/25"></span>
    <span class="h-6 flex-1 rounded-sm bg-indigo-500/35"></span>
    <span class="h-5 flex-1 rounded-sm bg-indigo-500/45"></span>
    <span class="h-8 flex-1 rounded-sm bg-indigo-500/65"></span>
    <span class="h-7 flex-1 rounded-sm bg-indigo-500/80"></span>
    <span class="h-10 flex-1 rounded-sm bg-indigo-600 dark:bg-indigo-500"></span>
  </div>
</div>`,
      },
      {
        label: 'With Goal',
        html: `<div class="mx-auto w-full max-w-xs rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
  <div class="flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
    <span>Active Subscribers</span>
    <span class="font-mono text-emerald-600 dark:text-emerald-400">+312 this wk</span>
  </div>
  <div class="mt-1.5 font-mono text-2xl font-bold tabular-nums text-zinc-900 dark:text-zinc-100">3,480</div>
  <div class="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
    <div class="h-full w-3/4 rounded-full bg-emerald-500"></div>
  </div>
  <div class="mt-1.5 text-[10px] text-zinc-400">75% of Q4 target reached</div>
</div>`,
      },
    ],
    html: `<div class="mx-auto w-full max-w-xs rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
  <div class="flex items-center justify-between gap-2">
    <span class="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">Monthly Revenue</span>
    <span class="rounded-full bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">+14.2%</span>
  </div>
  <div class="mt-2 font-mono text-2xl font-bold tracking-tight tabular-nums text-zinc-900 dark:text-zinc-100">$48,920</div>
  <div class="mt-4 flex h-10 items-end gap-1.5">
    <span class="h-4 flex-1 rounded-sm bg-indigo-500/25"></span>
    <span class="h-6 flex-1 rounded-sm bg-indigo-500/35"></span>
    <span class="h-5 flex-1 rounded-sm bg-indigo-500/45"></span>
    <span class="h-8 flex-1 rounded-sm bg-indigo-500/65"></span>
    <span class="h-7 flex-1 rounded-sm bg-indigo-500/80"></span>
    <span class="h-10 flex-1 rounded-sm bg-indigo-600 dark:bg-indigo-500"></span>
  </div>
</div>`,
  },
  {
    id: 'card-hover-border-feature',
    title: 'Hover-Border Feature Card',
    category: 'Cards',
    description: 'Minimal icon badge, concise 2-line pitch, and sliding link on hover.',
    variants: [
      {
        label: 'Default',
        html: `<a href="#" class="group mx-auto block w-full max-w-xs rounded-xl border border-zinc-200 bg-white p-4 transition hover:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-indigo-400">
  <span class="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-200 bg-indigo-50 text-xs font-bold text-indigo-600 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-400">&#9889;</span>
  <h4 class="mt-3 text-xs font-semibold text-zinc-900 dark:text-zinc-100">Edge-Ready Tokens</h4>
  <p class="mt-1 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">Ship zero-runtime CSS custom properties synced cleanly across every route.</p>
  <span class="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
    <span>Explore</span>
    <span class="transition-transform group-hover:translate-x-1">&rarr;</span>
  </span>
</a>`,
      },
      {
        label: 'Compact',
        html: `<a href="#" class="group mx-auto flex w-full max-w-sm items-center gap-3 rounded-xl border border-zinc-200 bg-white p-3.5 transition hover:border-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-400">
  <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-900 text-xs font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">UI</span>
  <div class="min-w-0 flex-1">
    <h4 class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Composable Primitives</h4>
    <p class="truncate text-[11px] text-zinc-500 dark:text-zinc-400">Accessible keyboard &amp; screen-reader patterns out of the box.</p>
  </div>
  <span class="text-xs text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-zinc-900 dark:group-hover:text-zinc-100">&rarr;</span>
</a>`,
      },
    ],
    html: `<a href="#" class="group mx-auto block w-full max-w-xs rounded-xl border border-zinc-200 bg-white p-4 transition hover:border-indigo-500 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-indigo-400">
  <span class="flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-200 bg-indigo-50 text-xs font-bold text-indigo-600 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-400">&#9889;</span>
  <h4 class="mt-3 text-xs font-semibold text-zinc-900 dark:text-zinc-100">Edge-Ready Tokens</h4>
  <p class="mt-1 text-[11px] leading-relaxed text-zinc-500 dark:text-zinc-400">Ship zero-runtime CSS custom properties synced cleanly across every route.</p>
  <span class="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
    <span>Explore</span>
    <span class="transition-transform group-hover:translate-x-1">&rarr;</span>
  </span>
</a>`,
  },
  {
    id: 'card-indie-maker-profile',
    title: 'Creator / Indie Maker Profile Card',
    category: 'Cards',
    description: 'Compact builder bio card with monogram avatar, handle, and Follow + Support CTAs.',
    variants: [
      {
        label: 'Default',
        html: `<div class="mx-auto w-full max-w-xs rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
  <div class="flex items-center gap-3">
    <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">KV</div>
    <div class="min-w-0">
      <h4 class="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">Keval Shingala</h4>
      <p class="truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400">@frenzyfox13</p>
    </div>
  </div>
  <p class="mt-3 text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400">Building free browser-only UI kits &amp; fast open-source developer tools.</p>
  <div class="mt-3.5 grid grid-cols-2 gap-2">
    <button type="button" class="h-8 rounded-lg bg-zinc-900 text-[11px] font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900">Follow</button>
    <button type="button" class="h-8 rounded-lg border border-zinc-200 bg-white text-[11px] font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">Support</button>
  </div>
</div>`,
      },
      {
        label: 'Compact',
        html: `<div class="mx-auto flex w-full max-w-sm items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white p-3 dark:border-zinc-800 dark:bg-zinc-950">
  <div class="flex min-w-0 items-center gap-2.5">
    <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-xs font-bold text-white">DK</div>
    <div class="min-w-0">
      <div class="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">DeveloprKit</div>
      <div class="truncate text-[10px] text-zinc-500 dark:text-zinc-400">MIT Open Source</div>
    </div>
  </div>
  <button type="button" class="h-7 shrink-0 rounded-md bg-zinc-900 px-3 text-[11px] font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">Follow</button>
</div>`,
      },
    ],
    html: `<div class="mx-auto w-full max-w-xs rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
  <div class="flex items-center gap-3">
    <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">KV</div>
    <div class="min-w-0">
      <h4 class="truncate text-xs font-semibold text-zinc-900 dark:text-zinc-100">Keval Shingala</h4>
      <p class="truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400">@frenzyfox13</p>
    </div>
  </div>
  <p class="mt-3 text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400">Building free browser-only UI kits &amp; fast open-source developer tools.</p>
  <div class="mt-3.5 grid grid-cols-2 gap-2">
    <button type="button" class="h-8 rounded-lg bg-zinc-900 text-[11px] font-medium text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900">Follow</button>
    <button type="button" class="h-8 rounded-lg border border-zinc-200 bg-white text-[11px] font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">Support</button>
  </div>
</div>`,
  },
  {
    id: 'card-changelog-release-row',
    title: 'Release / Changelog Row Card',
    category: 'Cards',
    description: 'Linear-inspired changelog entry pairing semantic version pill, date, and release notes.',
    variants: [
      {
        label: 'Default',
        html: `<div class="mx-auto w-full max-w-md rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
  <div class="flex items-center justify-between gap-2">
    <span class="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300">v1.2.0</span>
    <span class="font-mono text-[10px] text-zinc-400">Dec 10, 2026</span>
  </div>
  <h4 class="mt-2.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">Animated Buttons &amp; Pure CSS Loaders</h4>
  <ul class="mt-2 space-y-1 text-[11px] text-zinc-600 dark:text-zinc-400">
    <li>&bull; Added 24 zero-dependency UI components with variants</li>
    <li>&bull; Added dotted Light/Dark surface preview toggle</li>
  </ul>
</div>`,
      },
      {
        label: 'Compact',
        html: `<div class="mx-auto flex w-full max-w-md items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950">
  <div class="flex min-w-0 items-center gap-2.5">
    <span class="shrink-0 rounded bg-indigo-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-300">v1.2.0</span>
    <span class="truncate text-xs font-medium text-zinc-800 dark:text-zinc-200">Added 16 new UI Blocks &amp; Auth Cards</span>
  </div>
  <span class="shrink-0 font-mono text-[10px] text-zinc-400">Today</span>
</div>`,
      },
    ],
    html: `<div class="mx-auto w-full max-w-md rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
  <div class="flex items-center justify-between gap-2">
    <span class="rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-300">v1.2.0</span>
    <span class="font-mono text-[10px] text-zinc-400">Dec 10, 2026</span>
  </div>
  <h4 class="mt-2.5 text-xs font-semibold text-zinc-900 dark:text-zinc-100">Animated Buttons &amp; Pure CSS Loaders</h4>
  <ul class="mt-2 space-y-1 text-[11px] text-zinc-600 dark:text-zinc-400">
    <li>&bull; Added 24 zero-dependency UI components with variants</li>
    <li>&bull; Added dotted Light/Dark surface preview toggle</li>
  </ul>
</div>`,
  },

  // --------------------------------------------------------------------------
  // NAVBARS (3 Blocks)
  // --------------------------------------------------------------------------
  {
    id: 'nav-floating-glass-pill',
    title: 'Floating Glass / Pill Navbar',
    category: 'Navbars',
    description: 'Centered pill links with frosted backdrop blur and crisp primary CTA.',
    variants: [
      {
        label: 'Pill Glass',
        html: `<nav class="flex items-center justify-between gap-3 rounded-full border border-zinc-200/80 bg-white/80 px-4 py-2 shadow-sm backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/80">
  <a href="#" class="flex items-center gap-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
    <span class="h-2.5 w-2.5 rounded-full bg-indigo-500"></span>
    <span>VerveUI</span>
  </a>
  <div class="hidden items-center gap-4 text-[11px] font-medium text-zinc-600 sm:flex dark:text-zinc-400">
    <a href="#" class="hover:text-zinc-900 dark:hover:text-zinc-100">Components</a>
    <a href="#" class="hover:text-zinc-900 dark:hover:text-zinc-100">Themes</a>
    <a href="#" class="hover:text-zinc-900 dark:hover:text-zinc-100">Pricing</a>
  </div>
  <a href="#" class="rounded-full bg-zinc-900 px-3.5 py-1.5 text-[11px] font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">Get Access</a>
</nav>`,
      },
      {
        label: 'Bordered Dark',
        html: `<nav class="flex items-center justify-between gap-3 rounded-full border border-zinc-800 bg-zinc-950 px-4 py-2 text-zinc-100 shadow-md">
  <a href="#" class="text-xs font-semibold tracking-tight">Lumen</a>
  <div class="hidden items-center gap-4 text-[11px] text-zinc-400 sm:flex">
    <a href="#" class="hover:text-white">Showcase</a>
    <a href="#" class="hover:text-white">Templates</a>
  </div>
  <a href="#" class="rounded-full bg-indigo-500 px-3 py-1 text-[11px] font-medium text-white hover:bg-indigo-400">Start Free</a>
</nav>`,
      },
    ],
    html: `<nav class="flex items-center justify-between gap-3 rounded-full border border-zinc-200/80 bg-white/80 px-4 py-2 shadow-sm backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/80">
  <a href="#" class="flex items-center gap-2 text-xs font-semibold text-zinc-900 dark:text-zinc-100">
    <span class="h-2.5 w-2.5 rounded-full bg-indigo-500"></span>
    <span>VerveUI</span>
  </a>
  <div class="hidden items-center gap-4 text-[11px] font-medium text-zinc-600 sm:flex dark:text-zinc-400">
    <a href="#" class="hover:text-zinc-900 dark:hover:text-zinc-100">Components</a>
    <a href="#" class="hover:text-zinc-900 dark:hover:text-zinc-100">Themes</a>
    <a href="#" class="hover:text-zinc-900 dark:hover:text-zinc-100">Pricing</a>
  </div>
  <a href="#" class="rounded-full bg-zinc-900 px-3.5 py-1.5 text-[11px] font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">Get Access</a>
</nav>`,
  },
  {
    id: 'nav-minimal-saas-header',
    title: 'Minimal SaaS Header',
    category: 'Navbars',
    description: 'Clean logo lockup, 4 nav links with New pill, Sign in, and Get Started CTA.',
    variants: [
      {
        label: 'Default',
        html: `<header class="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-950">
  <div class="flex items-center gap-5">
    <a href="#" class="text-xs font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Metricly</a>
    <div class="hidden items-center gap-3.5 text-[11px] font-medium text-zinc-600 sm:flex dark:text-zinc-400">
      <a href="#" class="hover:text-zinc-900 dark:hover:text-zinc-100">Product</a>
      <a href="#" class="inline-flex items-center gap-1 hover:text-zinc-900 dark:hover:text-zinc-100">AI <span class="rounded bg-indigo-500/15 px-1 text-[9px] text-indigo-600 dark:text-indigo-300">New</span></a>
      <a href="#" class="hover:text-zinc-900 dark:hover:text-zinc-100">Customers</a>
      <a href="#" class="hover:text-zinc-900 dark:hover:text-zinc-100">Pricing</a>
    </div>
  </div>
  <div class="flex items-center gap-2">
    <a href="#" class="px-2 py-1 text-[11px] font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">Sign in</a>
    <a href="#" class="rounded-lg bg-zinc-900 px-3 py-1.5 text-[11px] font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">Get Started</a>
  </div>
</header>`,
      },
      {
        label: 'Compact',
        html: `<header class="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 dark:border-zinc-800 dark:bg-zinc-950">
  <a href="#" class="text-xs font-bold text-zinc-900 dark:text-zinc-100">Metricly</a>
  <div class="flex items-center gap-2">
    <a href="#" class="rounded-md border border-zinc-200 px-2.5 py-1 text-[11px] font-medium text-zinc-700 dark:border-zinc-700 dark:text-zinc-300">Log in</a>
    <a href="#" class="rounded-md bg-indigo-600 px-2.5 py-1 text-[11px] font-medium text-white">Try Free</a>
  </div>
</header>`,
      },
    ],
    html: `<header class="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-950">
  <div class="flex items-center gap-5">
    <a href="#" class="text-xs font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Metricly</a>
    <div class="hidden items-center gap-3.5 text-[11px] font-medium text-zinc-600 sm:flex dark:text-zinc-400">
      <a href="#" class="hover:text-zinc-900 dark:hover:text-zinc-100">Product</a>
      <a href="#" class="inline-flex items-center gap-1 hover:text-zinc-900 dark:hover:text-zinc-100">AI <span class="rounded bg-indigo-500/15 px-1 text-[9px] text-indigo-600 dark:text-indigo-300">New</span></a>
      <a href="#" class="hover:text-zinc-900 dark:hover:text-zinc-100">Customers</a>
      <a href="#" class="hover:text-zinc-900 dark:hover:text-zinc-100">Pricing</a>
    </div>
  </div>
  <div class="flex items-center gap-2">
    <a href="#" class="px-2 py-1 text-[11px] font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100">Sign in</a>
    <a href="#" class="rounded-lg bg-zinc-900 px-3 py-1.5 text-[11px] font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">Get Started</a>
  </div>
</header>`,
  },
  {
    id: 'nav-developer-docs-topbar',
    title: 'Developer Docs Topbar',
    category: 'Navbars',
    description: 'Documentation bar with brand badge, ⌘K search trigger, and GitHub star pill.',
    variants: [
      {
        label: 'Default',
        html: `<nav class="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 dark:border-zinc-800 dark:bg-zinc-950">
  <div class="flex items-center gap-2">
    <span class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">KitSDK</span>
    <span class="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[9px] text-zinc-500 dark:border-zinc-800">DOCS</span>
  </div>
  <button type="button" class="flex h-7 items-center gap-3 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
    <span>Search docs...</span>
    <kbd class="font-mono text-[10px]">&#8984;K</kbd>
  </button>
  <a href="#" class="inline-flex h-7 items-center gap-1 rounded-md border border-zinc-200 px-2 text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
    <span class="text-amber-500">&#9733;</span>
    <span class="font-mono">2.4k</span>
  </a>
</nav>`,
      },
      {
        label: 'Minimal',
        html: `<nav class="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 dark:border-zinc-800 dark:bg-zinc-950">
  <span class="font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">docs / api-v2</span>
  <div class="flex items-center gap-2">
    <button type="button" class="rounded-md border border-zinc-200 px-2 py-1 font-mono text-[10px] text-zinc-500 dark:border-zinc-800">&#8984;K</button>
    <a href="#" class="rounded-md bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">SDK</a>
  </div>
</nav>`,
      },
    ],
    html: `<nav class="flex items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 dark:border-zinc-800 dark:bg-zinc-950">
  <div class="flex items-center gap-2">
    <span class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">KitSDK</span>
    <span class="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[9px] text-zinc-500 dark:border-zinc-800">DOCS</span>
  </div>
  <button type="button" class="flex h-7 items-center gap-3 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 text-[11px] text-zinc-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
    <span>Search docs...</span>
    <kbd class="font-mono text-[10px]">&#8984;K</kbd>
  </button>
  <a href="#" class="inline-flex h-7 items-center gap-1 rounded-md border border-zinc-200 px-2 text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:text-zinc-300">
    <span class="text-amber-500">&#9733;</span>
    <span class="font-mono">2.4k</span>
  </a>
</nav>`,
  },

  // --------------------------------------------------------------------------
  // AI CHATS (3 Blocks)
  // --------------------------------------------------------------------------
  {
    id: 'ai-prompt-composer-box',
    title: 'AI Prompt Composer Box',
    category: 'AI Chats',
    description: 'Multi-line prompt box with model selector pill, attach trigger, and send CTA.',
    variants: [
      {
        label: 'Default',
        html: `<div class="mx-auto w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-3 shadow-xs dark:border-zinc-800 dark:bg-zinc-950">
  <textarea rows="2" placeholder="Ask anything or describe a UI component..." class="w-full resize-none bg-transparent text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100"></textarea>
  <div class="mt-2 flex items-center justify-between border-t border-zinc-100 pt-2 dark:border-zinc-900">
    <div class="flex items-center gap-1.5">
      <button type="button" class="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 font-mono text-[10px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">Sonnet 4 &#9662;</button>
      <button type="button" class="rounded-md border border-zinc-200 px-2 py-1 text-[10px] text-zinc-500 dark:border-zinc-800">+ Attach</button>
    </div>
    <button type="button" class="rounded-lg bg-zinc-900 px-3 py-1.5 text-[11px] font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900">Send &uarr;</button>
  </div>
</div>`,
      },
      {
        label: 'Minimal',
        html: `<form class="mx-auto flex w-full max-w-md items-center gap-2 rounded-full border border-zinc-200 bg-white p-1.5 pl-4 dark:border-zinc-800 dark:bg-zinc-950">
  <input type="text" placeholder="Describe your next interface..." class="flex-1 bg-transparent text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100" />
  <button type="submit" class="h-8 shrink-0 rounded-full bg-indigo-600 px-3.5 text-[11px] font-medium text-white hover:bg-indigo-500">Ask AI</button>
</form>`,
      },
    ],
    html: `<div class="mx-auto w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-3 shadow-xs dark:border-zinc-800 dark:bg-zinc-950">
  <textarea rows="2" placeholder="Ask anything or describe a UI component..." class="w-full resize-none bg-transparent text-xs text-zinc-900 placeholder:text-zinc-400 focus:outline-none dark:text-zinc-100"></textarea>
  <div class="mt-2 flex items-center justify-between border-t border-zinc-100 pt-2 dark:border-zinc-900">
    <div class="flex items-center gap-1.5">
      <button type="button" class="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-1 font-mono text-[10px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">Sonnet 4 &#9662;</button>
      <button type="button" class="rounded-md border border-zinc-200 px-2 py-1 text-[10px] text-zinc-500 dark:border-zinc-800">+ Attach</button>
    </div>
    <button type="button" class="rounded-lg bg-zinc-900 px-3 py-1.5 text-[11px] font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900">Send &uarr;</button>
  </div>
</div>`,
  },
  {
    id: 'ai-message-thread-bubbles',
    title: 'Assistant & User Message Thread',
    category: 'AI Chats',
    description: 'Clean conversational bubbles paired with copy & regenerate micro-actions.',
    variants: [
      {
        label: 'Default',
        html: `<div class="mx-auto w-full max-w-md space-y-2.5 text-xs">
  <div class="flex justify-end">
    <div class="max-w-[80%] rounded-2xl rounded-br-sm bg-zinc-900 px-3.5 py-2 text-white dark:bg-zinc-100 dark:text-zinc-900">
      Give me a subtle dark border token.
    </div>
  </div>
  <div class="flex items-start gap-2">
    <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">AI</span>
    <div class="rounded-2xl rounded-tl-sm border border-zinc-200 bg-white px-3.5 py-2.5 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
      Use <code class="font-mono text-indigo-600 dark:text-indigo-400">border-zinc-800</code> on <code class="font-mono">#09090B</code> surfaces for crisp 1px edges.
      <div class="mt-2 flex items-center gap-2 text-[10px] text-zinc-400">
        <button type="button" class="hover:text-zinc-700 dark:hover:text-zinc-200">Copy</button>
        <button type="button" class="hover:text-zinc-700 dark:hover:text-zinc-200">&#8635; Regenerate</button>
      </div>
    </div>
  </div>
</div>`,
      },
      {
        label: 'Compact',
        html: `<div class="mx-auto w-full max-w-md space-y-2 rounded-xl border border-zinc-200 bg-white p-3 text-xs dark:border-zinc-800 dark:bg-zinc-950">
  <div class="text-[11px] font-medium text-zinc-500">You: Best radius for SaaS cards?</div>
  <div class="border-t border-zinc-100 pt-2 text-zinc-800 dark:border-zinc-900 dark:text-zinc-200">
    <strong>AI:</strong> Pair <code class="font-mono">rounded-xl</code> (12px) outer frames with <code class="font-mono">rounded-lg</code> inner buttons.
  </div>
</div>`,
      },
    ],
    html: `<div class="mx-auto w-full max-w-md space-y-2.5 text-xs">
  <div class="flex justify-end">
    <div class="max-w-[80%] rounded-2xl rounded-br-sm bg-zinc-900 px-3.5 py-2 text-white dark:bg-zinc-100 dark:text-zinc-900">
      Give me a subtle dark border token.
    </div>
  </div>
  <div class="flex items-start gap-2">
    <span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">AI</span>
    <div class="rounded-2xl rounded-tl-sm border border-zinc-200 bg-white px-3.5 py-2.5 text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
      Use <code class="font-mono text-indigo-600 dark:text-indigo-400">border-zinc-800</code> on <code class="font-mono">#09090B</code> surfaces for crisp 1px edges.
      <div class="mt-2 flex items-center gap-2 text-[10px] text-zinc-400">
        <button type="button" class="hover:text-zinc-700 dark:hover:text-zinc-200">Copy</button>
        <button type="button" class="hover:text-zinc-700 dark:hover:text-zinc-200">&#8635; Regenerate</button>
      </div>
    </div>
  </div>
</div>`,
  },
  {
    id: 'ai-quick-suggestions-bar',
    title: 'AI Quick-Action Suggestions Bar',
    category: 'AI Chats',
    description: 'Starter prompt suggestion chips paired with an inline chat trigger.',
    variants: [
      {
        label: 'Default',
        html: `<div class="mx-auto w-full max-w-md space-y-2.5">
  <div class="flex flex-wrap gap-1.5">
    <button type="button" class="rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-700 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">&#10024; Audit contrast</button>
    <button type="button" class="rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-700 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">Refactor to Bento</button>
    <button type="button" class="rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-700 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">Export tokens</button>
  </div>
  <div class="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white p-1.5 pl-3 dark:border-zinc-800 dark:bg-zinc-950">
    <input type="text" placeholder="Ask AI copilot..." class="flex-1 bg-transparent text-xs text-zinc-900 focus:outline-none dark:text-zinc-100" />
    <button type="button" class="rounded-lg bg-zinc-900 px-3 py-1.5 text-[11px] font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">Run</button>
  </div>
</div>`,
      },
      {
        label: 'Chips Only',
        html: `<div class="flex flex-wrap items-center justify-center gap-2">
  <button type="button" class="rounded-lg border border-indigo-200 bg-indigo-50/70 px-3 py-1.5 text-[11px] font-medium text-indigo-700 dark:border-indigo-900 dark:bg-indigo-950/50 dark:text-indigo-300">Explain Error</button>
  <button type="button" class="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">Write Unit Tests</button>
  <button type="button" class="rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">Generate Docs</button>
</div>`,
      },
    ],
    html: `<div class="mx-auto w-full max-w-md space-y-2.5">
  <div class="flex flex-wrap gap-1.5">
    <button type="button" class="rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-700 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">&#10024; Audit contrast</button>
    <button type="button" class="rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-700 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">Refactor to Bento</button>
    <button type="button" class="rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-700 transition hover:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">Export tokens</button>
  </div>
  <div class="flex items-center gap-2 rounded-xl border border-zinc-200 bg-white p-1.5 pl-3 dark:border-zinc-800 dark:bg-zinc-950">
    <input type="text" placeholder="Ask AI copilot..." class="flex-1 bg-transparent text-xs text-zinc-900 focus:outline-none dark:text-zinc-100" />
    <button type="button" class="rounded-lg bg-zinc-900 px-3 py-1.5 text-[11px] font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">Run</button>
  </div>
</div>`,
  },

  // --------------------------------------------------------------------------
  // SIGN-IN (3 Blocks)
  // --------------------------------------------------------------------------
  {
    id: 'auth-oauth-email-card',
    title: 'OAuth + Email Auth Card',
    category: 'Sign-in',
    description: 'Clean GitHub/Google OAuth triggers separated by hairline divider and magic email login.',
    variants: [
      {
        label: 'Default',
        html: `<div class="mx-auto w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
  <h4 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Welcome back</h4>
  <p class="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">Sign in to continue to your workspace.</p>
  <div class="mt-4 grid grid-cols-2 gap-2">
    <button type="button" class="h-8 rounded-lg border border-zinc-200 bg-white text-[11px] font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">GitHub</button>
    <button type="button" class="h-8 rounded-lg border border-zinc-200 bg-white text-[11px] font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">Google</button>
  </div>
  <div class="my-3.5 flex items-center gap-2 text-[10px] uppercase text-zinc-400">
    <span class="h-px flex-1 bg-zinc-200 dark:bg-zinc-800"></span>or<span class="h-px flex-1 bg-zinc-200 dark:bg-zinc-800"></span>
  </div>
  <form class="space-y-2">
    <input type="email" placeholder="you@studio.dev" class="h-8 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs text-zinc-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100" />
    <button type="submit" class="h-8 w-full rounded-lg bg-zinc-900 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">Continue with Email</button>
  </form>
</div>`,
      },
      {
        label: 'Email Only',
        html: `<form class="mx-auto w-full max-w-xs space-y-2.5 rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
  <div class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Magic Link Sign-in</div>
  <input type="email" placeholder="name@company.com" class="h-9 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs text-zinc-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100" />
  <button type="submit" class="h-9 w-full rounded-lg bg-indigo-600 text-xs font-medium text-white hover:bg-indigo-500">Send Login Link</button>
</form>`,
      },
    ],
    html: `<div class="mx-auto w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
  <h4 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Welcome back</h4>
  <p class="mt-0.5 text-[11px] text-zinc-500 dark:text-zinc-400">Sign in to continue to your workspace.</p>
  <div class="mt-4 grid grid-cols-2 gap-2">
    <button type="button" class="h-8 rounded-lg border border-zinc-200 bg-white text-[11px] font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">GitHub</button>
    <button type="button" class="h-8 rounded-lg border border-zinc-200 bg-white text-[11px] font-medium text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">Google</button>
  </div>
  <div class="my-3.5 flex items-center gap-2 text-[10px] uppercase text-zinc-400">
    <span class="h-px flex-1 bg-zinc-200 dark:bg-zinc-800"></span>or<span class="h-px flex-1 bg-zinc-200 dark:bg-zinc-800"></span>
  </div>
  <form class="space-y-2">
    <input type="email" placeholder="you@studio.dev" class="h-8 w-full rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs text-zinc-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100" />
    <button type="submit" class="h-8 w-full rounded-lg bg-zinc-900 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">Continue with Email</button>
  </form>
</div>`,
  },
  {
    id: 'auth-otp-verification-card',
    title: '6-Digit OTP Verification Card',
    category: 'Sign-in',
    description: 'Focused 6-box verification code entry with monospace digits and resend timer.',
    variants: [
      {
        label: 'Default',
        html: `<div class="mx-auto w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-5 text-center dark:border-zinc-800 dark:bg-zinc-950">
  <h4 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Enter verification code</h4>
  <p class="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">Sent to <span class="font-mono text-zinc-700 dark:text-zinc-200">alex@dev.io</span></p>
  <div class="mt-4 grid grid-cols-6 gap-1.5">
    <input type="text" maxlength="1" value="4" readonly class="h-10 rounded-lg border border-zinc-900 bg-zinc-50 text-center font-mono text-sm font-semibold text-zinc-900 dark:border-zinc-300 dark:bg-zinc-900 dark:text-zinc-100" />
    <input type="text" maxlength="1" value="8" readonly class="h-10 rounded-lg border border-zinc-900 bg-zinc-50 text-center font-mono text-sm font-semibold text-zinc-900 dark:border-zinc-300 dark:bg-zinc-900 dark:text-zinc-100" />
    <input type="text" maxlength="1" placeholder="0" class="h-10 rounded-lg border border-zinc-200 bg-white text-center font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100" />
    <input type="text" maxlength="1" placeholder="0" class="h-10 rounded-lg border border-zinc-200 bg-white text-center font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100" />
    <input type="text" maxlength="1" placeholder="0" class="h-10 rounded-lg border border-zinc-200 bg-white text-center font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100" />
    <input type="text" maxlength="1" placeholder="0" class="h-10 rounded-lg border border-zinc-200 bg-white text-center font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100" />
  </div>
  <button type="button" class="mt-4 h-8 w-full rounded-lg bg-zinc-900 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">Verify Code</button>
  <p class="mt-2.5 font-mono text-[10px] text-zinc-400">Resend available in 0:28s</p>
</div>`,
      },
      {
        label: 'Grouped 3-3',
        html: `<div class="mx-auto w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-5 text-center dark:border-zinc-800 dark:bg-zinc-950">
  <div class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">2FA Security Check</div>
  <div class="mt-3 flex items-center justify-center gap-1.5 font-mono text-sm font-semibold">
    <span class="flex h-9 w-8 items-center justify-center rounded-md border border-zinc-300 dark:border-zinc-700">9</span>
    <span class="flex h-9 w-8 items-center justify-center rounded-md border border-zinc-300 dark:border-zinc-700">2</span>
    <span class="flex h-9 w-8 items-center justify-center rounded-md border border-zinc-300 dark:border-zinc-700">7</span>
    <span class="px-0.5 text-zinc-400">-</span>
    <span class="flex h-9 w-8 items-center justify-center rounded-md border border-zinc-200 text-zinc-400 dark:border-zinc-800">&bull;</span>
    <span class="flex h-9 w-8 items-center justify-center rounded-md border border-zinc-200 text-zinc-400 dark:border-zinc-800">&bull;</span>
    <span class="flex h-9 w-8 items-center justify-center rounded-md border border-zinc-200 text-zinc-400 dark:border-zinc-800">&bull;</span>
  </div>
  <button type="button" class="mt-4 h-8 w-full rounded-lg bg-indigo-600 text-xs font-medium text-white">Confirm</button>
</div>`,
      },
    ],
    html: `<div class="mx-auto w-full max-w-xs rounded-2xl border border-zinc-200 bg-white p-5 text-center dark:border-zinc-800 dark:bg-zinc-950">
  <h4 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Enter verification code</h4>
  <p class="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">Sent to <span class="font-mono text-zinc-700 dark:text-zinc-200">alex@dev.io</span></p>
  <div class="mt-4 grid grid-cols-6 gap-1.5">
    <input type="text" maxlength="1" value="4" readonly class="h-10 rounded-lg border border-zinc-900 bg-zinc-50 text-center font-mono text-sm font-semibold text-zinc-900 dark:border-zinc-300 dark:bg-zinc-900 dark:text-zinc-100" />
    <input type="text" maxlength="1" value="8" readonly class="h-10 rounded-lg border border-zinc-900 bg-zinc-50 text-center font-mono text-sm font-semibold text-zinc-900 dark:border-zinc-300 dark:bg-zinc-900 dark:text-zinc-100" />
    <input type="text" maxlength="1" placeholder="0" class="h-10 rounded-lg border border-zinc-200 bg-white text-center font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100" />
    <input type="text" maxlength="1" placeholder="0" class="h-10 rounded-lg border border-zinc-200 bg-white text-center font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100" />
    <input type="text" maxlength="1" placeholder="0" class="h-10 rounded-lg border border-zinc-200 bg-white text-center font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100" />
    <input type="text" maxlength="1" placeholder="0" class="h-10 rounded-lg border border-zinc-200 bg-white text-center font-mono text-sm text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-100" />
  </div>
  <button type="button" class="mt-4 h-8 w-full rounded-lg bg-zinc-900 text-xs font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">Verify Code</button>
  <p class="mt-2.5 font-mono text-[10px] text-zinc-400">Resend available in 0:28s</p>
</div>`,
  },
  {
    id: 'auth-indie-waitlist-social',
    title: 'Indie Waitlist / Early Access Card',
    category: 'Sign-in',
    description: 'Launch capture card with inline email form and overlapping social-proof avatar stack.',
    variants: [
      {
        label: 'Default',
        html: `<div class="mx-auto w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
  <h4 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Join the private alpha</h4>
  <p class="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">Weekly design drops directly in your inbox.</p>
  <form class="mt-3.5 flex gap-2">
    <input type="email" placeholder="founder@startup.io" class="h-8 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs text-zinc-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100" />
    <button type="submit" class="h-8 shrink-0 rounded-lg bg-zinc-900 px-3 text-[11px] font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">Notify Me</button>
  </form>
  <div class="mt-3.5 flex items-center gap-2.5">
    <div class="flex -space-x-2">
      <span class="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-indigo-500 text-[9px] font-bold text-white dark:border-zinc-950">A</span>
      <span class="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-[9px] font-bold text-white dark:border-zinc-950">M</span>
      <span class="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-amber-500 text-[9px] font-bold text-zinc-950 dark:border-zinc-950">K</span>
    </div>
    <span class="text-[11px] text-zinc-500 dark:text-zinc-400">840+ indie makers already in</span>
  </div>
</div>`,
      },
      {
        label: 'Centered',
        html: `<div class="mx-auto w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-5 text-center dark:border-zinc-800 dark:bg-zinc-950">
  <div class="flex justify-center -space-x-2">
    <span class="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-violet-500 text-[10px] font-bold text-white dark:border-zinc-950">S</span>
    <span class="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-sky-500 text-[10px] font-bold text-white dark:border-zinc-950">J</span>
    <span class="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-rose-500 text-[10px] font-bold text-white dark:border-zinc-950">R</span>
  </div>
  <h4 class="mt-3 text-xs font-semibold text-zinc-900 dark:text-zinc-100">Reserve your handle early</h4>
  <form class="mt-3 flex gap-1.5">
    <input type="email" placeholder="you@domain.com" class="h-8 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 text-xs dark:border-zinc-800 dark:bg-zinc-900" />
    <button type="submit" class="h-8 shrink-0 rounded-lg bg-indigo-600 px-3 text-[11px] font-medium text-white">Join</button>
  </form>
</div>`,
      },
    ],
    html: `<div class="mx-auto w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
  <h4 class="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Join the private alpha</h4>
  <p class="mt-1 text-[11px] text-zinc-500 dark:text-zinc-400">Weekly design drops directly in your inbox.</p>
  <form class="mt-3.5 flex gap-2">
    <input type="email" placeholder="founder@startup.io" class="h-8 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs text-zinc-900 focus:outline-none dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100" />
    <button type="submit" class="h-8 shrink-0 rounded-lg bg-zinc-900 px-3 text-[11px] font-medium text-white dark:bg-zinc-100 dark:text-zinc-900">Notify Me</button>
  </form>
  <div class="mt-3.5 flex items-center gap-2.5">
    <div class="flex -space-x-2">
      <span class="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-indigo-500 text-[9px] font-bold text-white dark:border-zinc-950">A</span>
      <span class="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-[9px] font-bold text-white dark:border-zinc-950">M</span>
      <span class="flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-amber-500 text-[9px] font-bold text-zinc-950 dark:border-zinc-950">K</span>
    </div>
    <span class="text-[11px] text-zinc-500 dark:text-zinc-400">840+ indie makers already in</span>
  </div>
</div>`,
  },

  // --------------------------------------------------------------------------
  // TESTIMONIALS (2 Blocks)
  // --------------------------------------------------------------------------
  {
    id: 'testimonial-editorial-five-star',
    title: 'Editorial 5-Star Review Card',
    category: 'Testimonials',
    description: 'High-trust customer quote framed with a crisp star rating row and role attribution.',
    variants: [
      {
        label: 'Default',
        html: `<figure class="mx-auto w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
  <div class="text-xs tracking-wider text-amber-500">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
  <blockquote class="mt-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
    &ldquo;We replaced three paid UI libraries with DeveloprKit tokens and shipped our redesign in a single weekend.&rdquo;
  </blockquote>
  <figcaption class="mt-3.5 flex items-center gap-2.5 border-t border-zinc-100 pt-3 dark:border-zinc-900">
    <span class="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 text-[10px] font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">NP</span>
    <div>
      <div class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Nadia Patel</div>
      <div class="text-[10px] text-zinc-500 dark:text-zinc-400">Design Lead, Northstar</div>
    </div>
  </figcaption>
</figure>`,
      },
      {
        label: 'Highlighted',
        html: `<figure class="mx-auto w-full max-w-sm rounded-xl border border-amber-300/80 bg-amber-50/40 p-4 dark:border-amber-500/40 dark:bg-amber-950/20">
  <div class="flex items-center justify-between">
    <span class="text-xs text-amber-500">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
    <span class="font-mono text-[10px] font-medium text-amber-800 dark:text-amber-300">Verified User</span>
  </div>
  <blockquote class="mt-2 text-xs leading-relaxed text-zinc-800 dark:text-zinc-200">
    &ldquo;Every button, loader, and theme works cleanly in dark mode out of the box.&rdquo;
  </blockquote>
  <figcaption class="mt-3 text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
    &mdash; Sam Rivera, Staff Frontend Engineer
  </figcaption>
</figure>`,
      },
    ],
    html: `<figure class="mx-auto w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
  <div class="text-xs tracking-wider text-amber-500">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
  <blockquote class="mt-2 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
    &ldquo;We replaced three paid UI libraries with DeveloprKit tokens and shipped our redesign in a single weekend.&rdquo;
  </blockquote>
  <figcaption class="mt-3.5 flex items-center gap-2.5 border-t border-zinc-100 pt-3 dark:border-zinc-900">
    <span class="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-900 text-[10px] font-semibold text-white dark:bg-zinc-100 dark:text-zinc-900">NP</span>
    <div>
      <div class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Nadia Patel</div>
      <div class="text-[10px] text-zinc-500 dark:text-zinc-400">Design Lead, Northstar</div>
    </div>
  </figcaption>
</figure>`,
  },
  {
    id: 'testimonial-social-proof-wall',
    title: 'Social Proof Wall Tile',
    category: 'Testimonials',
    description: 'X/Twitter-style social mention card with verified handle and product tag.',
    variants: [
      {
        label: 'Default',
        html: `<div class="mx-auto w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
  <div class="flex items-center justify-between gap-2">
    <div class="flex items-center gap-2">
      <span class="flex h-7 w-7 items-center justify-center rounded-full bg-sky-500 text-[10px] font-bold text-white">JL</span>
      <div>
        <div class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Jordan Lee <span class="text-sky-500">&#10003;</span></div>
        <div class="font-mono text-[10px] text-zinc-400">@jordanbuilds</div>
      </div>
    </div>
    <span class="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[9px] text-zinc-500 dark:border-zinc-800">UI Blocks</span>
  </div>
  <p class="mt-2.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
    Zero logins and instant ?kit= sharing makes DeveloprKit my daily tab when spinning up new Next.js apps.
  </p>
</div>`,
      },
      {
        label: 'Minimal',
        html: `<div class="mx-auto w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-3.5 dark:border-zinc-800 dark:bg-zinc-950">
  <p class="text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
    &ldquo;Having DESIGN.md + SKILL.md ready in one drawer saves me 30 minutes on every client kickoff.&rdquo;
  </p>
  <div class="mt-2.5 flex items-center justify-between text-[10px] text-zinc-500">
    <span class="font-mono">@tomas_dev</span>
    <span>Starter Kit</span>
  </div>
</div>`,
      },
    ],
    html: `<div class="mx-auto w-full max-w-sm rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
  <div class="flex items-center justify-between gap-2">
    <div class="flex items-center gap-2">
      <span class="flex h-7 w-7 items-center justify-center rounded-full bg-sky-500 text-[10px] font-bold text-white">JL</span>
      <div>
        <div class="text-xs font-semibold text-zinc-900 dark:text-zinc-100">Jordan Lee <span class="text-sky-500">&#10003;</span></div>
        <div class="font-mono text-[10px] text-zinc-400">@jordanbuilds</div>
      </div>
    </div>
    <span class="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[9px] text-zinc-500 dark:border-zinc-800">UI Blocks</span>
  </div>
  <p class="mt-2.5 text-xs leading-relaxed text-zinc-700 dark:text-zinc-300">
    Zero logins and instant ?kit= sharing makes DeveloprKit my daily tab when spinning up new Next.js apps.
  </p>
</div>`,
  },
];

