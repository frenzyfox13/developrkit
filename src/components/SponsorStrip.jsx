// ============================================================================
// SponsorStrip & Sponsor Info Modal — DeveloprKit
// Renders a clean, JellyKit-style horizontal bar of 3 minimal sponsor cards
// right below the hero, plus a "Book a Sponsor Slot" button that opens an
// accessible information modal.
// Replace entries in SPONSOR_SLOTS below when real sponsors join.
// ============================================================================

import { useEffect } from 'react';
import { Sparkles, ArrowUpRight, X, Copy, CheckCircle2 } from 'lucide-react';

// Edit these 3 slots to feature live sponsors (name, tagline, url, badge)
const SPONSOR_SLOTS = [
  {
    id: 'slot-1',
    name: 'Open Sponsor Slot',
    tagline: 'Feature your dev tool, UI kit, or SaaS in front of builders.',
    badge: 'Slot 01',
  },
  {
    id: 'slot-2',
    name: 'Open Sponsor Slot',
    tagline: 'Zero trackers, static link, clean card right below the hero.',
    badge: 'Slot 02',
  },
  {
    id: 'slot-3',
    name: 'Open Sponsor Slot',
    tagline: 'Support free, zero-login browser tools for designers & devs.',
    badge: 'Slot 03',
  },
];

const SPONSOR_INQUIRY_TEMPLATE =
  'Hi! I would like to book a homepage sponsor slot on DeveloprKit (https://github.com/frenzyfox13/developrkit).';

export default function SponsorStrip({
  isModalOpen,
  onOpenModal,
  onCloseModal,
  onShowToast,
}) {
  // Close the modal cleanly when pressing Escape
  useEffect(() => {
    if (!isModalOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCloseModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, onCloseModal]);

  // Copies a short sponsor inquiry message to clipboard and fires Toast
  const handleCopyInquiry = async () => {
    try {
      await navigator.clipboard.writeText(SPONSOR_INQUIRY_TEMPLATE);
      onShowToast('Sponsor inquiry message copied to clipboard.');
    } catch {
      onShowToast('Could not access clipboard — please copy manually.');
    }
  };

  return (
    <>
      {/* --------------------------------------------------------------------
          Horizontal Sponsor Strip
          Subtle 1px borders keep focus on the tools while inviting sponsors.
         -------------------------------------------------------------------- */}
      <section aria-label="Community sponsors" className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-3 sm:p-4 dark:border-zinc-800 dark:bg-zinc-900/40">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-600 dark:text-zinc-400">
              <Sparkles className="h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <span>Supported by friendly developer tools</span>
            </div>

            <button
              type="button"
              onClick={onOpenModal}
              className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
            >
              <span>Book a Sponsor Slot</span>
              <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>

          {/* 3 Minimal Placeholder Sponsor Cards */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {SPONSOR_SLOTS.map((slot) => (
              <button
                key={slot.id}
                type="button"
                onClick={onOpenModal}
                className="group flex flex-col justify-between rounded-lg border border-dashed border-zinc-300 bg-white p-3 text-left transition-colors hover:border-zinc-400 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-950/70 dark:hover:border-zinc-600 dark:hover:bg-zinc-900"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {slot.name}
                  </span>
                  <span className="rounded border border-zinc-200 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
                    {slot.badge}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">
                  {slot.tagline}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------------
          Sponsor Information Modal
          Triggered by either "Sponsor" in Navbar or "Book a Sponsor Slot".
         -------------------------------------------------------------------- */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-sm"
          onClick={onCloseModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="sponsor-modal-title"
        >
          <div
            className="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-5 shadow-xl dark:border-zinc-800 dark:bg-zinc-950"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  id="sponsor-modal-title"
                  className="text-base font-semibold text-zinc-900 dark:text-zinc-100"
                >
                  Sponsor DeveloprKit
                </h2>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  Help keep this design directory 100% free and zero-login for everyone.
                </p>
              </div>
              <button
                type="button"
                onClick={onCloseModal}
                className="rounded-md border border-zinc-200 p-1 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                aria-label="Close sponsor modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* What a sponsor slot includes — edit perks here anytime */}
            <ul className="mt-4 space-y-2 rounded-lg border border-zinc-200 bg-zinc-50/70 p-3.5 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>Clean homepage placement right beneath the hero banner.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>Only 3 sponsor cards at a time so your product stands out.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>Privacy-friendly direct link with zero ad scripts or popups.</span>
              </li>
            </ul>

            <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
              <button
                type="button"
                onClick={handleCopyInquiry}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:bg-zinc-900"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Inquiry Note</span>
              </button>

              <a
                href="https://github.com/frenzyfox13/developrkit"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-900 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                <span>Open GitHub Repo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

