# DeveloprKit

**Ready-made UI palettes, font pairings, SVG icons, Tailwind blocks, full `DESIGN.md` themes, and a live design radar — 100% browser-only, free, and zero login.**

[![License: MIT](https://img.shields.io/badge/License-MIT-zinc.svg)](LICENSE)
[![Built with React + Vite](https://img.shields.io/badge/React-Vite-blue.svg)](https://vitejs.dev/)
[![Tailwind CSS v3](https://img.shields.io/badge/Tailwind_CSS-v3-38bdf8.svg)](https://tailwindcss.com/)

Repository: https://github.com/frenzyfox13/developrkit

---

## Why DeveloprKit?

Most design directories bury simple assets behind logins, paywalls, or noisy dashboards. **DeveloprKit** keeps everything in one fast, crisp interface with subtle `1px` borders, Dark/Light mode, instant `Ctrl+K` / `⌘K` navigation, and one-click copy for code and AI prompts.

---

## What's Inside (6 Browser-Only Galleries)

1. **Color Palettes (1,012 Palettes)**
   - Starts with 12 hand-picked SaaS & Editorial starter palettes plus 1,000 MIT palettes cached in `sessionStorage`.
   - Switch between **UI Preview** (live mini SaaS cards with contrast-checked text) and **Swatches**, filter by **Dark / Light / Warm / Cool**, copy individual `#HEX` codes, `:root` CSS variables, or AI color prompts.
2. **Live Google Font Pairings**
   - 16 curated starter pairings across **SaaS, Editorial, Minimal, Bold, and Mono** vibes, plus a **Shuffle 12 New Pairings** generator powered by live Google Fonts manifests.
   - Test your own brand or headline across all cards, inject Google Fonts dynamically, and copy ready-to-paste `<link>` + CSS rules or AI typography prompts.
3. **SVG Icons (1,500+ Lucide Icons)**
   - Fast search, 8 quick keyword categories, live **Preview Size** (`20px / 24px / 32px`) and **Stroke Width** (`1.5 / 2 / 2.5`) controls.
   - Click any icon to copy clean `<svg>`, copy a React JSX component, or download `<name>.svg`.
4. **Copy-Paste Tailwind UI Blocks**
   - 12 responsive, dark/light-ready Tailwind HTML blocks (Heroes, Bento Grids, Pricing, Glass Navbar, Testimonials, KPI Stats, CTAs, Buttons, Badges, Newsletters, Checklists, and Footers).
   - Toggle **Preview / Code** per card and copy clean HTML or an AI prompt for Cursor, Claude, or Antigravity.
5. **Full `DESIGN.md` Themes**
   - 8 complete starter design systems (**Linear Dark, Vercel Monochrome, Stripe Clean, Warm Notion, Gumroad Brutalist, Editorial Serif, Fintech Emerald, Soft Pastel SaaS**) rendered on realistic mini landing pages.
   - Copy or download a complete `<theme>-DESIGN.md` blueprint with exact color tokens, fonts, border radius, shadows, and UI rules.
6. **12-Hour Automated Multi-Site Live Radar**
   - Zero-backend Python stdlib script (`scripts/sync_feeds.py`) + scheduled GitHub Action (`.github/workflows/sync-feeds.yml`) syncing fresh releases every 12 hours into `public/live-feed.json`.
   - Aggregates **Codrops, CSS-Tricks, Smashing Magazine, Product Hunt, DEV.to, Hacker News (Show HN), and GitHub Tailwind UI repos**.

---

## Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/frenzyfox13/developrkit.git
cd developrkit

# 2. Install dependencies
npm install

# 3. Start the local dev server
npm run dev
```

To manually refresh the Live Radar feed locally (requires Python 3.11+ with zero pip packages):

```bash
python scripts/sync_feeds.py
```

To create a production build:

```bash
npm run build
```

---

## Sponsoring DeveloprKit

DeveloprKit is free, open-source, and has zero trackers or user accounts. Homepage sponsor slots appear cleanly right beneath the hero banner (maximum 3 cards at a time).

Interested in booking a sponsor slot? Click **Sponsor** in the navbar or **Book a Sponsor Slot** on the homepage, or open an issue/discussion on [frenzyfox13/developrkit](https://github.com/frenzyfox13/developrkit).

---

## Open-Source Credits

DeveloprKit is built on the shoulders of generous open-source projects:

- **Color Palettes:** [`nice-color-palettes`](https://github.com/Jam3/nice-color-palettes) — MIT License
- **Google Fonts Catalog:** [`hasinhayder/google-fonts`](https://github.com/hasinhayder/google-fonts) — MIT License
- **SVG Icon Set:** [`@iconify-json/lucide`](https://github.com/lucide-icons/lucide) — ISC License

---

## License

Released under the [MIT License](LICENSE). Copyright (c) 2026 frenzyfox13 (DeveloprKit).

