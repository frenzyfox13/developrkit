// ============================================================================
// HolidayStatusPill — Expressive Festive AI Status Pill (Zero-Dependency)
// Crafted inline SVG companions (Santa, Reindeer, Tree) that react to live
// status states: idle | thinking | writing | searching | done.
// Adaptive light/dark Tailwind styling, prefers-reduced-motion safe.
// Set showDemoControls={false} when embedding in a production app.
// ============================================================================

import { useState } from 'react';

const STATUS_META = {
  idle: {
    reindeer: ['waiting', 'by sleigh...'],
    santa: ['sipping', 'hot cocoa...'],
    tree: ['keeping', 'cozy...'],
  },
  thinking: {
    reindeer: ['thinking', 'route...'],
    santa: ['thinking', 'it through...'],
    tree: ['warming', 'ideas...'],
  },
  writing: {
    reindeer: ['writing', 'flight log...'],
    santa: ['writing', 'your list...'],
    tree: ['trimming', 'details...'],
  },
  searching: {
    reindeer: ['scanning', 'the skies...'],
    santa: ['checking', 'twice...'],
    tree: ['finding', 'ornaments...'],
  },
  done: {
    reindeer: ['ready for', 'takeoff!'],
    santa: ['all wrapped', 'up!'],
    tree: ['all lit', 'up!'],
  },
};

const CHARACTER_THEME = {
  reindeer: {
    badgeBg: 'bg-amber-50 border-amber-200/80 dark:bg-amber-950/40 dark:border-amber-800/50',
    glow: 'shadow-[0_0_16px_rgba(239,68,68,0.28)]',
    accentDot: 'bg-red-500',
  },
  santa: {
    badgeBg: 'bg-rose-50 border-rose-200/80 dark:bg-rose-950/40 dark:border-rose-800/50',
    glow: 'shadow-[0_0_16px_rgba(225,29,72,0.26)]',
    accentDot: 'bg-rose-500',
  },
  tree: {
    badgeBg: 'bg-emerald-50 border-emerald-200/80 dark:bg-emerald-950/40 dark:border-emerald-800/50',
    glow: 'shadow-[0_0_16px_rgba(16,185,129,0.28)]',
    accentDot: 'bg-emerald-500',
  },
};

const STATUSES = ['idle', 'thinking', 'writing', 'searching', 'done'];
const CHARACTERS = ['santa', 'reindeer', 'tree'];

function StatusIndicatorBadge({ status }) {
  if (status === 'thinking') {
    return (
      <g className="motion-safe:animate-pulse">
        <circle cx="31" cy="8.5" r="1.4" fill="#94a3b8" />
        <circle cx="34.5" cy="5.5" r="2.0" fill="#64748b" />
        <circle cx="39" cy="3" r="2.6" fill="#475569" className="dark:fill-zinc-300" />
      </g>
    );
  }

  if (status === 'writing') {
    return (
      <g transform="translate(27, 21)" className="origin-center motion-safe:animate-[wiggle_0.7s_ease-in-out_infinite]">
        {/* Crisp mini gold quill/pen */}
        <path
          d="M1 8 L3 3 L9 -2 L11 0 L6 6 Z"
          fill="#f59e0b"
          stroke="#78350f"
          strokeWidth="0.7"
          strokeLinejoin="round"
        />
        <path d="M1 8 L2.2 6.8" stroke="#18181b" strokeWidth="1" strokeLinecap="round" />
      </g>
    );
  }

  if (status === 'done') {
    return (
      <g className="motion-safe:animate-[popIn_0.35s_ease-out]">
        <path
          d="M32 4 L33.1 6.9 L36 8 L33.1 9.1 L32 12 L30.9 9.1 L28 8 L30.9 6.9 Z"
          fill="#facc15"
          stroke="#d97706"
          strokeWidth="0.5"
        />
      </g>
    );
  }

  return null;
}

function Eyes({ status, leftX, rightX, y, r = 1.45 }) {
  if (status === 'done') {
    return (
      <g stroke="#18181b" strokeWidth="1.45" strokeLinecap="round" fill="none">
        <path d={`M${leftX - 1.9} ${y + 0.5} Q${leftX} ${y - 2} ${leftX + 1.9} ${y + 0.5}`} />
        <path d={`M${rightX - 1.9} ${y + 0.5} Q${rightX} ${y - 2} ${rightX + 1.9} ${y + 0.5}`} />
      </g>
    );
  }

  const dx = status === 'searching' ? 1.05 : status === 'thinking' ? 0.5 : 0;
  const dy = status === 'thinking' ? -0.95 : status === 'writing' ? 0.65 : 0;

  return (
    <g className={status === 'searching' ? 'motion-safe:animate-[scan_1.6s_ease-in-out_infinite]' : ''}>
      <circle cx={leftX + dx} cy={y + dy} r={r} fill="#18181b" />
      <circle cx={rightX + dx} cy={y + dy} r={r} fill="#18181b" />
      <circle cx={leftX + dx + 0.45} cy={y + dy - 0.5} r="0.48" fill="#ffffff" />
      <circle cx={rightX + dx + 0.45} cy={y + dy - 0.5} r="0.48" fill="#ffffff" />
    </g>
  );
}

