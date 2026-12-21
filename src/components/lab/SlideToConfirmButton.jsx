// ============================================================================
// SlideToConfirmButton — Tactile Drag-to-Confirm Pill Action
// Pure React + pointer events with spring-back feel and crisp check morph.
// Zero dependencies; ideal for destructive actions, payments, or launches.
// ============================================================================

import { useRef, useState } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';

export default function SlideToConfirmButton({
  label = 'Slide to deploy',
  confirmedLabel = 'Deployed successfully',
  accentColor = '#10b981',
  width = 276,
}) {
  const trackRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [confirmed, setConfirmed] = useState(false);

  const KNOB_SIZE = 44;
  const maxTravel = Math.max(80, width - KNOB_SIZE - 8);

  const updateFromClientX = (clientX) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return;
    const raw = clientX - rect.left - KNOB_SIZE / 2 - 4;
    const clamped = Math.max(0, Math.min(maxTravel, raw));
    setProgress(clamped / maxTravel);
  };

  const handlePointerDown = (e) => {
    if (confirmed) return;
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!dragging || confirmed) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    if (!dragging || confirmed) return;
    setDragging(false);
    if (progress > 0.84) {
      setProgress(1);
      setConfirmed(true);
    } else {
      setProgress(0);
    }
  };

  const reset = () => {
    setConfirmed(false);
    setProgress(0);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        ref={trackRef}
        style={{ width }}
        className="relative flex h-[52px] select-none items-center overflow-hidden rounded-full border border-zinc-200 bg-zinc-100 p-1 shadow-inner dark:border-zinc-700 dark:bg-zinc-900"
      >
        {/* Dynamic fill track */}
        <div
          style={{
            width: confirmed ? '100%' : `${Math.max(KNOB_SIZE, progress * maxTravel + KNOB_SIZE + 4)}px`,
            backgroundColor: confirmed ? accentColor : `${accentColor}22`,
            transition: dragging ? 'none' : 'width 260ms cubic-bezier(0.22, 1, 0.36, 1), background-color 220ms ease',
          }}
          className="absolute inset-y-1 left-1 rounded-full"
        />

        {/* Label */}
        <span
          style={{ opacity: confirmed ? 1 : Math.max(0.1, 1 - progress * 1.4) }}
          className={`pointer-events-none relative z-10 w-full text-center text-xs font-medium tracking-tight transition-opacity ${
            confirmed ? 'text-white' : 'pl-8 text-zinc-600 dark:text-zinc-300'
          }`}
        >
          {confirmed ? confirmedLabel : label}
        </span>

        {/* Draggable knob */}
        {!confirmed && (
          <button
            type="button"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            aria-label={label}
            style={{
              transform: `translateX(${progress * maxTravel}px)`,
              transition: dragging ? 'none' : 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
            className="absolute left-1 z-20 flex h-11 w-11 cursor-grab touch-none items-center justify-center rounded-full bg-zinc-900 text-white shadow-md active:cursor-grabbing dark:bg-white dark:text-zinc-900"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        )}

        {confirmed && (
          <span className="absolute right-2.5 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/25 text-white">
            <Check className="h-4 w-4" />
          </span>
        )}
      </div>

      {confirmed && (
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-medium text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
        >
          <RotateCcw className="h-3 w-3" />
          <span>Reset</span>
        </button>
      )}
    </div>
  );
}

