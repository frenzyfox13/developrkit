// ============================================================================
// Dismissible Bottom-Left Sponsor Pill — DeveloprKit
// Features:
//   - Reads the active sponsor automatically from src/data/sponsors.js
//   - Fixed at bottom-left (bottom-4 left-4) so it stays clear of the Navbar
//     and bottom-right SupportToast / Toast notifications
//   - Persists dismissal per session in sessionStorage
// ============================================================================

import { useState } from 'react';
import { X } from 'lucide-react';
import { SPONSOR_SLOTS, IN_GRID_SPONSOR } from '../data/sponsors.js';

const DISMISS_SESSION_KEY = 'developrkit_sponsor_pill_dismissed';

function getActiveSponsor() {
  const activeSlot = SPONSOR_SLOTS.find((slot) => !slot.available);
  if (activeSlot) {
    return {
      name: activeSlot.name,
      url: activeSlot.url,
      logoUrl: activeSlot.logoUrl,
    };
  }
  if (!IN_GRID_SPONSOR.available) {
    return {
      name: IN_GRID_SPONSOR.title,
      url: IN_GRID_SPONSOR.url,
      logoUrl: IN_GRID_SPONSOR.logoUrl,
    };
  }
  return null;
}

export default function SponsorPill() {
  const activeSponsor = getActiveSponsor();

  const [isDismissed, setIsDismissed] = useState(() => {
    try {
      return sessionStorage.getItem(DISMISS_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  });

  if (!activeSponsor || isDismissed) return null;

  const handleDismiss = () => {
    setIsDismissed(true);
    try {
      sessionStorage.setItem(DISMISS_SESSION_KEY, '1');
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  };

  return (
    <aside
      aria-label="Sponsored partner"
      className="fixed bottom-4 left-4 z-30 hidden items-center gap-2 rounded-full border border-zinc-200/90 bg-white/95 py-1.5 pl-2.5 pr-2 text-[11px] text-zinc-600 shadow-sm backdrop-blur-md sm:inline-flex dark:border-zinc-800 dark:bg-zinc-900/95 dark:text-zinc-400"
    >
      <a
        href={activeSponsor.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
      >
        {activeSponsor.logoUrl && (
          <img
            src={activeSponsor.logoUrl}
            alt=""
            className="h-3.5 w-3.5 shrink-0 rounded-sm object-contain"
            loading="lazy"
          />
        )}
        <span>
          Sponsored by{' '}
          <strong className="font-semibold text-zinc-900 dark:text-zinc-100">
            {activeSponsor.name}
          </strong>
        </span>
      </a>

      <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">
        ·
      </span>

      <button
        type="button"
        onClick={handleDismiss}
        className="inline-flex items-center gap-1 whitespace-nowrap rounded-full px-1.5 py-0.5 text-[11px] font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
        aria-label="Dismiss sponsor pill"
      >
        <span>Dismiss</span>
        <X className="h-3 w-3 shrink-0" />
      </button>
    </aside>
  );
}