function SantaSvg({ status }) {
  const headClass =
    status === 'thinking'
      ? '-rotate-6 origin-[18px_22px]'
      : status === 'writing'
      ? 'translate-y-[0.5px] motion-safe:animate-[bob_0.9s_ease-in-out_infinite]'
      : status === 'done'
      ? '-translate-y-[1px] scale-[1.03] origin-center'
      : '';

  return (
    <svg viewBox="0 0 38 38" className="h-full w-full overflow-visible" aria-hidden="true">
      <g className={`transition-transform duration-300 ${headClass}`}>
        {/* Warm shoulder coat */}
        <path d="M9.5 34.5 C10.5 29.5 27.5 29.5 28.5 34.5 Z" fill="#dc2626" />
        <rect x="16.5" y="29.5" width="5" height="5" rx="1" fill="#ffffff" />

        {/* Ears */}
        <circle cx="9.2" cy="19.5" r="2.3" fill="#fdba74" />
        <circle cx="28.8" cy="19.5" r="2.3" fill="#fdba74" />

        {/* Face with soft warm tone */}
        <rect x="9.8" y="12.5" width="18.4" height="16.5" rx="8.8" fill="#fed7aa" />

        {/* Lush layered beard */}
        <path
          d="M9.2 19.8 C8.8 27.5 13 33 19 33 C25 33 29.2 27.5 28.8 19.8 C27.2 22.8 24.5 24 22.4 22.5 C21.2 23.8 16.8 23.8 15.6 22.5 C13.5 24 10.8 22.8 9.2 19.8 Z"
          fill="#ffffff"
          stroke="#e4e4e7"
          strokeWidth="0.7"
          strokeLinejoin="round"
        />

        {/* Rounded mustache */}
        <path
          d="M19 21.8 C16.6 20.6 13.6 21.2 12.8 23.2 C14.6 24.3 17.5 23.9 19 22.4 C20.5 23.9 23.4 24.3 25.2 23.2 C24.4 21.2 21.4 20.6 19 21.8 Z"
          fill="#f4f4f5"
          stroke="#e4e4e7"
          strokeWidth="0.5"
        />

        {/* Velvet curved Santa hat */}
        <path
          d="M9.8 14.8 C10.6 7.4 18.8 3.8 26.8 7.5 C28.2 8.2 29.2 9.4 29.6 11 C27.5 10.8 26 11.4 25.2 13.2 L26.5 14.8 Z"
          fill="#dc2626"
        />
        <path
          d="M12.5 11.5 C15 7.5 20.5 6.3 25 8.2"
          stroke="#ef4444"
          strokeWidth="1.2"
          strokeLinecap="round"
          fill="none"
          opacity="0.7"
        />

        {/* Hat trim */}
        <rect x="8.3" y="12.8" width="21.4" height="4.2" rx="2.1" fill="#ffffff" stroke="#e4e4e7" strokeWidth="0.7" />
        {/* Pom-pom */}
        <circle
          cx="29.8"
          cy={status === 'done' ? 9.5 : 11.2}
          r="2.4"
          fill="#ffffff"
          stroke="#e4e4e7"
          strokeWidth="0.7"
          className="transition-all duration-300"
        />

        {/* Tiny round gold wire glasses */}
        <g stroke="#d97706" strokeWidth="0.75" fill="none" opacity="0.85">
          <circle cx="15" cy="18.6" r="2.7" />
          <circle cx="23" cy="18.6" r="2.7" />
          <path d="M17.7 18.6 H20.3" />
        </g>

        {/* Expressive eyes */}
        <Eyes status={status} leftX={15} rightX={23} y={18.6} r={1.25} />

        {/* Rosy cheeks & button nose */}
        <circle cx="12.3" cy="21" r="1.35" fill="#fb7185" opacity="0.55" />
        <circle cx="25.7" cy="21" r="1.35" fill="#fb7185" opacity="0.55" />
        <circle cx="19" cy="20.7" r="1.6" fill="#f43f5e" />
        <circle cx="18.4" cy="20.1" r="0.5" fill="#ffe4e6" />
      </g>

      <StatusIndicatorBadge status={status} />
    </svg>
  );
}

