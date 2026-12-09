# Master Rules — DeveloprKit

These rules guide every change we make on **DeveloprKit** (Vite + React + Tailwind CSS v3). You can add new team habits or adjust any rule below as the project grows.

---

## 1. Check Before Creating (No Duplicates)
- Always inspect existing files and folders before creating a new component, helper, data file, or script.
- Reuse what already works instead of creating parallel or duplicate files.

## 2. Mandatory Write-Back
- After every completed task or file edit, update `.ai-memory/02_FEATURES_STATE.md` and `.ai-memory/03_CHANGELOG_LOG.md`.
- Keep both files accurate so the next session starts with full clarity.

## 3. Surgical Edits Only
- Make targeted, minimal edits to existing components whenever possible.
- Never overwrite an entire working screen or layout when only one section needs to change.

## 4. Validate Before Calling
- Always read a file before changing its props, imports, state, or function calls.
- Never guess file paths, component names, or symbol exports from memory.

## 5. No Assumptions & Zero Unrequested Extras
- Only build what was asked for and confirmed.
- Do not add unrequested features, extra npm packages, heavy UI frameworks, or unnecessary abstractions.

## 6. Stop the Loop on Errors
- If a dev server, script, or build error appears, stop making guesses.
- Read and share the exact error line, explain what caused it in plain language, and wait for agreement before proposing or applying a fix.

## 7. Action-Triggered & Small Task Protocol
- Break work into small, focused chunks (see `.ai-memory/02_FEATURES_STATE.md`).
- Pause after each chunk and wait for explicit confirmation (like "do this" or "yes, proceed") before moving to the next chunk.

## 8. Zero Bloat & Fast Performance
- Keep DeveloprKit **100% browser-only**: zero login, zero user database, zero backend servers.
- Aim for instant page loads, crisp subtle `1px` borders, clean pagination or lazy loading for large galleries (1,000 palettes, 1,500+ icons), and lightweight assets.

## 9. Backup Protocol (Major Refactors Only — Max 2–3/Day)
- ONLY create backup files inside `.ai-memory/backups/` before **major refactors or risky destructive edits** (at most **2–3 times per day**).
- Do **NOT** create backups on routine feature chunks or small surgical edits—Git already tracks full file history.
- Keep `.ai-memory/backups/` capped at the **2–3 most recent files** (rotating older copies out with one clean final snapshot at night if needed).

## 10. Strict Guidance Rule & Question-First Protocol
- If the user asks "how to", "guide me", or includes a `?`, answer their question directly and clearly first—without running commands or editing files until they ask you to act.

## 11. No Automatic Builds
- Never run `npm run build` or any deployment/publish command unless the user explicitly asks for it.

## 12. Production-Grade Visual Standard
- Craft every screen with clean Vercel / Linear / JellyKit polish:
  - Thoughtful Dark and Light mode support
  - Crisp, readable contrast and generous breathing room
  - Fast `Ctrl+K` command search across resources
  - Clear, descriptive comments and section headers in every new or updated code file explaining what each part does and where to customize it.

## 13. Always Verify Current Date
- Before writing any entry in `.ai-memory/03_CHANGELOG_LOG.md`, check and verify today's current date first (initialized on `2026-12-08`).

## 14. End-of-Day Git Push Reminder
- When wrapping up a work session, kindly remind the user to review their changes and push to GitHub when they are ready.

## 15. Uniform Single-Line Buttons & Card Action Bars
- Every Navbar action, filter pill, and card action button must use `whitespace-nowrap shrink-0` (with `shrink-0` on inner SVG icons) and explicit fixed heights (`h-9` for Navbar controls, `h-8` for card action footers & filter pills) so labels never wrap onto 2 lines or stretch unevenly.
- Card action bars with 3+ controls must use an equal-column CSS Grid (`grid-cols-2` / `grid-cols-3` with `truncate`) or clean 2-row `h-8` bars rather than cramming long labels into one flex row.
- Place card metadata pills (category / `+ Kit`) cleanly on their own top row above long names or slugs so titles never clip prematurely.

