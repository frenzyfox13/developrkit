// ============================================================================
// SponsorStrip & Sponsor Info Modal — DeveloprKit
// Renders a compact, collapsible JellyKit-style Bento sponsor strip + EveryIcon
// dashed amber CTA tile, driven centrally by src/data/sponsors.js:
//   - Top Bar: Headline "Powered by" slot + Collapse toggle + "Book a Sponsor Slot"
//   - 4-col desktop / 2-col mobile Bento row + dashed amber "+ Your product here"
//   - Sponsor Modal listing Headline Slot, Bento Tile & In-Grid Native AD
//     with direct "DM on X" and "Copy Sponsor Email" buttons.
// ============================================================================

import { useEffect, useState } from 'react';
import {
  Sparkles,
  ArrowUpRight,
  ArrowRight,
  X,
  Copy,
  Check,
  ChevronUp,
  ChevronDown,
  Mail,
  Wrench,
  Plus,
} from 'lucide-react';
import {
  SPONSOR_CONTACT,
  HEADLINE_SPONSOR,
  SPONSOR_SLOTS,
  SPONSOR_PLACEMENTS,
} from '../data/sponsors.js';

function SponsorTileIcon({ slot }) {
  const [imgError, setImgError] = useState(false);

  if (slot.available) {
    return (
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-dashed border-zinc-300 bg-zinc-50 text-zinc-400 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-500">
        <Plus className="h-3.5 w-3.5" />
      </span>
    );
  }

  if (slot.logoUrl && !imgError) {
    return (
      <span className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-md border border-zinc-200 bg-white p-1 shadow-xs dark:border-zinc-700 dark:bg-zinc-900">
        <img
          src={slot.logoUrl}
          alt={`${slot.name} icon`}
          onError={() => setImgError(true)}
          className="h-full w-full object-contain"
          loading="lazy"
        />
      </span>
    );
  }

  return (
    <span
      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-white shadow-xs"
      style={{ backgroundColor: slot.accentBg || '#4F46E5' }}
    >
      <Wrench className="h-3.5 w-3.5" />
    </span>
  );
}

