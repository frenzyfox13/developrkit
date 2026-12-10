// ============================================================================
// BrowserFrame — Clean macOS / Arc-Style Browser Window Wrapper
// Wrap any SaaS screenshot, dashboard preview, or landing hero inside a crisp
// Light or Dark browser chrome with HTTPS lock pill and tunable corner radius.
// Tunable props: url, title, theme, radius, showLock.
// ============================================================================

import { Lock, RotateCw } from 'lucide-react';

export default function BrowserFrame({
  url = 'https://app.developrkit.dev/dashboard',
  title = 'SaaS Analytics',
  theme = 'dark',
  radius = 14,
  showLock = 1,
  children,
}) {
  const isDark = String(theme).toLowerCase() !== 'light';
  const safeRadius = Math.max(4, Math.min(28, Number(radius) || 14));
  const displayLock = Number(showLock) !== 0;

  return (
    <div
      className={`mx-auto w-full max-w-2xl overflow-hidden border shadow-xl transition-colors ${
        isDark
          ? 'border-zinc-800 bg-zinc-950 text-zinc-100'
          : 'border-zinc-200 bg-white text-zinc-900'
      }`}
      style={{ borderRadius: `${safeRadius}px` }}
    >
      {/* Top Browser Chrome */}
      <div
        className={`flex items-center justify-between gap-3 border-b px-4 py-2.5 ${
          isDark
            ? 'border-zinc-800 bg-zinc-900/80'
            : 'border-zinc-200 bg-zinc-50/90'
        }`}
      >
        {/* macOS Traffic Lights */}
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        </div>

        {/* Address Bar */}
        <div
          className={`flex min-w-0 flex-1 max-w-sm items-center justify-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-mono ${
            isDark
              ? 'border-zinc-800 bg-zinc-950 text-zinc-400'
              : 'border-zinc-200 bg-white text-zinc-600'
          }`}
        >
          {displayLock && (
            <Lock className="h-3 w-3 shrink-0 text-emerald-500" />
          )}
          <span className="truncate">{url}</span>
        </div>

        {/* Right Refresh / Title Hint */}
        <div className="flex shrink-0 items-center gap-2">
          <span
            className={`hidden text-[10px] font-medium sm:inline ${
              isDark ? 'text-zinc-500' : 'text-zinc-400'
            }`}
          >
            {title}
          </span>
          <RotateCw
            className={`h-3 w-3 shrink-0 ${
              isDark ? 'text-zinc-500' : 'text-zinc-400'
            }`}
          />
        </div>
      </div>

      {/* Inner Viewport Slot */}
      <div className="min-h-[220px] p-5">
        {children || (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-semibold">{title}</div>
                <div
                  className={`text-[11px] ${
                    isDark ? 'text-zinc-400' : 'text-zinc-500'
                  }`}
                >
                  Real-time workspace overview
                </div>
              </div>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-500">
                Live · 99.98%
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: 'Active Users', val: '14,820' },
                { label: 'MRR', val: '$48,250' },
                { label: 'Conversion', val: '4.62%' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className={`rounded-lg border p-3 ${
                    isDark
                      ? 'border-zinc-800 bg-zinc-900/50'
                      : 'border-zinc-200 bg-zinc-50/70'
                  }`}
                >
                  <div
                    className={`text-[10px] ${
                      isDark ? 'text-zinc-400' : 'text-zinc-500'
                    }`}
                  >
                    {stat.label}
                  </div>
                  <div className="mt-1 font-mono text-sm font-semibold tabular-nums">
                    {stat.val}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

