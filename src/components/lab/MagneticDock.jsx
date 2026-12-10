// ============================================================================
// MagneticDock — macOS-Style Pointer Magnification Dock (Lucide Icons)
// Features:
//   - Smooth Gaussian / cosine distance falloff scaling icons as pointer glides
//   - Floating hover tooltips + tactile vertical lift
//   - Configurable base size, max magnification, distance radius, and icon gap
// Customize dock items, colors, or magnification physics below.
// ============================================================================

import { useRef, useState } from 'react';
import {
  Home,
  FolderKanban,
  Terminal,
  Sparkles,
  Palette,
  Compass,
  Settings,
} from 'lucide-react';

const DOCK_ITEMS = [
  { id: 'home', label: 'Home', Icon: Home, accent: 'text-zinc-900 dark:text-zinc-100' },
  { id: 'projects', label: 'Projects', Icon: FolderKanban, accent: 'text-indigo-500' },
  { id: 'terminal', label: 'Terminal', Icon: Terminal, accent: 'text-emerald-500' },
  { id: 'ai', label: 'AI Studio', Icon: Sparkles, accent: 'text-violet-500' },
  { id: 'colors', label: 'Palettes', Icon: Palette, accent: 'text-rose-500' },
  { id: 'explore', label: 'Explore', Icon: Compass, accent: 'text-sky-500' },
  { id: 'settings', label: 'Settings', Icon: Settings, accent: 'text-amber-500' },
];

export default function MagneticDock({
  baseSize = 44,
  magnification = 1.75,
  distance = 130,
  gap = 10,
}) {
  const dockRef = useRef(null);
  const itemRefs = useRef([]);
  const [pointerX, setPointerX] = useState(null);
  const [activeId, setActiveId] = useState(null);

  const safeBase = Math.max(28, Math.min(64, Number(baseSize) || 44));
  const safeMag = Math.max(1, Math.min(2.6, Number(magnification) || 1.75));
  const safeDist = Math.max(60, Math.min(240, Number(distance) || 130));
  const safeGap = Math.max(4, Math.min(24, Number(gap) || 10));

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const computeSize = (index) => {
    if (reducedMotion || pointerX === null) return safeBase;
    const itemEl = itemRefs.current[index];
    if (!itemEl) return safeBase;

    const rect = itemEl.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    const dist = Math.abs(pointerX - center);
    if (dist >= safeDist) return safeBase;

    // Smooth cosine bell curve falloff from 1 at center to 0 at distance edge
    const ratio = (Math.cos((dist / safeDist) * Math.PI) + 1) / 2;
    return safeBase + (safeBase * (safeMag - 1)) * ratio;
  };

  return (
    <div className="flex w-full flex-col items-center justify-center py-10">
      <div
        ref={dockRef}
        onMouseMove={(event) => setPointerX(event.clientX)}
        onMouseLeave={() => {
          setPointerX(null);
          setActiveId(null);
        }}
        className="flex items-end rounded-2xl border border-zinc-200 bg-white/85 px-3.5 py-2.5 shadow-xl backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-900/85"
        style={{ gap: `${safeGap}px`, minHeight: `${safeBase + 22}px` }}
      >
        {DOCK_ITEMS.map((item, idx) => {
          const Icon = item.Icon;
          const size = computeSize(idx);
          const lift = Math.max(0, (size - safeBase) * 0.28);
          const isHovered = activeId === item.id;

          return (
            <button
              key={item.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              type="button"
              onMouseEnter={() => setActiveId(item.id)}
              onClick={() => setActiveId(item.id)}
              aria-label={item.label}
              className="group relative flex shrink-0 items-center justify-center rounded-xl border border-zinc-200 bg-zinc-50 shadow-sm transition-[width,height,transform] duration-150 ease-out hover:border-zinc-300 dark:border-zinc-700/80 dark:bg-zinc-800/90 dark:hover:border-zinc-600"
              style={{
                width: `${size.toFixed(1)}px`,
                height: `${size.toFixed(1)}px`,
                transform: `translateY(-${lift.toFixed(1)}px)`,
              }}
            >
              {isHovered && (
                <span className="pointer-events-none absolute -top-8 whitespace-nowrap rounded-md border border-zinc-200 bg-zinc-900 px-2 py-0.5 text-[10px] font-medium text-white shadow dark:border-zinc-700 dark:bg-zinc-100 dark:text-zinc-900">
                  {item.label}
                </span>
              )}
              <Icon
                className={`shrink-0 transition-transform ${item.accent}`}
                style={{
                  width: `${Math.round(size * 0.46)}px`,
                  height: `${Math.round(size * 0.46)}px`,
                }}
              />
            </button>
          );
        })}
      </div>
      <p className="mt-4 text-center text-[11px] text-zinc-500 dark:text-zinc-400">
        Glide pointer horizontally across the dock icons to test magnification physics.
      </p>
    </div>
  );
}