export default function SponsorStrip({
  isModalOpen,
  onOpenModal,
  onCloseModal,
  onShowToast,
  hideStrip = false,
}) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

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

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SPONSOR_CONTACT.email);
      setCopiedEmail(true);
      if (onShowToast) {
        onShowToast(`Copied ${SPONSOR_CONTACT.email} to clipboard.`);
      }
      setTimeout(() => setCopiedEmail(false), 1400);
    } catch {
      if (onShowToast) {
        onShowToast('Clipboard unavailable — email: ' + SPONSOR_CONTACT.email);
      }
    }
  };

  return (
    <>
      {/* --------------------------------------------------------------------
          Compact Collapsible Bento Sponsor Strip (toggle via hideStrip prop)
         -------------------------------------------------------------------- */}
      {!hideStrip && (
        <section
          aria-label="Community sponsors"
          className="mx-auto max-w-6xl px-4 sm:px-6"
        >
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-2.5 sm:p-3 dark:border-zinc-800 dark:bg-zinc-900/40">
          {/* Top Bar: Headline "Powered by" Slot + Collapse + Book Button */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            {HEADLINE_SPONSOR.active ? (
              <a
                href={HEADLINE_SPONSOR.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-w-0 items-center gap-2 text-xs"
              >
                <span className="inline-flex h-5 shrink-0 items-center whitespace-nowrap rounded border border-zinc-200 bg-white px-1.5 font-mono text-[10px] font-medium text-zinc-500 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-400">
                  Powered by
                </span>
                <span className="shrink-0 font-semibold text-zinc-900 group-hover:underline dark:text-zinc-100">
                  {HEADLINE_SPONSOR.name}
                </span>
                <span className="hidden truncate text-zinc-500 sm:inline dark:text-zinc-400">
                  — {HEADLINE_SPONSOR.tagline}
                </span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onOpenModal}
                className="group flex min-w-0 items-center gap-2 text-left text-xs"
              >
                <span className="inline-flex h-5 shrink-0 items-center gap-1 whitespace-nowrap rounded border border-zinc-200 bg-white px-1.5 font-mono text-[10px] font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300">
                  <Sparkles className="h-2.5 w-2.5 shrink-0 text-amber-500" />
                  <span>Sponsors</span>
                </span>
                <span className="shrink-0 font-medium text-zinc-800 group-hover:underline dark:text-zinc-200">
                  {HEADLINE_SPONSOR.name}
                </span>
                <span className="hidden truncate text-zinc-500 sm:inline dark:text-zinc-400">
                  — {HEADLINE_SPONSOR.tagline}
                </span>
              </button>
            )}

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIsCollapsed((prev) => !prev)}
                aria-expanded={!isCollapsed}
                className="inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2 text-[11px] font-medium text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
              >
                {isCollapsed ? (
                  <ChevronDown className="h-3 w-3 shrink-0" />
                ) : (
                  <ChevronUp className="h-3 w-3 shrink-0" />
                )}
                <span>{isCollapsed ? 'Show' : 'Hide'}</span>
              </button>

              <button
                type="button"
                onClick={onOpenModal}
                className="inline-flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-md border border-zinc-200 bg-white px-2.5 text-[11px] font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
              >
                <span>Book a Sponsor Slot</span>
                <ArrowUpRight className="h-3 w-3 shrink-0" />
              </button>
            </div>
          </div>

          {/* 4-Slot Bento Row + Dashed Amber CTA Tile */}
          {!isCollapsed && (
            <div className="mt-2.5 grid grid-cols-2 gap-2 lg:grid-cols-5">
              {SPONSOR_SLOTS.map((slot) => {
                const tileContent = (
                  <>
                    <SponsorTileIcon slot={slot} />

                    <div className="min-w-0 flex-1">
                      <div
                        className={`truncate text-[11px] font-semibold ${
                          slot.available
                            ? 'text-zinc-600 dark:text-zinc-300'
                            : 'text-zinc-900 dark:text-zinc-100'
                        }`}
                      >
                        {slot.name}
                      </div>
                      <div className="truncate text-[10px] text-zinc-500 dark:text-zinc-400">
                        {slot.tagline}
                      </div>
                    </div>

                    <ArrowRight
                      className={`h-3 w-3 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                        slot.available
                          ? 'text-zinc-400 dark:text-zinc-500'
                          : 'text-amber-600 dark:text-amber-400'
                      }`}
                    />
                  </>
                );

                const tileClasses = slot.available
                  ? 'group flex min-w-0 items-center gap-2 rounded-lg border border-dashed border-zinc-200/90 bg-white/60 px-2.5 py-2 text-left transition-colors hover:border-zinc-300 hover:bg-white dark:border-zinc-800 dark:bg-zinc-950/40 dark:hover:border-zinc-700 dark:hover:bg-zinc-900'
                  : 'group flex min-w-0 items-center gap-2.5 rounded-lg border border-amber-300 bg-amber-50/45 px-2.5 py-2 text-left shadow-xs transition-colors hover:border-amber-400 hover:bg-amber-50/80 dark:border-amber-500/45 dark:bg-amber-950/20 dark:hover:border-amber-400/80 dark:hover:bg-amber-950/35';

                return slot.available ? (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={onOpenModal}
                    className={tileClasses}
                  >
                    {tileContent}
                  </button>
                ) : (
                  <a
                    key={slot.id}
                    href={slot.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={tileClasses}
                  >
                    {tileContent}
                  </a>
                );
              })}

              {/* Dashed Amber CTA Tile (EveryIcon & JellyKit Inspired) */}
              <button
                type="button"
                onClick={onOpenModal}
                className="group col-span-2 flex min-w-0 items-center justify-between gap-2 rounded-lg border border-dashed border-amber-400/80 bg-amber-50/70 px-3 py-2 text-left transition-colors hover:border-amber-500 hover:bg-amber-50 lg:col-span-1 dark:border-amber-500/45 dark:bg-amber-950/20 dark:hover:border-amber-500/80 dark:hover:bg-amber-950/35"
              >
                <div className="min-w-0">
                  <div className="truncate text-[11px] font-semibold text-amber-900 dark:text-amber-200">
                    + Your product here
                  </div>
                  <div className="truncate font-mono text-[10px] text-amber-700 dark:text-amber-300/80">
                    From {SPONSOR_CONTACT.startingPrice}
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 text-amber-700 transition-transform group-hover:translate-x-0.5 dark:text-amber-300" />
              </button>
            </div>
          )}
        </div>
      </section>
      )}

      {/* --------------------------------------------------------------------
          Sponsor Information Modal (3 Placements + Direct Contact)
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
                <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-800 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-300">
                  Starting from {SPONSOR_CONTACT.startingPrice}
                </div>
                <h2
                  id="sponsor-modal-title"
                  className="mt-2 text-base font-semibold text-zinc-900 dark:text-zinc-100"
                >
                  Sponsor DeveloprKit
                </h2>
                <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                  Put your dev tool, UI kit, or SaaS in front of builders — zero trackers, clean static placements.
                </p>
              </div>
              <button
                type="button"
                onClick={onCloseModal}
                className="shrink-0 rounded-md border border-zinc-200 p-1 text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
                aria-label="Close sponsor modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* 3 Clear Placement Options */}
            <div className="mt-4 space-y-2">
              {SPONSOR_PLACEMENTS.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-zinc-200 bg-zinc-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-900/50"
                >
                  <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                    {item.name}
                  </div>
                  <p className="mt-0.5 text-[11px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Direct Contact Actions: DM on X + Copy Sponsor Email */}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <a
                href={SPONSOR_CONTACT.xUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
              >
                <span>DM on X (@{SPONSOR_CONTACT.xHandle})</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-white px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900"
              >
                {copiedEmail ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                ) : (
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                )}
                <span>
                  {copiedEmail ? 'Email Copied!' : 'Copy Sponsor Email'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
