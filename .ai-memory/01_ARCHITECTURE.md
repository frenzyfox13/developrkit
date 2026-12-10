# Architecture — DeveloprKit

This document describes how DeveloprKit is put together, where our free data comes from, and where new code belongs. Update this file whenever we add a new data source, folder, or hosting detail.

---

## 1. Project Overview
**DeveloprKit** is a 100% browser-only, zero-login visual showcase directory of ready-made UI design resources paired with a live multi-site design radar. Visitors can browse, preview, and copy colors, font pairings, icons, UI blocks, and themes in one click—with zero friction.

---

## 2. Tech Stack
- **Build Tool:** Vite
- **UI Framework:** React (JavaScript)
- **Styling:** Tailwind CSS v3
- **Icons:** `lucide-react`
- **Automation Script (Live Radar):** Python 3 standard library only (`scripts/sync_feeds.py`) — zero extra pip dependencies

---

## 3. Data Sources (Zero Manual Typing / $0 Cost)
All core datasets are loaded from open-source CDNs or refreshed automatically into static JSON:

- **Color Palettes (MIT):**
  `https://cdn.jsdelivr.net/npm/nice-color-palettes@4.0.0/1000.json`
- **Google Fonts Index (MIT):**
  `https://cdn.jsdelivr.net/gh/hasinhayder/google-fonts@latest/`
- **SVG, Soft 3D & Clay 3D Icons (MIT / ISC):**
  `https://cdn.jsdelivr.net/npm/@iconify-json/<prefix>/icons.json` (`lucide`, `tabler`, `ph`, `solar`, `heroicons`, `pixelarticons`, `withicons-soft3d`, `withicons-clay`)
- **Illustrations & 3D Objects (MIT):**
  - unDraw Full Scenes: `https://data.jsdelivr.com/v1/package/gh/balazser/undraw-svg-collection@main`
  - Fluent 3D Objects: `https://data.jsdelivr.com/v1/package/gh/microsoft/fluentui-emoji@main?structure=flat`
- **Static shadcn Registry & AI Bundles:**
  `scripts/build_registry.mjs` runs before `vite build` to emit `public/r/*.json` (`registry.json`, `index.json`, 14 Lab `registry:ui` items, 30 Theme `registry:style` items) and `public/llms-full.txt`.
- **Multi-Site Live Radar:**
  Automated Python stdlib script (`scripts/sync_feeds.py`) run via GitHub Actions every 12 hours, pulling fresh links and summaries from:
  - Codrops
  - CSS-Tricks
  - Smashing Magazine
  - Product Hunt
  - DEV.to
  - Hacker News (Show HN)
  - GitHub Trending UI repos
  Output saved directly to `public/live-feed.json`.

---

## 4. Hosting & Repository
- **Repository:** Public MIT GitHub repository (`frenzyfox13/developrkit` — https://github.com/frenzyfox13/developrkit)
- **Hosting:** Cloudflare Pages (\$0 tier with unlimited bandwidth)

---

## 5. Planned Folder Structure
You can add new components, galleries, data files, or scripts into these homes as each chunk is built:
- `src/components/` — Shared UI pieces (Navbar, Search modal, Sponsor strip, IllustrationsPanel, Lab primitives, Studio sub-tools, Theme toggle, Copy buttons)
- `src/galleries/` — Feature galleries (Color Palettes, Font Pairings, SVG Icons, UI Blocks, Full Themes, Live Radar, Directory, AI Skills, Tools, Interactive Lab)
- `src/data/` — Curated local datasets (font pairings, UI block presets, `DESIGN.md` themes, Lab primitives, AI skills, Directory sites, Sponsors)
- `scripts/` — Automation & registry scripts (`sync_feeds.py`, `build_registry.mjs`)
- `public/r/` — Generated shadcn-compatible JSON manifests (`registry.json`, `index.json`, Lab UI & Theme items) plus `public/llms.txt` & `public/llms-full.txt`
- `.github/workflows/` — Scheduled GitHub Actions workflows (12-hour live feed refresh)
- `.ai-memory/backups/` — Safety backups of working UI files before major edits