function ReindeerSvg({ status }) {
  const headClass =
    status === 'thinking'
      ? 'rotate-6 origin-[19px_24px]'
      : status === 'writing'
      ? 'motion-safe:animate-[bob_0.85s_ease-in-out_infinite]'
      : status === 'done'
      ? '-translate-y-[1px] scale-[1.03] origin-center'
      : '';

  const noseBright = status === 'searching' || status === 'done';

  return (
    <svg viewBox="0 0 38 38" className="h-full w-full overflow-visible" aria-hidden="true">
      <g className={`transition-transform duration-300 ${headClass}`}>
        {/* Red scarf/collar + tiny gold bell */}
        <path d="M11 30.2 C14.5 32.8 23.5 32.8 27 30.2 L25.5 33.8 C22 35.2 16 35.2 12.5 33.8 Z" fill="#dc2626" />
        <circle cx="19" cy="33.8" r="2.1" fill="#facc15" stroke="#b45309" strokeWidth="0.6" />
        <circle cx="19" cy="34.1" r="0.45" fill="#78350f" />

        {/* Sculpted antlers */}
        <g stroke="#78350f" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M12.5 12.5 C10 8.5 7 6.5 5.5 4.2" />
          <path d="M9.2 8.2 L10.8 4.8" />
          <path d="M8 7 L5 7.6" />

          <path d="M25.5 12.5 C28 8.5 31 6.5 32.5 4.2" />
          <path d="M28.8 8.2 L27.2 4.8" />
          <path d="M30 7 L33 7.6" />
        </g>

        {/* Ears with soft inner pink */}
        <g className={status === 'searching' ? 'motion-safe:animate-[wiggle_1s_ease-in-out_infinite]' : ''}>
          <ellipse cx="9.2" cy="15.8" rx="3.8" ry="2.1" transform="rotate(-24 9.2 15.8)" fill="#b45309" />
          <ellipse cx="9.4" cy="16" rx="2.1" ry="1.0" transform="rotate(-24 9.4 16)" fill="#fdba74" />
        </g>
        <g>
          <ellipse cx="28.8" cy="15.8" rx="3.8" ry="2.1" transform="rotate(24 28.8 15.8)" fill="#b45309" />
          <ellipse cx="28.6" cy="16" rx="2.1" ry="1.0" transform="rotate(24 28.6 16)" fill="#fdba74" />
        </g>

        {/* Soft fur head */}
        <rect x="10.2" y="11.5" width="17.6" height="19.5" rx="8.8" fill="#d97706" />
        {/* Forehead cream tuft */}
        <path d="M16.2 11.8 Q19 9.2 21.8 11.8 Q19 14 16.2 11.8 Z" fill="#f59e0b" />

        {/* Cream muzzle */}
        <ellipse cx="19" cy="24.8" rx="6.8" ry="4.9" fill="#fef3c7" />
        {/* Subtle smile */}
        <path
          d={
            status === 'done'
              ? 'M16.4 26.8 Q19 29.2 21.6 26.8'
              : 'M16.8 27.1 Q19 28.3 21.2 27.1'
          }
          stroke="#78350f"
          strokeWidth="1"
          strokeLinecap="round"
          fill="none"
        />

        {/* Expressive eyes */}
        <Eyes status={status} leftX={15} rightX={23} y={18.6} r={1.55} />

        {/* Glowing red nose halo */}
        <circle
          cx="19"
          cy="22.8"
          r={noseBright ? 5.6 : 4.2}
          fill="#ef4444"
          opacity={noseBright ? 0.34 : 0.16}
          className="transition-all duration-300 motion-safe:animate-pulse"
        />
        <circle cx="19" cy="22.8" r="2.8" fill="#ef4444" />
        <ellipse cx="18.1" cy="21.9" rx="0.95" ry="0.6" fill="#fecaca" />
      </g>

      <StatusIndicatorBadge status={status} />
    </svg>
  );
}

