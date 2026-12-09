# DeveloprKit

**DeveloprKit — 100% Browser-Local, Zero-Login UI & Design Resource Hub (MIT).**

[![License: MIT](https://img.shields.io/badge/License-MIT-zinc.svg)](LICENSE)
[![Built with React + Vite](https://img.shields.io/badge/React-Vite-blue.svg)](https://vitejs.dev/)
[![Tailwind CSS v3](https://img.shields.io/badge/Tailwind_CSS-v3-38bdf8.svg)](https://tailwindcss.com/)

- **Live Demo:** https://developrkit.netlify.app
- **AI Agents (`llms.txt`):** https://developrkit.netlify.app/llms.txt
- **Buy Me a Coffee:** https://buymeacoffee.com/keval13
- **GitHub Repository:** https://github.com/frenzyfox13/developrkit

---

## Why DeveloprKit?

Most design directories hide simple UI assets behind logins, paywalls, or tracking scripts. **DeveloprKit** keeps palettes, typography, icons, components, full `DESIGN.md` & `SKILL.md` specs, and browser-local dev tools inside one fast workspace with Dark/Light mode, `?tab=` deep-linking, and global `Ctrl+K` / `⌘K` command search.

---

## What's Inside (v1.1)

- **1,000+ Color Palettes** — Curated starter palettes plus 1,000 MIT palettes with live mini-UI card previews, Dark/Light/Warm/Cool filters, `#HEX` copy, `:root` CSS variables, and AI color prompt export.
- **Google Font Pairings** — 16 curated heading + body pairings plus a live Google Fonts shuffler, custom preview text input, dynamic `<link>` injection, and one-click CSS export.
- **30,000+ SVG Icons & Brand Logos** — 6 on-demand Iconify packs (`Lucide`, `Tabler`, `Phosphor`, `Solar`, `Heroicons`, `Pixelarticons`) + live SVGL brand logos, instant `Inspect | SVG | JSX` click mode, live color/size filters, and `localStorage` Favorites.
- **Tailwind UI Blocks** — 18 copy-paste Tailwind CSS v3 blocks covering Headers, Heroes, Bento Grids, Footers, CTAs & Pricing with per-card `Preview / Code` toggle and AI prompts.
- **18 Full Starter Themes** — Ready-made design systems (`Linear Dark`, `Warm Paper`, `Stripe Crisp`, `Neo-Brutalist`, and more) featuring `DESIGN.md`, `SKILL.md`, CSS variables, and a live interactive color & radius customizer.
- **10 Ready-to-Use AI Skills (`SKILL.md`)** — Practical frontend engineering rulebooks (`anti-slop-frontend`, `tailwind-composition`, `bento-saas-layout`, `dark-mode-tokens`, etc.) with 1-click terminal CLI installer (`Cursor`, `Claude Code`, `Antigravity`) and verified skill hub links.
- **My Starter Kit Drawer** — Pin a Palette + Font + Theme + up to 24 Icons + AI Skills from anywhere in the app and export a unified **`DESIGN.md`**, **`tokens.css`**, **`SKILL.md`**, or AI Build Prompt.
- **9 Browser-Local Tools** — Pure client-side studio with zero backend calls:
  1. Tailwind 50–950 Shade Generator (OKLCH / HSL / CSS / Tailwind Config)
  2. WCAG 2.1 Contrast Checker + one-click AA Auto-Fix
  3. Mesh Gradient & CSS Pattern Studio (plus SVG noise & Fullscreen hero preview)
  4. SVG Wave & Section Divider Generator
  5. CSS `clamp()` Fluid Typography Calculator
  6. Cubic-Bezier Easing Studio (with live linear comparison track)
  7. JSON Formatter & JSON → TypeScript Interfaces
  8. Regex Tester (`g` / `i` / `m` flags, presets, highlights & capture groups)
  9. JWT Decoder (local base64url header/payload decode & `iat`/`exp` status)
- **35-Site Design Directory + 12h Automated Live Design Radar** — Curated directory of UI component, motion, icon, and AI/MCP resources paired with an automated 12-hour Python aggregator (`scripts/sync_feeds.py`) pulling fresh updates into `public/live-feed.json`.

---

## Local Setup

```bash
# 1. Clone the repository
git clone https://github.com/frenzyfox13/developrkit.git
cd developrkit

# 2. Install dependencies and start the local dev server
npm install && npm run dev
```

To build for production:

```bash
npm run build
```

To manually refresh the Live Radar feed locally (Python 3.11+ stdlib only):

```bash
python scripts/sync_feeds.py
```

---

## Contributing

We follow an **"Open for Data, Protected Core"** workflow — PRs adding curated sites, themes, UI blocks, or `SKILL.md` packs are very welcome! Read [CONTRIBUTING.md](CONTRIBUTING.md) or submit a resource directly via our [Issue Template](https://github.com/frenzyfox13/developrkit/issues/new?template=submit-resource.md).

---

## Sponsor & Support

DeveloprKit stays 100% free with zero logins or ad trackers.

- **Buy Me a Coffee:** https://buymeacoffee.com/keval13
- **Book a Homepage / In-Grid Sponsor Slot:** Click **Sponsor** in the navbar or DM [`@frenzyfox13`](https://x.com/frenzyfox13) on X (placements configured in `src/data/sponsors.js`, starting from `$29/mo`).

---

## Open-Source Credits

Built on the shoulders of open-source projects:

- **Color Palettes:** [`nice-color-palettes`](https://github.com/Jam3/nice-color-palettes) (MIT)
- **Google Fonts Index:** [`hasinhayder/google-fonts`](https://github.com/hasinhayder/google-fonts) (MIT)
- **SVG Icon Packs:** [`Iconify`](https://iconify.design/) (`@iconify-json/lucide`, `tabler`, `ph`, `solar`, `heroicons`, `pixelarticons`)
- **Brand Logos:** [`SVGL`](https://svgl.app/)

---

## License

Released under the [MIT License](LICENSE). Copyright (c) 2026 frenzyfox13 (DeveloprKit).
