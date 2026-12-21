// ============================================================================
// GlassEnvelope — Tactile Frosted Envelope with Fanning Cards on Hover
// Pure React + CSS layered micro-interaction (zero dependencies).
// Hover or tap the envelope to fan out the stacked note & photo cards.
// ============================================================================

import { useState } from 'react';

export default function GlassEnvelope({
  title = 'Darkroom Prints',
  fromLabel = 'From: Studio',
  accentColor = '#38bdf8',
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      <button
        type="button"
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={`Preview ${title} envelope`}
        className="group relative flex h-44 w-52 cursor-pointer items-end justify-center rounded-[28px] border border-zinc-200/80 bg-gradient-to-b from-zinc-900 to-zinc-800 p-4 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.45)] focus:outline-none focus:ring-2 focus:ring-sky-400/60"
      >
        {/* Back Envelope Pocket */}
        <div className="relative h-28 w-40 rounded-2xl bg-zinc-700/70 shadow-inner">
          {/* Card 3 (Right Photo) */}
          <div
            style={{
              transform: open
                ? 'translate3d(26px, -42px, 0) rotate(14deg)'
                : 'translate3d(8px, -12px, 0) rotate(6deg)',
              transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
              backgroundImage: `linear-gradient(135deg, ${accentColor}, #1e293b)`,
            }}
            className="absolute inset-x-4 bottom-3 h-20 rounded-xl border border-white/40 shadow-md"
          />

          {/* Card 2 (Middle Dark Photo) */}
          <div
            style={{
              transform: open
                ? 'translate3d(0px, -50px, 0) rotate(-3deg)'
                : 'translate3d(0px, -16px, 0) rotate(-2deg)',
              transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
              backgroundImage: 'linear-gradient(135deg, #334155, #0f172a)',
            }}
            className="absolute inset-x-4 bottom-3 h-20 rounded-xl border border-white/30 shadow-md"
          />

          {/* Card 1 (Front Paper Note) */}
          <div
            style={{
              transform: open
                ? 'translate3d(-24px, -40px, 0) rotate(-13deg)'
                : 'translate3d(-6px, -14px, 0) rotate(-8deg)',
              transition: 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="absolute inset-x-3 bottom-3 flex h-20 flex-col justify-between rounded-xl border border-zinc-200 bg-white p-2.5 text-left shadow-lg"
          >
            <div>
              <div className="text-[9px] font-medium text-zinc-400">{fromLabel}</div>
              <div className="mt-0.5 truncate text-[11px] font-semibold text-zinc-900">
                {title}
              </div>
            </div>
            <div className="h-1 w-10 rounded-full bg-zinc-200" />
          </div>

          {/* Front Frosted Flap */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-20 overflow-hidden rounded-b-2xl rounded-t-md border-t border-white/60 bg-gradient-to-b from-zinc-100/95 to-zinc-200/95 backdrop-blur-md"
            style={{
              clipPath: 'polygon(0 0, 50% 34%, 100% 0, 100% 100%, 0 100%)',
            }}
          />
        </div>
      </button>

      <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
        Hover or tap envelope to fan cards
      </span>
    </div>
  );
}

