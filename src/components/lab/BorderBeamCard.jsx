// ============================================================================
// BorderBeamCard — Animated Rotating Conic Border-Beam Card
// Zero-dependency React + CSS keyframes implementation using pure border-mask
// layering so the card interior stays crisp in both Light & Dark mode.
// Tunable props: duration, borderWidth, beamColorA, beamColorB, title, subtitle.
// ============================================================================

import { Sparkles } from 'lucide-react';

export default function BorderBeamCard({
  duration = 6,
  borderWidth = 2,
  beamColorA = '#6366f1',
  beamColorB = '#ec4899',
  title = 'Border Beam Highlight',
  subtitle = 'Smooth GPU-friendly conic gradient beam circling the outer edge.',
}) {
  const safeDuration = Math.max(1.5, Math.min(16, Number(duration) || 6));
  const safeBorder = Math.max(1, Math.min(5, Number(borderWidth) || 2));

  return (
    <div className="flex w-full items-center justify-center py-4">
      <style>{`
        @keyframes dk-border-beam-spin {
          0% { transform: translate(-50%, -50%) rotate(0deg); }
          100% { transform: translate(-50%, -50%) rotate(360deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .dk-beam-rotor { animation: none !important; }
        }
      `}</style>

      <div
        className="relative w-full max-w-md overflow-hidden rounded-2xl bg-zinc-200 dark:bg-zinc-800"
        style={{ padding: `${safeBorder}px` }}
      >
        {/* Rotating conic beam behind inner surface */}
        <div
          aria-hidden="true"
          className="dk-beam-rotor pointer-events-none absolute left-1/2 top-1/2 h-[220%] w-[220%]"
          style={{
            background: `conic-gradient(from 0deg, transparent 0deg 250deg, ${beamColorA} 300deg, ${beamColorB} 345deg, transparent 360deg)`,
            animation: `dk-border-beam-spin ${safeDuration}s linear infinite`,
          }}
        />

        {/* Crisp inner surface */}
        <div className="relative z-10 rounded-[14px] bg-white p-6 dark:bg-zinc-950">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-1 text-[11px] font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              <Sparkles className="h-3 w-3 shrink-0" style={{ color: beamColorA }} />
              <span>Featured Tier</span>
            </span>
            <span className="font-mono text-[10px] text-zinc-400">
              {safeDuration}s · {safeBorder}px
            </span>
          </div>

          <h4 className="mt-4 text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            {title}
          </h4>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
            {subtitle}
          </p>

          <div className="mt-5 flex items-center gap-2 border-t border-zinc-100 pt-3.5 text-[11px] font-medium text-zinc-500 dark:border-zinc-900 dark:text-zinc-400">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: beamColorA }}
            />
            <span>Pure CSS mask · Zero extra packages</span>
          </div>
        </div>
      </div>
    </div>
  );
}

