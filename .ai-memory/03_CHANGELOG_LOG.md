# Changelog Log — DeveloprKit

Record every completed change here in reverse chronological order (newest entries at the top). Always verify today's date before adding a new entry.

---

## [2026-12-08]
### Added & Verified — Launch Prep
- Updated GitHub repository URLs to `https://github.com/frenzyfox13/developrkit` in [src/components/Navbar.jsx](file:///d:/projects/developrkit/src/components/Navbar.jsx), [src/components/SponsorStrip.jsx](file:///d:/projects/developrkit/src/components/SponsorStrip.jsx), [scripts/sync_feeds.py](file:///d:/projects/developrkit/scripts/sync_feeds.py), and [.ai-memory/01_ARCHITECTURE.md](file:///d:/projects/developrkit/.ai-memory/01_ARCHITECTURE.md).
- Updated [.gitignore](file:///d:/projects/developrkit/.gitignore) to ignore `.env`, `.env.*`, and `.ai-memory/backups/` alongside `node_modules/` and `dist/`.
- Created MIT [LICENSE](file:///d:/projects/developrkit/LICENSE) (`Copyright (c) 2026 frenzyfox13 (DeveloprKit)`).
- Created [README.md](file:///d:/projects/developrkit/README.md) covering all 6 browser-only galleries, local setup, sponsorship details, and open-source credits (`nice-color-palettes`, `hasinhayder/google-fonts`, `@iconify-json/lucide`).
- Ran `npm run build` — production Vite bundle succeeded with zero errors (`2224 modules transformed`, built in `6.25s`).

### Added — Chunk 6 (Automated Multi-Site Live Radar + GitHub Action)
- Backed up [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx) to `.ai-memory/backups/App.jsx.chunk6-pre.2026-12-08.bak` before editing.
- Created [scripts/sync_feeds.py](file:///d:/projects/developrkit/scripts/sync_feeds.py) using only Python standard library (`urllib`, `json`, `xml.etree.ElementTree`, `datetime`) to fetch, normalize, strip HTML, deduplicate, and sort items from Codrops, CSS-Tricks, Smashing Magazine, Product Hunt, DEV.to, Hacker News Show HN, and GitHub Tailwind UI repos.
- Ran `python scripts/sync_feeds.py` and generated [public/live-feed.json](file:///d:/projects/developrkit/public/live-feed.json) with 100 live items across all 7 sources.
- Created [.github/workflows/sync-feeds.yml](file:///d:/projects/developrkit/.github/workflows/sync-feeds.yml) to refresh `public/live-feed.json` every 12 hours (`0 */12 * * *`) or on `workflow_dispatch`.
- Created [src/galleries/LiveRadarGallery.jsx](file:///d:/projects/developrkit/src/galleries/LiveRadarGallery.jsx) and wired it into the `Live Radar` tab in [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx).

### Added — Chunk 5 (UI Blocks & Full Themes / DESIGN.md Galleries)
- Backed up [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx) to `.ai-memory/backups/App.jsx.chunk5-pre.2026-12-08.bak` before editing.
- Created [src/data/uiBlocks.js](file:///d:/projects/developrkit/src/data/uiBlocks.js) and [src/galleries/UiBlocksGallery.jsx](file:///d:/projects/developrkit/src/galleries/UiBlocksGallery.jsx) with 12 Tailwind HTML UI blocks across `All`, `Hero & CTA`, `Cards & Bento`, `Navigation`, and `Micro-UI`, per-card `Preview / Code` toggle, `Copy HTML`, and `Copy AI Prompt`.
- Created [src/data/themes.js](file:///d:/projects/developrkit/src/data/themes.js) and [src/galleries/FullThemesGallery.jsx](file:///d:/projects/developrkit/src/galleries/FullThemesGallery.jsx) with 8 complete starter design systems (`Linear Dark`, `Vercel Monochrome`, `Stripe Clean`, `Warm Notion`, `Gumroad Brutalist`, `Editorial Serif`, `Fintech Emerald`, `Soft Pastel SaaS`), realistic mini landing-page previews, `Copy DESIGN.md`, and `Download .md`.
- Wired `UiBlocksGallery` into `UI Blocks` and `FullThemesGallery` into `Full Themes` in [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx).

### Added — Chunk 4 (SVG Icons Gallery)
- Backed up [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx) to `.ai-memory/backups/App.jsx.chunk4-pre.2026-12-08.bak` before editing.
- Created [src/galleries/SvgIconsGallery.jsx](file:///d:/projects/developrkit/src/galleries/SvgIconsGallery.jsx) fetching 1,500+ ISC Lucide icons from `@iconify-json/lucide/icons.json` with in-memory caching across tab switches.
- Added instant search, 8 category keyword pills (`All`, `Arrows`, `Files`, `UI`, `Media`, `Code`, `Users`, `Commerce`), live Preview Size (`20px`/`24px`/`32px`) and Stroke Width (`1.5`/`2`/`2.5`) controls, 96-icon `Load More` pagination, click-to-copy `<svg>`, React `JSX` micro-button, and `<name>.svg` file download.
- Wired `SvgIconsGallery` into the `SVG Icons` tab inside [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx).

### Added — Chunk 3 (Font Pairings Gallery)
- Backed up [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx) to `.ai-memory/backups/App.jsx.chunk3-pre.2026-12-08.bak` before editing.
- Created [src/galleries/FontPairingsGallery.jsx](file:///d:/projects/developrkit/src/galleries/FontPairingsGallery.jsx) with 16 curated starter font pairings across `SaaS`, `Editorial`, `Minimal`, `Bold`, and `Mono` vibes.
- Added live fetching + `sessionStorage` caching of the 4 MIT Google Fonts category manifests (`serif`, `sans-serif`, `display`, `monospace`) powering a `Shuffle 12 New Pairings` generator.
- Added deduplicated dynamic `<link>` injection into `document.head`, search by font/vibe, vibe filter pills, live custom `Preview Text` testing across all cards, `Copy CSS + Link`, and `Copy AI Prompt`.
- Wired `FontPairingsGallery` into the `Font Pairings` tab inside [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx).

### Added — Chunk 2 (Color Palettes Gallery)
- Backed up [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx) to `.ai-memory/backups/App.jsx.2026-12-08.bak` before editing.
- Created [src/galleries/ColorPalettesGallery.jsx](file:///d:/projects/developrkit/src/galleries/ColorPalettesGallery.jsx) with 12 curated SaaS/Editorial starter palettes + 1,000 MIT palettes from `nice-color-palettes@4.0.0` cached in `sessionStorage`.
- Added search by palette name or `#HEX`, automatic luminance/RGB classification (`All`, `Curated Pro`, `Dark`, `Light`, `Warm`, `Cool`), `UI Preview` vs `Swatches` toggle, one-click swatch `#HEX` copy, `Copy CSS`, `Copy AI Prompt`, and 36-item `Load More` pagination.
- Wired `ColorPalettesGallery` into the `Color Palettes` tab inside [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx).

### Added — Chunk 1 (App Shell, Navbar, Ctrl+K Search & Sponsor Strip)
- Initialized Vite (`^8.4.2`), React (`^19.3.1`), Tailwind CSS v3 (`^3.4.19`), and `lucide-react` (`^1.89.0`) in `d:\projects\developrkit`.
- Configured [tailwind.config.js](file:///d:/projects/developrkit/tailwind.config.js) with `darkMode: 'class'` and `Inter` / `JetBrains Mono` font families loaded via [index.html](file:///d:/projects/developrkit/index.html) (plus early `localStorage` dark-mode sync).
- Created [src/data/tabs.js](file:///d:/projects/developrkit/src/data/tabs.js) as a single shared registry for all 6 resource tabs (`Color Palettes`, `Font Pairings`, `SVG Icons`, `UI Blocks`, `Full Themes`, `Live Radar`).
- Created [src/components/Navbar.jsx](file:///d:/projects/developrkit/src/components/Navbar.jsx), [src/components/SponsorStrip.jsx](file:///d:/projects/developrkit/src/components/SponsorStrip.jsx), [src/components/CommandSearch.jsx](file:///d:/projects/developrkit/src/components/CommandSearch.jsx), [src/components/Toast.jsx](file:///d:/projects/developrkit/src/components/Toast.jsx), and [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx).

### Added — Step 1 (Governance & Memory System)
- Initialized root `GEMINI.md` and the `.ai-memory/` governance structure for **DeveloprKit** inside `d:\projects\developrkit`.
- Created `00_MASTER_RULES.md`, `01_ARCHITECTURE.md`, `02_FEATURES_STATE.md`, `03_CHANGELOG_LOG.md`, `04_KNOWN_ISSUES.md`, `05_RESEARCH.md`, and an empty `.ai-memory/backups/` folder.

