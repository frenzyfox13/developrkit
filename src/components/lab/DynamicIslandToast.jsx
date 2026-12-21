// ============================================================================
// DynamicIslandToast — Multi-State Morphing Status Pill (Zero Dependencies)
// Inspired by open-source MIT Dynamic Island patterns (opencoredev/islandcn).
// Switch smoothly between Idle, Music, Timer, and Upload activity states.
// ============================================================================

import { useState } from 'react';
import { CheckCircle2, Music2, Timer, UploadCloud } from 'lucide-react';

const MODES = [
  { id: 'idle', label: 'Idle' },
  { id: 'music', label: 'Music' },
  { id: 'timer', label: 'Timer' },
  { id: 'upload', label: 'Upload' },
];

export default function DynamicIslandToast({
  trackName = 'Midnight Drift',
  artist = 'Lo-Fi Radio',
  accentColor = '#10b981',
}) {
  const [mode, setMode] = useState('music');

  const sizeClass =
    mode === 'idle'
      ? 'h-9 w-28 px-3'
      : mode === 'timer'
        ? 'h-12 w-56 px-4'
        : mode === 'upload'
          ? 'h-14 w-64 px-4'
          : 'h-16 w-72 px-4';

  return (
    <div className="flex flex-col items-center gap-5">
      {/* Morphing Island Pill */}
      <div
        className={`flex items-center justify-between gap-3 overflow-hidden rounded-full bg-zinc-950 text-white shadow-[0_18px_40px_-10px_rgba(0,0,0,0.45)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:border dark:border-zinc-800 ${sizeClass}`}
      >
        {mode === 'idle' && (
          <div className="mx-auto flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-zinc-700" />
            <span className="text-[11px] text-zinc-400">idle</span>
          </div>
        )}

        {mode === 'music' && (
          <>
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                style={{ backgroundColor: `${accentColor}30`, color: accentColor }}
              >
                <Music2 className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <div className="truncate text-xs font-semibold leading-tight">{trackName}</div>
                <div className="truncate text-[10px] text-zinc-400">{artist}</div>
              </div>
            </div>
            <div className="flex items-end gap-0.5 pr-1">
              {[10, 18, 12, 16].map((h, i) => (
                <span
                  key={i}
                  style={{ height: h, backgroundColor: accentColor }}
                  className="w-1 animate-pulse rounded-full"
                />
              ))}
            </div>
          </>
        )}

        {mode === 'timer' && (
          <>
            <div className="flex items-center gap-2 text-amber-400">
              <Timer className="h-4 w-4" />
              <span className="text-[11px] font-medium text-zinc-300">Focus</span>
            </div>
            <span className="font-mono text-sm font-semibold tabular-nums text-amber-300">
              14:52
            </span>
          </>
        )}

        {mode === 'upload' && (
          <div className="flex w-full items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-500/20 text-sky-400">
              <UploadCloud className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between text-[11px]">
                <span className="truncate font-medium">kit-assets.zip</span>
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              </div>
              <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-zinc-800">
                <div className="h-full w-4/5 rounded-full bg-sky-400 transition-all duration-700" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* State Switcher Pills */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
              mode === m.id
                ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                : 'border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );
}

