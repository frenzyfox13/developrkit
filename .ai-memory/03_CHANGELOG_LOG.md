# Changelog Log — DeveloprKit

Record every completed change here in reverse chronological order (newest entries at the top). Always verify today's date before adding a new entry.

---

## [2026-12-09]
### Added — Native Sponsor Card Inside Color Palettes Grid (`ColorPalettesGallery.jsx`)
- Embedded `<NativeSponsorCard variant="directory" />` at slot `#6` inside [src/galleries/ColorPalettesGallery.jsx](file:///d:/projects/developrkit/src/galleries/ColorPalettesGallery.jsx) (when showing `>= 6` palettes) and passed `onOpenSponsor` from [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx) so the warm yellow/amber **EveryToolHub** `AD` card also appears naturally on the default landing tab.

### Added — Real Session-Guarded Hero Visit Counter Pill (`App.jsx`)
- Added `sessionStorage`-guarded visit counting via **Abacus** (`https://abacus.jasoncameron.dev/hit/developrkit-app/visits` once per session, `/get/` on reloads) inside [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx), rendering a crisp `Eye` + `tabular-nums` views pill right next to the Hero badge strip with silent fallback when offline or blocked.

### Updated — Warm Yellow/Amber AD Highlight & EveryToolHub Branded Cards (`NativeSponsorCard.jsx` / `SponsorStrip.jsx`)
- Activated **EveryToolHub** (`https://everytoolhub.netlify.app`) inside [src/data/sponsors.js](file:///d:/projects/developrkit/src/data/sponsors.js) for both `SPONSOR_SLOTS[0]` and `IN_GRID_SPONSOR` with `logoUrl` favicon + `#4F46E5` fallback accent, and replaced placeholder `"Your Brand Here"` copy with `"Headline Sponsor Slot"`.
- Styled both [src/components/NativeSponsorCard.jsx](file:///d:/projects/developrkit/src/components/NativeSponsorCard.jsx) and active Bento tiles in [src/components/SponsorStrip.jsx](file:///d:/projects/developrkit/src/components/SponsorStrip.jsx) with warm yellow/amber highlight borders & soft cream/amber tint (matching EveryIcon's `AD` tile with top-left `AD` pill, top-right `↗`, centered white rounded icon box, bold title & 1-line description).

### Added — Shareable Starter Kit Links (`?kit=`) & 1-Line Terminal Bootstrapper
- Added UTF-8 safe base64url encode/decode helpers and `?kit=` URL hydration in [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx): on mount, detects `?kit=`, dynamically loads matching theme (`themes.js`), font pairing (`FontPairingsGallery.jsx`), palette, and AI skills (`agentSkills.js`), hydrates `starterKit`, opens `StarterKitDrawer` automatically, fires `"Loaded shared Starter Kit!"`, and exposes `getShareableKitUrl()`.
- Updated [src/components/StarterKitDrawer.jsx](file:///d:/projects/developrkit/src/components/StarterKitDrawer.jsx) with a **Copy Share Link (`?kit=`)** button plus a **Copy Terminal Bootstrapper** control (with `.cursor/skills` | `.agent/skills` | `.claude/skills` target selector) generating a one-paste heredoc command to create `DESIGN.md`, `tokens.css`, and pinned `SKILL.md` files.
- Verified with `npm run build`: `2237` modules transformed cleanly with zero errors or warnings (`dist/assets/index-WysgCiq_.js` at `317.58 kB`, built in `3.10s`).

### Added — OG Image (1200×630) & Favicon Maker (`Tools` Tab — Tool 10)
- Built lazy-loaded [src/components/tools/OgFaviconMaker.jsx](file:///d:/projects/developrkit/src/components/tools/OgFaviconMaker.jsx) and wired it into [src/galleries/ToolsGallery.jsx](file:///d:/projects/developrkit/src/galleries/ToolsGallery.jsx) (`10` browser-local utilities total):
  - **Mode A (`1200×630` OG Image Maker):** Renders live on an HTML5 `<canvas>` at `1200×630` with Title, Tagline, Badge/Domain pill, Mark/Emoji, 5 presets (*Dark Grid*, *Indigo Aurora*, *Warm Paper*, *Emerald Glow*, *Minimal Slate*), custom accent color picker, `Left | Centered` alignment toggle, **Download PNG (1200×630)**, and **Copy `<meta>` Tags**.
  - **Mode B (Instant Favicon Maker):** Configures 1–2 letters or emoji, background & text colors, `Square | Rounded | Circle` corner radius, live simulated browser tab + `16×16`, `32×32`, and `64×64` previews, **Download `.svg`**, **Download `32px` PNG**, and **Copy `<link>` HTML**.
- Updated [src/components/CommandSearch.jsx](file:///d:/projects/developrkit/src/components/CommandSearch.jsx) and [src/data/tabs.js](file:///d:/projects/developrkit/src/data/tabs.js) so searching `"og"`, `"opengraph"`, `"social"`, or `"favicon"` jumps straight to the `Tools` tab and selects the matching mode.
- Verified with `npm run build`: `2237` modules transformed cleanly with zero errors or warnings (`dist/assets/OgFaviconMaker-CL-DqFvl.js` at `24.27 kB` and `dist/assets/index-C_MfCFm2.js` at `311.29 kB`, built in `5.65s`).

### Added — Live GitHub Star Counter Badge (`Navbar.jsx`)
- Added a `sessionStorage`-cached (15-minute TTL) fetch against `https://api.github.com/repos/frenzyfox13/developrkit` in [src/components/Navbar.jsx](file:///d:/projects/developrkit/src/components/Navbar.jsx) to display the live `stargazers_count` badge right beside `Star` (`★ Star 1`), gracefully falling back to plain `Star` if offline or rate-limited.

### Fixed — Mobile Icon Color & Size Filters Popover Cutoff (`SvgIconsGallery.jsx`)
- Updated the **Preview & Export Settings** popover in [src/galleries/SvgIconsGallery.jsx](file:///d:/projects/developrkit/src/galleries/SvgIconsGallery.jsx) to render as a responsive bottom sheet on mobile (`fixed inset-x-4 bottom-4 z-50`) with a subtle tap-to-close backdrop and `×` close button while preserving the `right-0` anchored popover on tablet/desktop (`sm:` and above), preventing left-edge viewport clipping on narrow phones.

### Updated — `README.md` for DeveloprKit v1.1 Launch
- Rewrote [README.md](file:///d:/projects/developrkit/README.md) with top **Live Demo**, **`llms.txt`**, and **Buy Me a Coffee** links, the full v1.1 feature summary (1,000+ Color Palettes, Font Pairings, 30,000+ Iconify Icons & SVGL Brand Logos, 18 Tailwind UI Blocks, 18 Starter Themes, 10 AI Skills + CLI installer, My Starter Kit drawer, 9 Browser-Local Tools, 35-Site Directory, and 12h Live Design Radar), local setup instructions, [CONTRIBUTING.md](file:///d:/projects/developrkit/CONTRIBUTING.md) link, Sponsor/Support info, and Open-Source Credits.

### Added — GitHub `FUNDING.yml`, Navbar Support Link & 45s Support Reminder Card
- Created [.github/FUNDING.yml](file:///d:/projects/developrkit/.github/FUNDING.yml) (`buy_me_a_coffee: keval13`) to enable the native GitHub Sponsor button.
- Exported `SUPPORT_LINKS` (`https://buymeacoffee.com/keval13` and `https://github.com/frenzyfox13/developrkit`) from [src/data/sponsors.js](file:///d:/projects/developrkit/src/data/sponsors.js).
- Added a compact single-line **Support** button (`h-9 whitespace-nowrap shrink-0`) in [src/components/Navbar.jsx](file:///d:/projects/developrkit/src/components/Navbar.jsx) linking directly to Buy Me a Coffee.
- Built [src/components/SupportToast.jsx](file:///d:/projects/developrkit/src/components/SupportToast.jsx) and mounted it in [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx): appears smoothly in the bottom-right corner after 45 seconds (unless dismissed via `developrkit_support_dismissed` in `localStorage`) with **Buy me a coffee**, **Star on GitHub**, **Maybe later**, and `×` dismiss actions.
- Verified with `npm run build`: `2236` modules transformed cleanly with zero errors or warnings (`dist/assets/index-DQzufoMX.js` at `310.25 kB`, built in `4.91s`).

### Added — Contributing Guide, Issue Template & "Submit Resource" Buttons
- Created [CONTRIBUTING.md](file:///d:/projects/developrkit/CONTRIBUTING.md) establishing the **"Open for Data, Protected Core"** policy (PRs welcome for `directorySites.js`, `themes.js`, `uiBlocks.js`, and `agentSkills.js` under zero-dependency/HTTPS/build-passing rules; core `App.jsx`, `Tools`, and sponsor files maintained by `@frenzyfox13`).
- Created [.github/ISSUE_TEMPLATE/submit-resource.md](file:///d:/projects/developrkit/.github/ISSUE_TEMPLATE/submit-resource.md) with frontmatter (`name: Submit a Resource`, `labels: resource-submission`) and structured fields for URL, Category, Pricing, and 1-line summary.
- Added crisp single-line **"Submit Resource ↗"** links pointing to the issue template in [src/galleries/DirectoryGallery.jsx](file:///d:/projects/developrkit/src/galleries/DirectoryGallery.jsx) and [src/galleries/AgentSkillsGallery.jsx](file:///d:/projects/developrkit/src/galleries/AgentSkillsGallery.jsx).
- Verified with `npm run build`: `2235` modules transformed cleanly with zero errors or warnings (`dist/assets/index-DyI8eA6s.js` at `306.51 kB`, `dist/assets/DirectoryGallery-BHB6RckC.js` at `9.52 kB`, `dist/assets/AgentSkillsGallery-H8acDTaZ.js` at `16.70 kB`, built in `16.92s`).

### Added — Sponsor System Upgrade (JellyKit Bento + EveryIcon In-Grid AD Card)
- Created [src/data/sponsors.js](file:///d:/projects/developrkit/src/data/sponsors.js) as the single source of truth exporting `SPONSOR_CONTACT`, `HEADLINE_SPONSOR`, 4 `SPONSOR_SLOTS`, `IN_GRID_SPONSOR`, and `SPONSOR_PLACEMENTS`.
- Upgraded [src/components/SponsorStrip.jsx](file:///d:/projects/developrkit/src/components/SponsorStrip.jsx) with a compact, collapsible Bento sponsor strip (**Headline "Powered by"** spotlight + **Hide/Show** toggle + **Book a Sponsor Slot**, 4-column desktop / 2-column mobile bento mini-tiles, and a dashed amber `"+ Your product here · From $29/mo"` CTA tile) plus an updated modal showcasing all 3 placements with **DM on X (@frenzyfox13)** and **Copy Sponsor Email** (`hello@developrkit.dev`).
- Created [src/components/NativeSponsorCard.jsx](file:///d:/projects/developrkit/src/components/NativeSponsorCard.jsx) with `icon` and `directory` variants featuring a top-left amber `AD` badge and warm dashed styling, embedded at position `#8` inside [src/galleries/SvgIconsGallery.jsx](file:///d:/projects/developrkit/src/galleries/SvgIconsGallery.jsx) and position `#6` (when showing `>= 6` items) inside [src/galleries/DirectoryGallery.jsx](file:///d:/projects/developrkit/src/galleries/DirectoryGallery.jsx), wired through [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx).
- Verified with `npm run build`: `2235` modules transformed cleanly with zero errors or warnings (`dist/assets/index-D42GXKub.js` at `306.51 kB`, `dist/assets/NativeSponsorCard-DZ87C9Up.js` at `4.07 kB`, built in `56.52s`).

### Fixed & Standardized — Uniform Button Heights & Single-Line Navbar (`Rule 15`)
- Updated [src/components/Navbar.jsx](file:///d:/projects/developrkit/src/components/Navbar.jsx) so **AI Skills**, **Starter Kit**, **Tools**, **Directory**, **llms.txt**, **Star**, and **Sponsor** all enforce `whitespace-nowrap shrink-0` at fixed `h-9`, with a flexible center search input (`min-w-0 flex-1 max-w-[200px] xl:max-w-[240px]`) so header buttons never squeeze onto 2 lines.
- Updated [src/galleries/AgentSkillsGallery.jsx](file:///d:/projects/developrkit/src/galleries/AgentSkillsGallery.jsx) to move the category pill and **+ Kit** toggle onto a clean top metadata row above the skill slug (keeping longer slugs like `micro-interaction-polish` unclipped) and switched the card footer to a crisp 2×2 equal-width `h-8 whitespace-nowrap` action grid (**Copy SKILL.md**, **Copy CLI**, **Inspect**, **Download**).
- Added **Rule 15 — Uniform Single-Line Buttons & Card Action Bars** to [.ai-memory/00_MASTER_RULES.md](file:///d:/projects/developrkit/.ai-memory/00_MASTER_RULES.md) to keep future components immune to uneven button heights and text wrapping.

### Added — AI Skills Starter Kit Integration & 1-Click CLI Installer
- Extended `starterKit` state in [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx) with `skills: []` persisted in `localStorage` (`developrkit_starter_kit`), added `toggleKitSkill(skill)` (and preserved theme `skillMd` when pinning themes), included pinned skills in `kitCount`, and wired props to `AgentSkillsGallery` and `StarterKitDrawer`.
- Updated [src/galleries/AgentSkillsGallery.jsx](file:///d:/projects/developrkit/src/galleries/AgentSkillsGallery.jsx) with **"+ Kit"** / **"In Kit"** pin toggles on every skill card and inspect modal, plus a **CLI target** selector (`.cursor/skills/`, `.claude/skills/`, `.agent/skills/`) and **Copy CLI** button copying a ready-to-run `mkdir -p <dir>/<id> && cat << 'EOF' > <dir>/<id>/SKILL.md ... EOF` command.
- Upgraded [src/components/StarterKitDrawer.jsx](file:///d:/projects/developrkit/src/components/StarterKitDrawer.jsx) to show **Pinned AI Skills** with individual `×` remove buttons, include combined skill rules inside **Copy AI Build Prompt**, and expose **Copy `SKILL.md`** / **Download `SKILL.md`** actions whenever 1+ skills or a theme is pinned.
- Verified with `npm run build`: `2233` modules transformed cleanly with zero errors or warnings (`dist/assets/index-BTLIlMvq.js` at `301.80 kB`, `dist/assets/AgentSkillsGallery-BIhPpI3T.js` at `15.38 kB`, built in `7.90s`).

### Added — AI Skills Tab (`?tab=skills` — Ready-Made Frontend & UI `SKILL.md` Library)
- Created [src/data/agentSkills.js](file:///d:/projects/developrkit/src/data/agentSkills.js) exporting `EXTERNAL_SKILL_DIRS` (5 verified open-source skill hubs: Anthropic Frontend Design Skill, MengTo Web & Tailwind Skills, UI/UX Pro Max Design System Skill, VoltAgent Awesome Agent Skills, and The Agent Skills Directory) plus 10 curated `AGENT_SKILLS` (`anti-slop-frontend`, `tailwind-composition`, `bento-saas-layout`, `dark-mode-tokens`, `accessible-forms-ux`, `micro-interaction-polish`, `landing-page-conversion`, `responsive-mobile-audit`, `svg-icon-consistency`, and `design-system-enforcer`) across 4 categories with valid YAML frontmatter and concrete rules.
- Built [src/galleries/AgentSkillsGallery.jsx](file:///d:/projects/developrkit/src/galleries/AgentSkillsGallery.jsx) featuring clickable `Open ↗` external directory chips, instant search synced with `Ctrl+K`, category filter pills, compatibility badges (`Cursor`, `Claude Code`, `Antigravity`, `Codex`), **Inspect** modal with syntax-clean `SKILL.md` preview, **Copy `SKILL.md`**, and **Download `SKILL.md`**.
- Wired the `AI Skills` tab (`Bot` icon, `?tab=skills`) into [src/data/tabs.js](file:///d:/projects/developrkit/src/data/tabs.js), [src/components/Navbar.jsx](file:///d:/projects/developrkit/src/components/Navbar.jsx), [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx), [src/components/CommandSearch.jsx](file:///d:/projects/developrkit/src/components/CommandSearch.jsx), and [public/llms.txt](file:///d:/projects/developrkit/public/llms.txt).
- Also code-split secondary galleries and `CommandSearch` via `React.lazy` in [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx) so initial load stays ultra-fast with zero Vite bundle warnings.
- Verified with `npm run build`: `2233` modules transformed cleanly with zero errors or warnings (`dist/assets/index-B71rjbss.js` at `296.87 kB`, `dist/assets/AgentSkillsGallery-AKi41_nw.js` at `12.05 kB`, built in `5.13s`).

### Added — 5 Browser-Local Frontend & Dev Utilities (`Tools` Tab)
- Extracted Tools 5–9 cleanly into [src/components/tools/DevUtilities.jsx](file:///d:/projects/developrkit/src/components/tools/DevUtilities.jsx) (lazy-loaded inside [src/galleries/ToolsGallery.jsx](file:///d:/projects/developrkit/src/galleries/ToolsGallery.jsx) for fast initial bundle loading):
  - **CSS `clamp()` Fluid Calculator:** Min/max size & viewport inputs plus root font size, Mobile (`375px`) / Tablet (`768px`) / Desktop (`1440px`) / Live Window preview bar, sample text rendered at the live clamped size, **Copy CSS `clamp(...)`**, and **Copy Tailwind `text-[clamp(...)]`**.
  - **Cubic-Bezier Easing Studio:** Interactive draggable curve SVG + `x1, y1, x2, y2` sliders + 6 presets (*Ease Out Expo*, *Spring Bounce*, *Smooth Material*, *Snappy UI*, *Ease In Out*, *Linear*), **Play / Loop** side-by-side slide & scale comparison against `linear`, plus **Copy CSS Timing** and **Copy Tailwind Class**.
  - **JSON Formatter & JSON -> TypeScript:** **Format (2 spaces)**, **Minify**, **Sort Keys**, and **To TypeScript** recursive `interface Root { ... }` generation with inline syntax error reporting and **Copy Output**.
  - **Regex Tester:** Pattern input with `g` / `i` / `m` flag toggles, 6 quick-fill presets (*Email*, *URL*, *Hex Color*, *Slug*, *IPv4*, *ISO Date*), live highlighted match preview, match counter, and extracted capture groups list.
  - **JWT Decoder:** 100% browser-local base64url header/payload decoding (zero network requests), human-readable `iat` / `exp` timestamps with **Active / Expired** badge, and a 1-click **Load Sample JWT** button.
- Updated [src/components/CommandSearch.jsx](file:///d:/projects/developrkit/src/components/CommandSearch.jsx) and [src/data/tabs.js](file:///d:/projects/developrkit/src/data/tabs.js) so searching `"clamp"`, `"bezier"`, `"easing"`, `"json"`, `"typescript"`, `"regex"`, or `"jwt"` jumps straight to the `Tools` tab and selects the matching utility.
- Verified with `npm run build`: `2231` modules transformed cleanly with zero errors or chunk warnings (`dist/assets/DevUtilities-BqvUK09Q.js` at `44.41 kB` and `dist/assets/index-Bn6RL80t.js` at `497.21 kB`, built in `6.33s`).

### Added — SVG Backgrounds, Mesh Gradients & Wave Dividers
- Expanded [src/galleries/ToolsGallery.jsx](file:///d:/projects/developrkit/src/galleries/ToolsGallery.jsx) with two new zero-dependency sub-tools alongside the Shade Generator and Contrast Checker:
  - **Mesh Gradient & Pattern Studio:** Mode A (**Mesh Gradient + Noise**) with 4 radial color stops, base background picker, blur/spread slider, optional SVG grain/noise overlay toggle, 5 presets (*Aurora*, *Midnight Indigo*, *Warm Peach*, *Emerald Glow*, *Sunset*), and Randomize; Mode B (**CSS Grid & Dot Patterns**) with Dot Matrix, Square Grid, Radial Fade Grid, and Diagonal Lines plus color, background, `12px–48px` spacing, and opacity controls; includes a live interactive preview canvas with a **Fullscreen Hero Preview** modal, **Copy CSS**, **Copy Tailwind JSX**, and **Download `.svg`**.
  - **SVG Wave & Section Divider Generator:** Controls for wave/background colors, `1–3` layers, complexity/peaks, height/amplitude, flip top/bottom, and smooth cubic-bezier **Randomize Wave** path generation, plus live section preview, **Copy SVG**, **Copy React JSX**, and **Download `.svg`**.
- Updated [src/components/CommandSearch.jsx](file:///d:/projects/developrkit/src/components/CommandSearch.jsx) and [src/data/tabs.js](file:///d:/projects/developrkit/src/data/tabs.js) so searching `"mesh"`, `"gradient"`, `"pattern"`, `"wave"`, `"shade"`, or `"contrast"` jumps directly to the `Tools` tab and selects the matching studio.
- Verified with `npm run build`: `2229` modules transformed cleanly (`dist/assets/index-DM-5sVEL.js`, built in `5.65s`).

### Added — Interactive Color & Theme Studio (`Tools` Tab + Live Theme Customizer)
- Created [src/galleries/ToolsGallery.jsx](file:///d:/projects/developrkit/src/galleries/ToolsGallery.jsx) using pure client-side sRGB / OKLab / OKLCH / HSL / WCAG 2.1 math with zero extra npm dependencies:
  - **Tailwind 50–950 Shade Generator:** Color picker, HEX input, 6 presets, Randomize, 11 perceptual swatches (`50`–`950`) with HEX/HSL/OKLCH and click-to-copy, plus **Copy CSS Vars**, **Copy Tailwind Config**, and **Copy OKLCH Vars**.
  - **WCAG 2.1 Contrast Checker:** Foreground/Background pickers, **Swap Colors**, exact ratio + Pass/Fail badges (`AA Normal`, `AA Large`, `AAA Normal`, `AAA Large`), live UI preview card, and **Auto-Fix Contrast (AA)**.
- Upgraded [src/galleries/FullThemesGallery.jsx](file:///d:/projects/developrkit/src/galleries/FullThemesGallery.jsx) inspect modal with an **Edit Colors & Radius** panel (`Primary`, `Accent`, `Background`, `Surface`, `0px–24px` slider, **Reset**), live preview, real-time `DESIGN.md` / `SKILL.md` / `CSS Vars` generation, and **Pin Theme to Starter Kit**.
- Wired the `Tools` tab (`Wrench` icon) into [src/data/tabs.js](file:///d:/projects/developrkit/src/data/tabs.js), [src/components/Navbar.jsx](file:///d:/projects/developrkit/src/components/Navbar.jsx), [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx), and [src/components/CommandSearch.jsx](file:///d:/projects/developrkit/src/components/CommandSearch.jsx).
- Verified `npm run build` passes cleanly (`2229` modules transformed, built in `10.50s`).

### Updated — Backup Rule Refinement (`00_MASTER_RULES.md`)
- Updated Rule 9 in [.ai-memory/00_MASTER_RULES.md](file:///d:/projects/developrkit/.ai-memory/00_MASTER_RULES.md) so `.ai-memory/backups/` is used ONLY before major refactors or risky destructive edits (max 2–3/day), skipping routine feature chunks since Git already tracks history, while keeping mandatory write-backs to `02_FEATURES_STATE.md` and `03_CHANGELOG_LOG.md`.

### Added — "My Starter Kit" Drawer & Unified Exporter
- Backed up [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx), [src/components/Navbar.jsx](file:///d:/projects/developrkit/src/components/Navbar.jsx), [src/galleries/ColorPalettesGallery.jsx](file:///d:/projects/developrkit/src/galleries/ColorPalettesGallery.jsx), [src/galleries/FontPairingsGallery.jsx](file:///d:/projects/developrkit/src/galleries/FontPairingsGallery.jsx), [src/galleries/FullThemesGallery.jsx](file:///d:/projects/developrkit/src/galleries/FullThemesGallery.jsx), and [src/galleries/SvgIconsGallery.jsx](file:///d:/projects/developrkit/src/galleries/SvgIconsGallery.jsx) into `.ai-memory/backups/`.
- Added `starterKit` state (`developrkit_starter_kit` in `localStorage`) and `pinTheme`, `pinPalette`, `pinFont`, `toggleKitIcon` (cap 24), and `clearKit` actions in [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx).
- Added quick **+ Kit** / **In Kit** pin buttons to cards in [ColorPalettesGallery.jsx](file:///d:/projects/developrkit/src/galleries/ColorPalettesGallery.jsx), [FontPairingsGallery.jsx](file:///d:/projects/developrkit/src/galleries/FontPairingsGallery.jsx), [FullThemesGallery.jsx](file:///d:/projects/developrkit/src/galleries/FullThemesGallery.jsx), and [SvgIconsGallery.jsx](file:///d:/projects/developrkit/src/galleries/SvgIconsGallery.jsx) (both hover button and Inspect modal).
- Created [src/components/StarterKitDrawer.jsx](file:///d:/projects/developrkit/src/components/StarterKitDrawer.jsx) and added a **Starter Kit** button with live item count badge in [src/components/Navbar.jsx](file:///d:/projects/developrkit/src/components/Navbar.jsx), supporting combined **Copy / Download `DESIGN.md`**, **Copy / Download `tokens.css`**, and **Copy AI Build Prompt**.
- Verified `npm run build` passes cleanly (`2228` modules transformed, built in `4.31s`).

### Added — Quick Polish Pack (`?tab=` Sync, Unified `Ctrl+K`, `llms.txt`, Favicon & OG)
- Backed up [index.html](file:///d:/projects/developrkit/index.html), [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx), [src/components/CommandSearch.jsx](file:///d:/projects/developrkit/src/components/CommandSearch.jsx), and [public/llms.txt](file:///d:/projects/developrkit/public/llms.txt) into `.ai-memory/backups/`.
- Added `?tab=<id>` URL query parameter initialization and `window.history.replaceState` synchronization in [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx).
- Exported `CURATED_PALETTES` from [src/galleries/ColorPalettesGallery.jsx](file:///d:/projects/developrkit/src/galleries/ColorPalettesGallery.jsx) and `STARTER_PAIRINGS` from [src/galleries/FontPairingsGallery.jsx](file:///d:/projects/developrkit/src/galleries/FontPairingsGallery.jsx), and wired `initialSearchSeed` into `ColorPalettesGallery`, `FontPairingsGallery`, `UiBlocksGallery`, and `FullThemesGallery`.
- Upgraded [src/components/CommandSearch.jsx](file:///d:/projects/developrkit/src/components/CommandSearch.jsx) (`Ctrl+K` / `⌘K`) to search all 18 Full Themes, 18 UI Blocks, 16 Font Pairings, 12 Curated Palettes, and 35 Directory Sites with colored category pills (`Theme`, `UI Block`, `Font`, `Palette`, `Directory`).
- Synced [public/llms.txt](file:///d:/projects/developrkit/public/llms.txt) with all 18 themes, 35 directory sites, 6 Iconify packs + SVGL, and `?tab=<id>` deep-links.
- Created [public/favicon.svg](file:///d:/projects/developrkit/public/favicon.svg) and added favicon, Open Graph, and Twitter Card meta tags to [index.html](file:///d:/projects/developrkit/index.html).
- Verified `npm run build` passes cleanly (`2227` modules transformed, built in `13.63s`).

### Added — Themes Expansion (18 Starter Design Systems)
- Rotated `.ai-memory/backups/` (keeping 3 max) with backups of [src/data/themes.js](file:///d:/projects/developrkit/src/data/themes.js) and [src/galleries/FullThemesGallery.jsx](file:///d:/projects/developrkit/src/galleries/FullThemesGallery.jsx).
- Expanded [src/data/themes.js](file:///d:/projects/developrkit/src/data/themes.js) from 8 to 18 complete design systems grouped across `SaaS & Tech`, `AI & Productivity`, `Editorial & Luxury`, and `Indie & Bold`, each with `colors`, `fonts`, `radius`, `cssVars`, `designMd`, and `skillMd`.
- Upgraded [src/galleries/FullThemesGallery.jsx](file:///d:/projects/developrkit/src/galleries/FullThemesGallery.jsx) with category filter pills, `Light / Dark` mode filter, live mini-UI previews, 3 one-click card actions (**Copy `DESIGN.md`**, **Copy `SKILL.md`**, **Copy CSS Vars**), and an Inspect modal (`DESIGN.md | SKILL.md | CSS Vars` + **Download `.md`**).
- Verified `npm run build` passes with zero errors (`2227` modules transformed, built in `5.95s`).

### Added — Chunk 9 (AI Agent Ready: llms.txt + SKILL.md + Footer & CTA Blocks)
- Rotated `.ai-memory/backups/` keeping 3 pre-Chunk-9 snapshots (`App.jsx.chunk9-pre.2026-12-09.bak`, `Navbar.jsx.chunk9-pre.2026-12-09.bak`, `FullThemesGallery.jsx.chunk9-pre.2026-12-09.bak`).
- Created [public/llms.txt](file:///d:/projects/developrkit/public/llms.txt) documenting DeveloprKit's 7 resource categories, direct CDN/JSON endpoints, and an example AI IDE prompt.
- Created [src/components/AiDocsModal.jsx](file:///d:/projects/developrkit/src/components/AiDocsModal.jsx) and wired a `</> llms.txt` button into [src/components/Navbar.jsx](file:///d:/projects/developrkit/src/components/Navbar.jsx) and [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx) with one-click **Copy `llms.txt` Content** and **Copy AI IDE Prompt**.
- Added `skillMd` Agent Skill generation (`buildSkillMarkdown`) to every theme in [src/data/themes.js](file:///d:/projects/developrkit/src/data/themes.js), plus **Copy `SKILL.md`**, **Download `SKILL.md`**, and a `DESIGN.md | SKILL.md` Docs modal toggle in [src/galleries/FullThemesGallery.jsx](file:///d:/projects/developrkit/src/galleries/FullThemesGallery.jsx).
- Expanded [src/data/uiBlocks.js](file:///d:/projects/developrkit/src/data/uiBlocks.js) with 6 new Tailwind v3 blocks (3 under `Footers` and 3 under `CTA & Pricing`, 18 blocks total) and updated `UI_BLOCK_CATEGORIES`.
- Verified `npm run build` passes with zero errors (`2227` modules transformed, built in `6.49s`).

### Updated — Backup Retention Policy & Cleanup
- Pruned 7 older backup files from `.ai-memory/backups/`, keeping only the 3 most recent safety snapshots (`App.jsx.chunk7-pre.2026-12-09.bak`, `CommandSearch.jsx.chunk7-pre.2026-12-09.bak`, `SvgIconsGallery.jsx.chunk8-pre.2026-12-09.bak`).
- Updated Rule 9 in [.ai-memory/00_MASTER_RULES.md](file:///d:/projects/developrkit/.ai-memory/00_MASTER_RULES.md) and Section 2 in [GEMINI.md](file:///d:/projects/developrkit/GEMINI.md) to keep **2–3 recent backups max** (rotating older copies out with a clean end-of-day snapshot).

### Added — Chunk 8 (Multi-Pack Icons + SVGL Brand Logos + EveryIcon Controls)
- Backed up [src/galleries/SvgIconsGallery.jsx](file:///d:/projects/developrkit/src/galleries/SvgIconsGallery.jsx) to `.ai-memory/backups/SvgIconsGallery.jsx.chunk8-pre.2026-12-09.bak` before editing.
- Upgraded [src/galleries/SvgIconsGallery.jsx](file:///d:/projects/developrkit/src/galleries/SvgIconsGallery.jsx) with a top **UI Icons** vs **Brand Logos (SVGL)** switch and a **Favorites** filter pill persisted to `localStorage` (`developrkit_fav_icons`).
- Added 6 on-demand Iconify packs (`lucide`, `tabler`, `ph`, `solar`, `heroicons`, `pixelarticons`) cached in memory with 120-per-page `Load more` pagination.
- Added EveryIcon-style toolbar controls: Instant Click Mode (`Inspect | SVG | JSX`), grid density toggle (`S | M | L`), `Filters` popover (6 color swatches including `currentColor`, custom hex `<input type="color">`, `16px–64px` size slider, and `Reset`), hover `Copy` & `Star` buttons, and an Inspect modal (`Copy SVG`, `Copy JSX`, `.svg` download).
- Added **Brand Logos (SVGL)** mode fetching `https://api.svgl.app` with `sessionStorage` caching, search by title/category, `Copy SVG`, `Download .svg`, and graceful error fallback.
- Verified `npm run build` passes with zero errors (`2226` modules transformed, built in `6.98s`).

### Added — Chunk 7 (Directory Tab: 35 Curated Design & AI UI Sites)
- Backed up [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx), [src/components/Navbar.jsx](file:///d:/projects/developrkit/src/components/Navbar.jsx), [src/components/CommandSearch.jsx](file:///d:/projects/developrkit/src/components/CommandSearch.jsx), and [src/data/tabs.js](file:///d:/projects/developrkit/src/data/tabs.js) into `.ai-memory/backups/` before editing.
- Created [src/data/directorySites.js](file:///d:/projects/developrkit/src/data/directorySites.js) exporting `DIRECTORY_CATEGORIES` and `DIRECTORY_SITES` with 35 curated sites across `UI Components & Motion`, `Icons, Fonts & Logos`, `UI Flows & Inspiration`, and `Kits, Moodboards & Tools`.
- Created [src/galleries/DirectoryGallery.jsx](file:///d:/projects/developrkit/src/galleries/DirectoryGallery.jsx) with search, category filter pills, pricing filter pills (`All`, `Free`, `Freemium`, `Paid`), `AI / MCP Ready` toggle, matching count, `Open ↗` external link, and `Copy URL` with toast feedback.
- Added the `Directory` tab (`Compass` icon) in [src/data/tabs.js](file:///d:/projects/developrkit/src/data/tabs.js), [src/components/Navbar.jsx](file:///d:/projects/developrkit/src/components/Navbar.jsx), and [src/App.jsx](file:///d:/projects/developrkit/src/App.jsx), and indexed all 35 `DIRECTORY_SITES` inside [src/components/CommandSearch.jsx](file:///d:/projects/developrkit/src/components/CommandSearch.jsx) (`Ctrl+K` / `⌘K`).
- Verified `npm run build` passes with zero errors (`2226` modules transformed, built in `7.69s`).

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

