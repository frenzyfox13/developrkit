// ============================================================================
// ClosingTiles — 3D Turning Sphere Mosaic + WebGL Shader CTA Button
// © 2026 Andrii Boichuk · https://aboichuk.com · Code: MIT License, keep this notice · ref ab-fbf82ebd
//
// Zero-dependency React JSX port with:
//   - Mouse-drag + pointer hover boost on a 3D spherical tile cloud
//   - Inline WebGL GLSL shader-powered CTA button in the center
//   - IntersectionObserver offscreen pause & prefers-reduced-motion support
//   - Gradient tile fallback via img onError so broken/slow images look crisp
// Customize tile images, props defaults, or shader colors below.
// ============================================================================

import { useEffect, useMemo, useRef, useState } from 'react';

const SAMPLE_TILE_ART = [
  { label: 'UI', grad: 'linear-gradient(135deg, #6366f1, #8b5cf6)', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=240&q=70' },
  { label: '3D', grad: 'linear-gradient(135deg, #06b6d4, #3b82f6)', url: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=240&q=70' },
  { label: 'GL', grad: 'linear-gradient(135deg, #ec4899, #f43f5e)', url: 'https://images.unsplash.com/photo-1557682250-33bd709cbe85?auto=format&fit=crop&w=240&q=70' },
  { label: 'FX', grad: 'linear-gradient(135deg, #10b981, #059669)', url: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=240&q=70' },
  { label: 'UX', grad: 'linear-gradient(135deg, #f59e0b, #ea580c)', url: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=240&q=70' },
  { label: 'AI', grad: 'linear-gradient(135deg, #8b5cf6, #ec4899)', url: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&w=240&q=70' },
];

const CTA_VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const CTA_FRAGMENT_SHADER = `
  precision mediump float;
  uniform float u_time;
  uniform vec2 u_resolution;

  void main() {
    vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
    float wave1 = sin(uv.x * 5.0 + u_time * 1.4) * 0.5 + 0.5;
    float wave2 = cos(uv.y * 4.0 - u_time * 1.1 + uv.x * 2.0) * 0.5 + 0.5;
    vec3 colA = vec3(0.36, 0.38, 0.96);
    vec3 colB = vec3(0.08, 0.72, 0.85);
    vec3 colC = vec3(0.92, 0.28, 0.60);
    vec3 col = mix(colA, colB, wave1);
    col = mix(col, colC, wave2 * 0.45);
    gl_FragColor = vec4(col, 1.0);
  }
`;

function compileShader(gl, type, source) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export default function ClosingTiles({
  title = 'Ship Interfaces That Feel Alive',
  ctaLabel = 'Launch Studio',
  ctaSub = 'Click to explore · Zero dependencies',
  speed = 0.35,
  boost = 2.4,
  rows = 5,
  fov = 820,
  fill = 0.80,
  background = '#09090b',
  height = 380,
  onCtaClick,
}) {
  const containerRef = useRef(null);
  const tilesLayerRef = useRef(null);
  const ctaCanvasRef = useRef(null);

  const isVisibleRef = useRef(true);
  const isHoveringRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0, rotY: 0, rotX: 0 });
  const rotationRef = useRef({ x: -8, y: 0 });
  const [failedTiles, setFailedTiles] = useState({});

  // Build evenly distributed latitude/longitude points across a sphere
  const sphereTiles = useMemo(() => {
    const safeRows = Math.max(2, Math.min(8, Math.round(Number(rows) || 5)));
    const items = [];
    let index = 0;

    for (let r = 0; r < safeRows; r += 1) {
      const v = (r + 0.5) / safeRows;
      const phi = (v - 0.5) * Math.PI * 0.82; // Avoid extreme poles
      const cols = Math.max(4, Math.round(Math.cos(phi) * (safeRows * 2.2)));

      for (let c = 0; c < cols; c += 1) {
        const theta = (c / cols) * Math.PI * 2 + (r % 2) * (Math.PI / cols);
        const art = SAMPLE_TILE_ART[index % SAMPLE_TILE_ART.length];
        items.push({
          id: `tile-${r}-${c}`,
          phi,
          theta,
          art,
        });
        index += 1;
      }
    }
    return items;
  }, [rows]);

  // Pause animation automatically when container scrolls offscreen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Animate 3D sphere rotation (respecting prefers-reduced-motion)
  useEffect(() => {
    const layer = tilesLayerRef.current;
    if (!layer) return undefined;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let lastTime = performance.now();

    const applyTransform = () => {
      const radius = Math.max(110, Math.round((Number(height) || 380) * 0.44 * (Number(fill) || 0.80)));
      layer.style.transform = `translate3d(0, 0, -${Math.round(radius * 0.2)}px) rotateX(${rotationRef.current.x.toFixed(2)}deg) rotateY(${rotationRef.current.y.toFixed(2)}deg)`;
      layer.style.setProperty('--sphere-r', `${radius}px`);
    };

    applyTransform();
    if (reducedMotion) return undefined;

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (isVisibleRef.current && !isDraggingRef.current) {
        const multiplier = isHoveringRef.current ? Number(boost) || 1 : 1;
        rotationRef.current.y += dt * (Number(speed) || 0.35) * 32 * multiplier;
        applyTransform();
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [speed, boost, height, fill]);

  // Inline WebGL shader for the center CTA button
  useEffect(() => {
    const canvas = ctaCanvasRef.current;
    if (!canvas) return undefined;

    const gl = canvas.getContext('webgl', { alpha: false, antialias: true });
    if (!gl) return undefined;

    const vs = compileShader(gl, gl.VERTEX_SHADER, CTA_VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, CTA_FRAGMENT_SHADER);
    if (!vs || !fs) return undefined;

    const program = gl.createProgram();
    if (!program) return undefined;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return undefined;

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const resLoc = gl.getUniformLocation(program, 'u_resolution');

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    const startTime = performance.now();

    const drawFrame = (now) => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      gl.viewport(0, 0, w, h);
      gl.useProgram(program);
      gl.enableVertexAttribArray(posLoc);
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);
      gl.uniform1f(timeLoc, (now - startTime) / 1000);
      gl.uniform2f(resLoc, w, h);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    drawFrame(performance.now());
    if (!reducedMotion) {
      const loop = (now) => {
        if (isVisibleRef.current) drawFrame(now);
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(rafId);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  const handlePointerDown = (event) => {
    isDraggingRef.current = true;
    dragStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      rotY: rotationRef.current.y,
      rotX: rotationRef.current.x,
    };
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!isDraggingRef.current) return;
    const dx = event.clientX - dragStartRef.current.x;
    const dy = event.clientY - dragStartRef.current.y;
    rotationRef.current.y = dragStartRef.current.rotY + dx * 0.35;
    rotationRef.current.x = Math.max(-35, Math.min(35, dragStartRef.current.rotX - dy * 0.25));
    if (tilesLayerRef.current) {
      const radius = Math.max(110, Math.round((Number(height) || 380) * 0.44 * (Number(fill) || 0.80)));
      tilesLayerRef.current.style.transform = `translate3d(0, 0, -${Math.round(radius * 0.2)}px) rotateX(${rotationRef.current.x.toFixed(2)}deg) rotateY(${rotationRef.current.y.toFixed(2)}deg)`;
    }
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  const safeHeight = Math.max(280, Math.min(720, Number(height) || 380));
  const safeFov = Math.max(400, Math.min(1600, Number(fov) || 820));

  return (
    <div
      ref={containerRef}
      onPointerEnter={() => {
        isHoveringRef.current = true;
      }}
      onPointerLeave={() => {
        isHoveringRef.current = false;
        isDraggingRef.current = false;
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      className="relative flex w-full cursor-grab select-none items-center justify-center overflow-hidden rounded-xl border border-white/10 active:cursor-grabbing"
      style={{
        height: `${safeHeight}px`,
        background,
        perspective: `${safeFov}px`,
      }}
    >
      {/* Ambient radial depth vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.16) 0%, transparent 62%)',
        }}
      />

      {/* 3D Turning Sphere Tile Cloud */}
      <div
        ref={tilesLayerRef}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        style={{
          transformStyle: 'preserve-3d',
          '--sphere-r': `${Math.round(safeHeight * 0.4)}px`,
        }}
      >
        {sphereTiles.map((tile) => {
          const rotYDeg = ((tile.theta * 180) / Math.PI).toFixed(2);
          const rotXDeg = ((-tile.phi * 180) / Math.PI).toFixed(2);
          const hasFailed = Boolean(failedTiles[tile.id]);

          return (
            <div
              key={tile.id}
              className="absolute h-14 w-20 overflow-hidden rounded-lg border border-white/15 shadow-lg sm:h-16 sm:w-24"
              style={{
                transform: `rotateY(${rotYDeg}deg) rotateX(${rotXDeg}deg) translateZ(var(--sphere-r))`,
                backfaceVisibility: 'hidden',
                background: tile.art.grad,
              }}
            >
              {!hasFailed ? (
                <img
                  src={tile.art.url}
                  alt=""
                  loading="lazy"
                  onError={() =>
                    setFailedTiles((prev) => ({ ...prev, [tile.id]: true }))
                  }
                  className="h-full w-full object-cover opacity-85"
                />
              ) : (
                <div className="flex h-full w-full items-end justify-between p-1.5 text-[10px] font-bold tracking-wider text-white/90">
                  <span>{tile.art.label}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-white/70" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Center Foreground Headline + WebGL Shader CTA Button */}
      <div className="relative z-10 mx-auto max-w-md px-6 text-center">
        <div className="rounded-2xl border border-white/15 bg-zinc-950/65 p-5 shadow-2xl backdrop-blur-md">
          <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
            {title}
          </h3>
          <p className="mt-1 text-xs text-zinc-300">{ctaSub}</p>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation();
              onCtaClick?.();
            }}
            className="group relative mt-4 inline-flex h-10 items-center justify-center overflow-hidden rounded-full border border-white/25 px-6 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <canvas
              ref={ctaCanvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-90 transition-opacity group-hover:opacity-100"
            />
            <span className="relative z-10 drop-shadow-sm">{ctaLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

