// ============================================================================
// WireframeOrbPill — Draggable 3D Wireframe Sphere Status Pill (Pure Canvas)
// Study inspired by open-source AI thinking indicators — zero three.js needed.
// Visitors can drag the wireframe sphere directly to spin it with inertia.
// ============================================================================

import { useEffect, useRef } from 'react';

export default function WireframeOrbPill({
  label = 'analyzing...',
  ringCount = 7,
  speed = 1,
  size = 34,
  strokeColor = '#18181b',
}) {
  const canvasRef = useRef(null);
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, vx: 0.012, vy: 0.004, rx: 0.45, ry: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    let rafId = 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const project = (x, y, z, rx, ry, radius, cx, cy) => {
      // Rotate Y
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;
      // Rotate X
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;
      const scale = 2.8 / (2.8 - z2 * 0.45);
      return { px: cx + x1 * radius * scale, py: cy + y2 * radius * scale, depth: z2 };
    };

    const drawRing = (pts, cx, cy, rx, ry, radius) => {
      ctx.beginPath();
      pts.forEach((p, idx) => {
        const proj = project(p.x, p.y, p.z, rx, ry, radius, cx, cy);
        if (idx === 0) ctx.moveTo(proj.px, proj.py);
        else ctx.lineTo(proj.px, proj.py);
      });
      ctx.closePath();
      ctx.stroke();
    };

    const render = () => {
      const state = dragRef.current;
      if (!state.active && !reduceMotion) {
        state.ry += state.vx * speed;
        state.rx += state.vy * speed;
        // Softly settle back toward calm idle spin
        state.vx += (0.014 - state.vx) * 0.04;
        state.vy += (0.005 - state.vy) * 0.04;
      }

      const cx = size / 2;
      const cy = size / 2;
      const radius = size * 0.42;

      ctx.clearRect(0, 0, size, size);
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 0.85;
      ctx.globalAlpha = 0.82;

      const count = Math.max(3, Math.round(ringCount));
      const segments = 32;

      for (let i = 0; i < count; i += 1) {
        const tilt = (i / count) * Math.PI;
        const pts = [];
        for (let s = 0; s < segments; s += 1) {
          const theta = (s / segments) * Math.PI * 2;
          const x = Math.cos(theta);
          const y = Math.sin(theta) * Math.cos(tilt);
          const z = Math.sin(theta) * Math.sin(tilt);
          pts.push({ x, y, z });
        }
        ctx.globalAlpha = 0.35 + (i % 2 === 0 ? 0.45 : 0.2);
        drawRing(pts, cx, cy, state.rx, state.ry, radius);
      }

      if (!reduceMotion || state.active) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [ringCount, speed, size, strokeColor]);

  const handlePointerDown = (e) => {
    dragRef.current.active = true;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    dragRef.current.ry += dx * 0.02;
    dragRef.current.rx += dy * 0.02;
    dragRef.current.vx = Math.max(-0.08, Math.min(0.08, dx * 0.008));
    dragRef.current.vy = Math.max(-0.08, Math.min(0.08, dy * 0.008));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div
      className="inline-flex min-w-[200px] select-none items-center gap-3 rounded-full border border-zinc-200/80 bg-white px-4 py-2.5 shadow-[0_10px_30px_rgba(15,23,42,0.08)] dark:border-zinc-700/80 dark:bg-zinc-900 dark:shadow-[0_12px_32px_rgba(0,0,0,0.45)]"
      role="status"
      aria-live="polite"
    >
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        style={{ width: size, height: size }}
        className="shrink-0 cursor-grab touch-none active:cursor-grabbing dark:invert"
        title="Drag to spin wireframe sphere"
        aria-label="Interactive spinning wireframe sphere"
      />
      <span className="text-sm font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
        {label}
      </span>
    </div>
  );
}

