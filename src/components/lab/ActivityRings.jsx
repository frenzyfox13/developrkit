// ============================================================================
// ActivityRings — Animated Radial Progress Rings (Pure SVG, Zero Bloat)
// Crisp dashboard chart inspired by modern open-source radial chart patterns.
// Adjust values, colors, or tap Replay to re-trigger the smooth sweep.
// ============================================================================

import { useState } from 'react';
import { RotateCcw } from 'lucide-react';

export default function ActivityRings({
  movePercent = 82,
  exercisePercent = 66,
  standPercent = 91,
  moveColor = '#f43f5e',
  exerciseColor = '#10b981',
  standColor = '#38bdf8',
  size = 180,
}) {
  const [replayKey, setReplayKey] = useState(0);

  const rings = [
    { label: 'Move', value: movePercent, r: 70, color: moveColor },
    { label: 'Focus', value: exercisePercent, r: 52, color: exerciseColor },
    { label: 'Ship', value: standPercent, r: 34, color: standColor },
  ];

  const center = size / 2;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-6">
        <svg
          key={replayKey}
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="-rotate-90"
        >
          {rings.map((ring) => {
            const clamped = Math.max(0, Math.min(100, ring.value));
            const circ = 2 * Math.PI * ring.r;
            const offset = circ * (1 - clamped / 100);
            return (
              <g key={ring.label}>
                <circle
                  cx={center}
                  cy={center}
                  r={ring.r}
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity={0.12}
                  strokeWidth={12}
                />
                <circle
                  cx={center}
                  cy={center}
                  r={ring.r}
                  fill="none"
                  stroke={ring.color}
                  strokeWidth={12}
                  strokeLinecap="round"
                  strokeDasharray={circ}
                  strokeDashoffset={offset}
                  style={{
                    transition: 'stroke-dashoffset 700ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
              </g>
            );
          })}
        </svg>

        <div className="space-y-2 text-left">
          {rings.map((ring) => (
            <div key={ring.label} className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: ring.color }}
              />
              <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                {ring.label}
              </span>
              <span className="font-mono text-xs font-semibold tabular-nums text-zinc-900 dark:text-zinc-100">
                {ring.value}%
              </span>
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={() => setReplayKey((k) => k + 1)}
        className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-medium text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
      >
        <RotateCcw className="h-3 w-3" />
        <span>Replay</span>
      </button>
    </div>
  );
}

