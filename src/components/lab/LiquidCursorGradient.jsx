// ============================================================================
// LiquidCursorGradient — Mouse-Tracking Liquid Gradient Hero Canvas
// Pure HTML5 Canvas fluid radial blend reacting softly to pointer movement.
// Zero external dependencies; ideal for landing heroes and bento spotlights.
// ============================================================================

import { useEffect, useRef } from 'react';

export default function LiquidCursorGradient({
  headline = 'Liquid cursor gradients',
  subtext = 'Move your cursor across the canvas',
  colorA = '#6366f1',
  colorB = '#ec4899',
  colorC = '#14b8a6',
  backdrop = '#18181b',
  speed = 0.8,
  height = 300,
}) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0.5, y: 0.45, tx: 0.5, ty: 0.45 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const parent = canvas.parentElement;

    const resize = () => {
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let rafId = 0;
    const start = performance.now();
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const draw = (now) => {
      const w = parent?.clientWidth || 600;
      const h = parent?.clientHeight || height;
      const t = ((now - start) / 1000) * speed;
      const p = pointerRef.current;

      // Smooth spring lerp toward pointer
      p.x += (p.tx - p.x) * 0.06;
      p.y += (p.ty - p.y) * 0.06;

      ctx.fillStyle = backdrop;
      ctx.fillRect(0, 0, w, h);

      ctx.globalCompositeOperation = 'screen';

      const blobs = [
        { x: p.x * w, y: p.y * h, r: Math.max(w, h) * 0.46, color: colorA },
        {
          x: w * (0.28 + Math.sin(t * 0.7) * 0.16),
          y: h * (0.35 + Math.cos(t * 0.55) * 0.18),
          r: Math.max(w, h) * 0.48,
          color: colorB,
        },
        {
          x: w * (0.72 + Math.cos(t * 0.6) * 0.14),
          y: h * (0.68 + Math.sin(t * 0.5) * 0.16),
          r: Math.max(w, h) * 0.44,
          color: colorC,
        },
      ];

      blobs.forEach((b) => {
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        g.addColorStop(0, `${b.color}cc`);
        g.addColorStop(0.55, `${b.color}44`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      });

      ctx.globalCompositeOperation = 'source-over';

      if (!reduceMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    window.addEventListener('resize', resize);
    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [colorA, colorB, colorC, backdrop, speed, height]);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.tx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    pointerRef.current.ty = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
  };

  return (
    <div
      onPointerMove={handleMove}
      style={{ height }}
      className="relative flex w-full max-w-xl flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/15 text-center shadow-2xl"
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      <div className="relative z-10 px-6">
        <span className="inline-flex items-center rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
          Interactive Shader
        </span>
        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white drop-shadow-sm sm:text-3xl">
          {headline}
        </h3>
        <p className="mt-1.5 text-xs text-white/75 sm:text-sm">{subtext}</p>
      </div>
    </div>
  );
}

