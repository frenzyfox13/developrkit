// ============================================================================
// AiStatusOrbPill — Zero-Dependency Floating AI Status Pill with Plasma Orb
// Inspired by modern AI companion status chips & open-source shader studies.
// Renders a glowing liquid orb inside a crisp floating pill using pure Canvas.
// Edit default labels, orb palette colors, or size via props below.
// ============================================================================

import { useEffect, useRef } from 'react';

export default function AiStatusOrbPill({
  label = 'manifesting',
  highlight = 'vibes...',
  primaryColor = '#1d4ed8',
  accentColor = '#60a5fa',
  orbSize = 26,
  speed = 1,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = Math.max(18, orbSize);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    let rafId = 0;
    let start = performance.now();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const draw = (now) => {
      const t = ((now - start) / 1000) * speed;
      const cx = size / 2;
      const cy = size / 2;
      const r = size / 2 - 1;

      ctx.clearRect(0, 0, size, size);
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.clip();

      // Deep core radial base
      const baseGrad = ctx.createRadialGradient(
        cx - r * 0.2,
        cy - r * 0.25,
        r * 0.08,
        cx,
        cy,
        r
      );
      baseGrad.addColorStop(0, accentColor);
      baseGrad.addColorStop(0.55, primaryColor);
      baseGrad.addColorStop(1, '#0b1026');
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, size, size);

      // Swirling diagonal liquid plasma ribbons
      ctx.globalCompositeOperation = 'screen';
      for (let i = 0; i < 3; i += 1) {
        const phase = t * (1.2 + i * 0.35) + i * 2.1;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(Math.sin(phase * 0.5) * 0.6 - 0.35);
        const yOffset = Math.sin(phase) * r * 0.36;
        const ribbonGrad = ctx.createLinearGradient(-r, yOffset - r * 0.3, r, yOffset + r * 0.3);
        ribbonGrad.addColorStop(0, 'rgba(255,255,255,0)');
        ribbonGrad.addColorStop(0.5, i === 1 ? 'rgba(255,255,255,0.68)' : `${accentColor}bb`);
        ribbonGrad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = ribbonGrad;
        ctx.beginPath();
        ctx.ellipse(0, yOffset, r * 1.35, r * (0.28 + i * 0.05), 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Crisp specular glass rim
      ctx.globalCompositeOperation = 'source-over';
      const gloss = ctx.createRadialGradient(
        cx - r * 0.35,
        cy - r * 0.38,
        0,
        cx - r * 0.35,
        cy - r * 0.38,
        r * 0.65
      );
      gloss.addColorStop(0, 'rgba(255,255,255,0.72)');
      gloss.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = gloss;
      ctx.fillRect(0, 0, size, size);

      ctx.restore();

      // Subtle outer luminous ring
      ctx.beginPath();
      ctx.arc(cx, cy, r - 0.4, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 0.8;
      ctx.stroke();

      if (!reduceMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(rafId);
  }, [primaryColor, accentColor, orbSize, speed]);

  return (
    <div
      className="inline-flex select-none items-center gap-3 rounded-full border border-zinc-200/80 bg-white px-4 py-2.5 shadow-[0_10px_30px_rgba(15,23,42,0.08)] transition-transform duration-300 hover:scale-[1.02] dark:border-zinc-700/80 dark:bg-zinc-900 dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
      role="status"
      aria-live="polite"
    >
      <canvas
        ref={canvasRef}
        style={{ width: orbSize, height: orbSize }}
        className="shrink-0 rounded-full shadow-[0_0_14px_rgba(37,99,235,0.35)]"
        aria-hidden="true"
      />
      <span className="text-sm tracking-tight text-zinc-500 dark:text-zinc-400">
        {label}{' '}
        <span className="font-medium text-zinc-900 dark:text-zinc-100">
          {highlight}
        </span>
      </span>
    </div>
  );
}

