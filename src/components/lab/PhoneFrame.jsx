// ============================================================================
// PhoneFrame — Responsive Mobile Device Bezel with Dynamic Island
// Showcases mobile app screens, onboarding flows, and paywalls cleanly inside
// a Light or Dark bezel with status bar time, signal, and battery indicators.
// Tunable props: appTitle, statusTime, theme, accentColor, bezelWidth.
// ============================================================================

import { Battery, Signal, Wifi, Sparkles } from 'lucide-react';

export default function PhoneFrame({
  appTitle = 'Pocket Studio',
  statusTime = '9:41',
  theme = 'dark',
  accentColor = '#6366f1',
  bezelWidth = 8,
  children,
}) {
  const isDark = String(theme).toLowerCase() !== 'light';
  const safeBezel = Math.max(4, Math.min(14, Number(bezelWidth) || 8));

  return (
    <div
      className={`mx-auto w-full max-w-[270px] overflow-hidden rounded-[36px] shadow-2xl transition-colors ${
        isDark ? 'bg-zinc-800' : 'bg-zinc-300'
      }`}
      style={{ padding: `${safeBezel}px` }}
    >
      <div
        className={`relative flex min-h-[340px] flex-col overflow-hidden rounded-[28px] border ${
          isDark
            ? 'border-zinc-700/70 bg-zinc-950 text-zinc-100'
            : 'border-zinc-200 bg-white text-zinc-900'
        }`}
      >
        {/* Status Bar + Dynamic Island */}
        <div className="flex items-center justify-between px-5 pt-2.5 pb-1.5 text-[10px] font-semibold">
          <span className="tabular-nums">{statusTime}</span>

          <div
            aria-hidden="true"
            className="h-4 w-20 rounded-full bg-black"
          />

          <div className="flex items-center gap-1">
            <Signal className="h-2.5 w-2.5" />
            <Wifi className="h-2.5 w-2.5" />
            <Battery className="h-3 w-3" />
          </div>
        </div>

        {/* Inner Mobile Screen Slot */}
        <div className="flex flex-1 flex-col justify-between p-4">
          {children || (
            <>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold">{appTitle}</span>
                  <span
                    className="flex h-6 w-6 items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: accentColor }}
                  >
                    <Sparkles className="h-3 w-3" />
                  </span>
                </div>

                <div
                  className={`rounded-2xl border p-3.5 ${
                    isDark
                      ? 'border-zinc-800 bg-zinc-900/60'
                      : 'border-zinc-200 bg-zinc-50'
                  }`}
                >
                  <div
                    className={`text-[10px] uppercase tracking-wider ${
                      isDark ? 'text-zinc-400' : 'text-zinc-500'
                    }`}
                  >
                    Weekly Velocity
                  </div>
                  <div className="mt-1 font-mono text-2xl font-bold tabular-nums">
                    +28.4%
                  </div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-800">
                    <div
                      className="h-full w-3/4 rounded-full"
                      style={{ backgroundColor: accentColor }}
                    />
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="inline-flex h-9 w-full items-center justify-center rounded-xl text-xs font-semibold text-white shadow-sm"
                style={{ backgroundColor: accentColor }}
              >
                Continue
              </button>
            </>
          )}
        </div>

        {/* Home Indicator */}
        <div className="flex justify-center pb-2">
          <span
            aria-hidden="true"
            className={`h-1 w-24 rounded-full ${
              isDark ? 'bg-zinc-700' : 'bg-zinc-300'
            }`}
          />
        </div>
      </div>
    </div>
  );
}

