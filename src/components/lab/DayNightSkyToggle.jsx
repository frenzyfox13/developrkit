// ============================================================================
// DayNightSkyToggle — Animated Sun/Clouds <-> Moon/Stars Pill Toggle
// Tactile CSS-only sky theme switcher with zero dependencies.
// ============================================================================

import { useState } from 'react';

export default function DayNightSkyToggle({
  initialDark = false,
  scale = 1.15,
  onChange,
}) {
  const [isNight, setIsNight] = useState(initialDark);

  const toggle = () => {
    const next = !isNight;
    setIsNight(next);
    if (onChange) onChange(next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      role="switch"
      aria-checked={isNight}
      aria-label={isNight ? 'Switch to daytime' : 'Switch to nighttime'}
      style={{ transform: `scale(${scale})` }}
      className={`relative h-11 w-[88px] overflow-hidden rounded-full border p-1 transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-sky-400/60 ${
        isNight
          ? 'border-slate-700 bg-gradient-to-b from-slate-900 to-indigo-950 shadow-[inset_0_2px_8px_rgba(0,0,0,0.6)]'
          : 'border-sky-300 bg-gradient-to-b from-sky-400 to-sky-200 shadow-[inset_0_2px_8px_rgba(14,116,144,0.2)]'
      }`}
    >
      {/* Stars (Night) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          isNight ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span className="absolute left-3 top-2.5 h-1 w-1 rounded-full bg-white shadow-[0_0_4px_#fff]" />
        <span className="absolute left-6 top-6 h-0.5 w-0.5 rounded-full bg-white/80" />
        <span className="absolute left-9 top-3 h-1 w-1 rounded-full bg-amber-100" />
        <span className="absolute left-5 top-8 h-0.5 w-0.5 rounded-full bg-white/90" />
      </span>

      {/* Soft Clouds (Day) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-all duration-500 ${
          isNight ? 'translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <span className="absolute bottom-[-4px] right-2 h-5 w-8 rounded-full bg-white/90" />
        <span className="absolute bottom-[-6px] right-7 h-4 w-7 rounded-full bg-white/75" />
      </span>

      {/* Sun / Moon Orb */}
      <span
        aria-hidden="true"
        className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full shadow-md transition-transform duration-500 ease-out ${
          isNight
            ? 'translate-x-[42px] bg-gradient-to-br from-slate-100 to-slate-300 shadow-[0_0_12px_rgba(226,232,240,0.45)]'
            : 'translate-x-0 bg-gradient-to-br from-amber-200 via-yellow-300 to-amber-400 shadow-[0_0_14px_rgba(251,191,36,0.75)]'
        }`}
      >
        {/* Moon craters */}
        <span
          className={`absolute left-2 top-2.5 h-2 w-2 rounded-full bg-slate-400/50 transition-opacity duration-300 ${
            isNight ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <span
          className={`absolute bottom-2 right-2.5 h-1.5 w-1.5 rounded-full bg-slate-400/40 transition-opacity duration-300 ${
            isNight ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </span>
    </button>
  );
}

