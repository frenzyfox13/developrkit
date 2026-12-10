// ============================================================================
// SpotlightTiltCard — Mouse-Tracking 3D Perspective & Radial Spotlight Card
// Features:
//   - Smooth pointer-driven 3D perspective tilt (rotateX / rotateY)
//   - Dynamic radial spotlight glare layer following cursor coordinates
//   - Respects prefers-reduced-motion (disables tilt while keeping glow)
// Customize card copy, radius, tilt range, or specular opacity below.
// ============================================================================

import { useRef, useState } from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';

export default function SpotlightTiltCard({
  maxTilt = 14,
  glareOpacity = 0.28,
  spotlightSize = 260,
  radius = 16,
  title = 'Interactive 3D Spotlight Card',
  subtitle = 'Move your cursor across the card to track 3D perspective tilt and radial specular glare.',
}) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const handleMouseMove = (event) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const xPct = Math.max(0, Math.min(100, ((event.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((event.clientY - rect.top) / rect.height) * 100));
    setCoords({ x: xPct, y: yPct, active: true });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, x: 50, y: 50, active: false }));
  };

  const tilt = Number(maxTilt) || 14;
  const rotY = !reducedMotion && coords.active ? ((coords.x - 50) / 50) * tilt : 0;
  const rotX = !reducedMotion && coords.active ? -((coords.y - 50) / 50) * tilt : 0;

  return (
    <div className="flex w-full items-center justify-center py-4">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative w-full max-w-md overflow-hidden border border-zinc-200 bg-white p-6 shadow-xl transition-transform duration-200 ease-out dark:border-zinc-800 dark:bg-zinc-900"
        style={{
          borderRadius: `${Math.max(0, Number(radius) || 16)}px`,
          transform: `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Radial Cursor Spotlight Layer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          style={{
            opacity: coords.active ? Math.min(1, Math.max(0, Number(glareOpacity) || 0.28)) : 0,
            background: `radial-gradient(${Number(spotlightSize) || 260}px circle at ${coords.x}% ${coords.y}%, rgba(99, 102, 241, 0.55), rgba(6, 182, 212, 0.22) 45%, transparent 80%)`,
          }}
        />

        <div className="relative z-10 space-y-4">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[11px] font-medium text-indigo-700 dark:border-indigo-900/60 dark:bg-indigo-950/60 dark:text-indigo-300">
              <Sparkles className="h-3 w-3 shrink-0" />
              <span>Spatial Surface</span>
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>

          <div>
            <h4 className="text-base font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
              {title}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
              {subtitle}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-zinc-100 pt-3 font-mono text-[10px] text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
            <span>Tilt: ±{tilt}°</span>
            <span>Radius: {radius}px</span>
          </div>
        </div>
      </div>
    </div>
  );
}