function TreeSvg({ status }) {
  const starScale = status === 'done' || status === 'searching' ? 'scale-110' : 'scale-100';

  return (
    <svg viewBox="0 0 38 38" className="h-full w-full overflow-visible" aria-hidden="true">
      {/* Ground snow */}
      <ellipse cx="19" cy="33.5" rx="11.5" ry="2.2" fill="#e2e8f0" className="dark:fill-zinc-700" />
      {/* Trunk */}
      <rect x="16.5" y="28.5" width="5" height="5" rx="1.2" fill="#92400e" />
      {/* Layered pine tiers */}
      <path d="M19 14.5 L31 29.2 H7 Z" fill="#047857" />
      <path d="M19 10 L28 21.8 H10 Z" fill="#059669" />
      <path d="M19 6 L25 15 H13 Z" fill="#10b981" />
      {/* Golden garland arcs */}
      <path d="M14.2 14.8 Q19 17 23.8 14.8" stroke="#fde68a" strokeWidth="1" fill="none" strokeLinecap="round" />
      <path d="M11.6 21.5 Q19 24.4 26.4 21.5" stroke="#fde68a" strokeWidth="1.1" fill="none" strokeLinecap="round" />
      {/* Top star */}
      <g className={`origin-[19px_5.2px] transition-transform duration-300 ${starScale}`}>
        <path
          d="M19 1.6 L20 4.2 L22.8 4.4 L20.6 6.2 L21.3 8.9 L19 7.4 L16.7 8.9 L17.4 6.2 L15.2 4.4 L18 4.2 Z"
          fill="#facc15"
        />
      </g>
      {/* Twinkling bulbs */}
      <circle cx="15.2" cy="19.2" r="1.45" fill="#ef4444" className="motion-safe:animate-pulse" />
      <circle cx="22.8" cy="18.6" r="1.35" fill="#60a5fa" />
      <circle cx="13.2" cy="26" r="1.5" fill="#fde047" className={status === 'writing' ? 'motion-safe:animate-ping' : ''} />
      <circle cx="19.2" cy="25.2" r="1.55" fill="#fb7185" className="motion-safe:animate-pulse" />
      <circle cx="24.8" cy="26.2" r="1.35" fill="#38bdf8" />
      <StatusIndicatorBadge status={status} />
    </svg>
  );
}

export default function HolidayStatusPill({
  character = 'santa',
  status = 'thinking',
  label,
  highlight,
  iconSize = 36,
  showDemoControls = true,
}) {
  const [activeChar, setActiveChar] = useState(
    CHARACTER_THEME[character] ? character : 'santa'
  );
  const [activeStatus, setActiveStatus] = useState(
    STATUS_META[status] ? status : 'thinking'
  );

  const theme = CHARACTER_THEME[activeChar];
  const [defaultLabel, defaultHighlight] = STATUS_META[activeStatus][activeChar];

  return (
    <div className="inline-flex flex-col items-center gap-4">
      <style>{`
        @keyframes bob {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-1.6px); }
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(-6deg); }
          50% { transform: rotate(8deg); }
        }
        @keyframes scan {
          0%, 100% { transform: translateX(-0.9px); }
          50% { transform: translateX(0.9px); }
        }
        @keyframes popIn {
          0% { transform: scale(0.5); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>

      {/* Main Status Pill */}
      <div
        className="inline-flex select-none items-center gap-3 rounded-full border border-zinc-200/80 bg-white px-4 py-2 pr-5 shadow-[0_10px_30px_rgba(15,23,42,0.08)] transition-all duration-300 hover:scale-[1.02] dark:border-zinc-700/80 dark:bg-zinc-900 dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
        role="status"
        aria-live="polite"
      >
        <div
          style={{ width: iconSize, height: iconSize }}
          className={`relative flex shrink-0 items-center justify-center rounded-full border p-0.5 transition-all duration-300 ${theme.badgeBg} ${theme.glow}`}
        >
          {activeChar === 'santa' && <SantaSvg status={activeStatus} />}
          {activeChar === 'reindeer' && <ReindeerSvg status={activeStatus} />}
          {activeChar === 'tree' && <TreeSvg status={activeStatus} />}
        </div>

        <span className="text-sm tracking-tight text-zinc-500 dark:text-zinc-400">
          {label ?? defaultLabel}{' '}
          <span className="font-medium text-zinc-900 dark:text-zinc-100">
            {highlight ?? defaultHighlight}
          </span>
        </span>
      </div>

      {/* Interactive Demo Controls (for Lab preview) */}
      {showDemoControls && (
        <div className="flex flex-wrap items-center justify-center gap-1.5">
          <div className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900/80">
            {CHARACTERS.map((char) => (
              <button
                key={char}
                type="button"
                onClick={() => setActiveChar(char)}
                className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium capitalize transition-colors ${
                  activeChar === char
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {char}
              </button>
            ))}
          </div>

          <div className="inline-flex items-center rounded-full border border-zinc-200 bg-zinc-50 p-0.5 dark:border-zinc-800 dark:bg-zinc-900/80">
            {STATUSES.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setActiveStatus(st)}
                className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-medium capitalize transition-colors ${
                  activeStatus === st
                    ? 'bg-white text-zinc-900 shadow-sm dark:bg-zinc-800 dark:text-zinc-100'
                    : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

