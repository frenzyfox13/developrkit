// ============================================================================
// CharacterScrambleText — Kinetic Letter-Scramble Reveal Headline
// Pure React micro-interaction: hovers or clicks resolve gibberish smoothly
// into crisp copy. Zero dependencies; great for hero tags and CTAs.
// ============================================================================

import { useEffect, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!#$%&*';

export default function CharacterScrambleText({
  text = 'CRAFTED FOR BUILDERS',
  speed = 32,
}) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef(null);

  const runScramble = () => {
    clearInterval(timerRef.current);
    let iteration = 0;

    timerRef.current = setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((char, idx) => {
            if (char === ' ') return ' ';
            if (idx < iteration) return text[idx];
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join('')
      );

      iteration += 0.45;
      if (iteration >= text.length) {
        setDisplay(text);
        clearInterval(timerRef.current);
      }
    }, Math.max(12, speed));
  };

  useEffect(() => {
    setDisplay(text);
    return () => clearInterval(timerRef.current);
  }, [text]);

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        type="button"
        onMouseEnter={runScramble}
        onClick={runScramble}
        className="group inline-flex cursor-pointer items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-6 py-4 font-mono text-xl font-semibold tracking-[0.06em] text-zinc-900 shadow-sm transition-all hover:border-zinc-300 hover:shadow-md sm:text-2xl dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700"
      >
        <span>{display}</span>
      </button>
      <button
        type="button"
        onClick={runScramble}
        className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1 text-[11px] font-medium text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300"
      >
        <RefreshCw className="h-3 w-3" />
        <span>Hover text or replay</span>
      </button>
    </div>
  );
}

