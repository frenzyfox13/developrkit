# Contributing to DeveloprKit

Thank you for helping keep **DeveloprKit** clean, fast, and 100% open for builders!

We follow an **"Open for Data, Protected Core"** model so community contributions stay effortless to review while the browser-only architecture remains fast, minimal, and free of bloat.

---

## Welcome via Pull Request (Data Contributions)

You can open a Pull Request directly to add verified entries to our curated datasets:

- **Curated Design & AI/MCP Sites:** `src/data/directorySites.js`
- **Starter Themes (`DESIGN.md` & `SKILL.md`):** `src/data/themes.js`
- **Copy-Paste Tailwind UI Blocks:** `src/data/uiBlocks.js`
- **Frontend & UI Agent Skills (`SKILL.md`):** `src/data/agentSkills.js`

*Prefer not to edit code?* You can also submit any suggestion in under a minute using our [Submit a Resource Issue Template](https://github.com/frenzyfox13/developrkit/issues/new?template=submit-resource.md).

---

## Pull Request Rules

Every Pull Request adding data must follow these rules:

1. **Zero New Dependencies:** Do not add new npm packages or third-party scripts (`package.json` must remain untouched for data PRs).
2. **No Paid/Copyrighted Scraping:** Only submit original, MIT/ISC/openly licensed assets or public URLs. Never copy proprietary code or paywalled UI kits.
3. **Valid HTTPS Links:** Every external URL must use valid `https://` and resolve cleanly without login walls or tracker redirects.
4. **Match Existing Schema & Visual Craft:** Preserve the exact object fields in the data file you edit and make sure light/dark modes stay readable.
5. **Production Build Must Pass:** Run the command below locally before opening your PR and confirm zero errors or warnings:

```bash
npm run build
```

---

## Maintainer-Only Core

Core application shell, client-side studios, monetization config, and navigation remain maintained directly by **@frenzyfox13**:

- `src/App.jsx` & `src/components/Navbar.jsx`
- `src/galleries/ToolsGallery.jsx` & `src/components/tools/DevUtilities.jsx`
- `src/components/SponsorStrip.jsx`, `src/components/NativeSponsorCard.jsx`, & `src/data/sponsors.js`
- `.github/workflows/` & `scripts/sync_feeds.py`

If you have an idea or bug fix touching any core file above, **please open an Issue first** to discuss it before opening a Pull Request.

