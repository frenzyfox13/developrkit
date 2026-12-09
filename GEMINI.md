# DeveloprKit — Session Guide & Shared Memory Rules

Welcome! This file helps us keep DeveloprKit thoughtful, organized, and consistent across every session. Think of it as our shared notebook so nothing gets lost between conversations.

---

## 1. Start-of-Session Check-In (Mandatory)
Before reading application code, planning changes, or touching any files, ALWAYS read these three files first:
1. `.ai-memory/00_MASTER_RULES.md` — How we work together, edit carefully, and keep the site fast.
2. `.ai-memory/01_ARCHITECTURE.md` — Our stack, free data sources, hosting setup, and folder layout.
3. `.ai-memory/02_FEATURES_STATE.md` — What is already working and which chunk comes next.

*(Optional context when needed: `.ai-memory/04_KNOWN_ISSUES.md` for open bugs and `.ai-memory/05_RESEARCH.md` for product inspiration.)*

---

## 2. Backup Before Editing Major UI Files (Mandatory — Keep 2–3 Max)
Before making major changes to any working screen, gallery, layout, or core UI component:
- Copy the current working file into `.ai-memory/backups/` (for example, `.ai-memory/backups/Navbar.jsx.bak.md` or a dated backup copy) before applying edits.
- Keep only the **2–3 most recent backups** (rotating older ones out, with a clean final snapshot at night) so the folder never piles up.
- Never overwrite a working component blindly when a small, surgical edit will do.

---

## 3. End-of-Task Write-Back (Mandatory)
After every completed task or approved edit:
1. Verify today's real date first (do not guess from memory).
2. Update `.ai-memory/02_FEATURES_STATE.md` to reflect what was finished, updated, or still planned.
3. Add a clear, dated entry to `.ai-memory/03_CHANGELOG_LOG.md` explaining what changed and why.
4. If we discovered or fixed a bug, update `.ai-memory/04_KNOWN_ISSUES.md` too.

---

## 4. Where to Add or Adjust Session Rules
- Add project-wide workflow rules in `.ai-memory/00_MASTER_RULES.md`.
- Add new architectural choices, URLs, or folders in `.ai-memory/01_ARCHITECTURE.md`.
- Keep this root `GEMINI.md` short and focused on the non-negotiable habits above.

