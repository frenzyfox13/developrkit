// ============================================================================
// NumberTicker — Smooth Intersection-Observed Animated Counter
// Animates via requestAnimationFrame with cubic-out easing when scrolled into
// view, supports decimals, prefix/suffix, prefers-reduced-motion & Replay.
// Tunable props: targetValue, decimals, duration, prefix, suffix, label.
// ============================================================================

import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';

export default function NumberTicker({
  targetValue = 48250,
  decimals = 0,
  duration = 1400,
  prefix = '$',
  suffix = '+',
  label = 'Monthly Revenue Tracked',
  // Set true on static card thumbnails so the finished figure renders immediately
  initialComplete = false,
}) {
  const safeTarget = Number(targetValue) || 0;
  const safeDecimals = Math.max(0, Math.min(3, Math.round(Number(decimals) || 0)));
  const safeDuration = Math.max(250, Math.min(4000, Number(duration) || 1400));

  const containerRef = useRef(null);
  const [displayValue, setDisplayValue] = useState(() =>
    initialComplete ? safeTarget : 0
  );
  const [runKey, setRunKey] = useState(0);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEntered) return undefined;
    if (initialComplete && runKey === 0) {
      setDisplayValue(safeTarget);
      return undefined;
    }

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setDisplayValue(safeTarget);
      return undefined;
    }

    let rafId = 0;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / safeDuration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(safeTarget * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    setDisplayValue(0);
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [hasEntered, initialComplete, safeTarget, safeDuration, runKey]);

  const formatted = displayValue.toLocaleString(undefined, {
    minimumFractionDigits: safeDecimals,
    maximumFractionDigits: safeDecimals,
  });

  return (
    <div
      ref={containerRef}
      className="mx-auto flex w-full max-w-sm flex-col items-center rounded-2xl border border-zinc-200 bg-white p-6 text-center shadow-sm dark:border-zinc-800 dark:bg-zinc-950"
    >
      <span className="text-[11px] font-medium uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
        {label}
      </span>

      <div className="mt-2 font-mono text-4xl font-bold tracking-tight tabular-nums text-zinc-900 dark:text-zinc-100">
        {prefix}
        {formatted}
        {suffix}
      </div>

      <button
        type="button"
        onClick={() => {
          setHasEntered(true);
          setRunKey((k) => k + 1);
        }}
        className="mt-4 inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
      >
        <RotateCcw className="h-3 w-3 shrink-0" />
        <span>Replay Counter</span>
      </button>
    </div>
  );
}

