# DeveloprKit

**DeveloprKit — 100% Browser-Local, Zero-Login UI & Design Resource Hub (MIT).**

[![License: MIT](https://img.shields.io/badge/License-MIT-zinc.svg)](LICENSE)
[![Built with React + Vite](https://img.shields.io/badge/React-Vite-blue.svg)](https://vitejs.dev/)
[![Tailwind CSS v3](https://img.shields.io/badge/Tailwind_CSS-v3-38bdf8.svg)](https://tailwindcss.com/)

- **Live Demo:** https://developrkit.netlify.app
- **AI Agents (`llms.txt` / `llms-full.txt`):** https://developrkit.netlify.app/llms.txt · https://developrkit.netlify.app/llms-full.txt
- **shadcn Registry (`registry.json`):** https://developrkit.netlify.app/r/registry.json
- **Buy Me a Coffee:** https://buymeacoffee.com/keval13
- **GitHub Repository:** https://github.com/frenzyfox13/developrkit

---

## Why DeveloprKit?

Most design directories hide simple UI assets behind logins, paywalls, or tracking scripts. **DeveloprKit** keeps palettes, typography, SVG & 3D icons, UI blocks, `DESIGN.md` & `SKILL.md` specs, installable shadcn components, and browser-local dev tools inside one fast workspace with Dark/Light mode, `?tab=` deep-linking, and global `Ctrl+K` / `⌘K` command search.

---

## What's Inside (v1.2)

- **1,000+ Color Palettes** — Curated starter palettes plus 1,000 MIT palettes with live mini-UI card previews, Dark/Light/Warm/Cool filters, `#HEX` copy, `:root` CSS variables, and AI color prompt export.
- **Google Font Pairings** — 16 curated heading + body pairings plus a live Google Fonts shuffler, custom preview text input, dynamic `<link>` injection, and one-click CSS export.
- **30,000+ SVG Icons & MIT 3D / Illustration Packs** — 6 on-demand Iconify packs (`Lucide`, `Tabler`, `Phosphor`, `Solar`, `Heroicons`, `Pixelarticons`) with `Inspect | SVG | JSX` click mode, live color/size filters, and Favorites — plus an **Illustrations** workspace featuring **unDraw Full Scenes** (live `--primary-svg-color` brand picker), **Soft 3D (`1,000` MIT)**, **Clay 3D (`1,000` MIT)**, and **3D Fluent Objects (MIT)**.
- **50 Tailwind UI Blocks** — High-craft Tailwind CSS v3 & Pure CSS blocks across Buttons (with 4 variants), CSS Loaders, Cards, Navbars, AI Chats, Sign-in forms, Testimonials, Heroes, Footers, and CTA & Pricing with Light/Dark preview and `Expand` modal.
- **30 Full Starter Themes (`DESIGN.md` & `SKILL.md`)** — Design systems across 7 industries (`AI`, `Developer`, `SaaS`, `Fintech`, `Commerce`, `Media`, `Studio`) with live token editing, Tailwind v4 `@theme` export, and 1-click `npx shadcn@latest add` theme installation.
- **14 Interactive Lab Components + Device Mockup Frames** — Zero-dependency React + WebGL/3D & mockup primitives (`ClosingTiles`, `WebGLAurora`, `WebGLShaderOrb`, `SpotlightTiltCard`, `MagneticDock`, `BorderBeamCard`, `BentoGrid`, `SlidingPillTabs`, `StepperWizard`, `NumberTicker`, `AiPromptInput`, `BrowserFrame`, `TerminalFrame`, `PhoneFrame`) with live Controls, Props docs, and `/r/<id>.json` shadcn CLI install.
- **13 Ready-to-Use AI Skills (`SKILL.md`)** — Practical frontend rulebooks (`anti-slop-frontend`, `oil-ui-design-review`, `ai-chat-interface`, `shadcn-cli-v4-oklch`, `tailwind-composition`, etc.) with 1-click CLI installer (`Cursor`, `Claude Code`, `Antigravity`) and verified MIT hub links.
- **My Starter Kit Drawer (`?kit=`)** — Pin a Theme + Palette + Font + up to 24 Icons + AI Skills + Lab Components, share via `?kit=` URL, or export a chained `npx shadcn@latest add` command, `DESIGN.md`, `tokens.css`, `SKILL.md`, and Master AI Prompt.
- **11 Browser-Local Tools** — Pure client-side studio with zero backend calls:
  1. Tailwind 50–950 Shade Generator (OKLCH / HSL / CSS / Tailwind Config)
  2. WCAG 2.1 Contrast Checker + one-click AA Auto-Fix
  3. Mesh Gradient Studio + **16 CSS Pattern Craft Presets** + Custom Grid Builder
  4. SVG Wave & Section Divider Generator
  5. CSS `clamp()` Fluid Typography Calculator
  6. Cubic-Bezier Easing Studio (with live linear comparison track)
  7. JSON Formatter & JSON → TypeScript Interfaces
  8. Regex Tester (`g` / `i` / `m` flags, presets, highlights & capture groups)
  9. JWT Decoder (local base64url header/payload decode & `iat`/`exp` status)
  10. OG Image (`1200×630`) & Instant Favicon Maker
  11. **Mock & Avatars Studio** (Deterministic SVG Avatar Pack + JSON/TypeScript SaaS Mock Data with inline Data URIs)
- **37-Site Design Directory + 12h Automated Live Design Radar** — Curated directory of UI component, motion, 3D (`3dicons.co`, `Thiings`), and AI/MCP resources paired with an automated 12-hour Python aggregator (`scripts/sync_feeds.py`) pulling fresh updates into `public/live-feed.json`.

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
- **SVG, Soft 3D & Clay 3D Icons:** [`Iconify`](https://iconify.design/) (`lucide`, `tabler`, `ph`, `solar`, `heroicons`, `pixelarticons`, plus [`with icons`](https://github.com/withevergrow/withicons) `withicons-soft3d` & `withicons-clay` MIT)
- **Illustrations & 3D Objects:** [`unDraw SVG Collection`](https://github.com/balazser/undraw-svg-collection) (MIT) & [`Microsoft Fluent UI Emoji 3D`](https://github.com/microsoft/fluentui-emoji) (MIT)
- **ClosingTiles Attribution:** [`aboichuk.com`](https://aboichuk.com) (`ref ab-fbf82ebd`, MIT)

---

## License

Released under the [MIT License](LICENSE). Copyright (c) 2026 frenzyfox13 (DeveloprKit).
