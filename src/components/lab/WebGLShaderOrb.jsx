// ============================================================================
// WebGLShaderOrb — Glowing Plasma / Fresnel WebGL Orb Component
// Features:
//   - Real WebGL GLSL sphere shading with animated plasma swirls & Fresnel rim
//   - Chromatic channel offset (chromaSpread) + adjustable glow & radius
//   - Pauses automatically when scrolled offscreen via IntersectionObserver
// Customize colors, Fresnel falloff, or plasma harmonics below.
// ============================================================================

import { useEffect, useRef } from 'react';

const VERTEX_SHADER = `
  attribute vec2 a_position;
  void main() {
    gl_Position = vec4(a_position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;
  uniform float u_time;
  uniform vec2 u_resolution;
  uniform float u_glow;
  uniform float u_chromaSpread;
  uniform float u_size;
  uniform vec3 u_primary;
  uniform vec3 u_secondary;

  float orbField(vec2 uv, float radius, float t, float offset) {
    float r = length(uv);
    float angle = atan(uv.y, uv.x);
    float ripple = sin(angle * 4.0 + t * 1.8 + offset) * 0.025
                 + cos(angle * 7.0 - t * 1.4 - offset) * 0.015;
    float sphereMask = smoothstep(radius + ripple + 0.015, radius + ripple - 0.04, r);

    float z = sqrt(max(0.0, radius * radius - dot(uv, uv)));
    vec3 normal = normalize(vec3(uv, z));
    float fresnel = pow(1.0 - max(normal.z, 0.0), 2.4);

    float swirl = sin(uv.x * 7.0 + t * 2.1 + offset) * cos(uv.y * 7.0 - t * 1.6);
    float rimGlow = exp(-max(0.0, r - radius) * (6.5 / max(u_glow, 0.2))) * 0.65;
    return sphereMask * (0.35 + fresnel * 1.1 + swirl * 0.25) + rimGlow * u_glow * 0.45;
  }

  void main() {
    vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution) / min(u_resolution.x, u_resolution.y);
    float radius = clamp(u_size * 0.55, 0.14, 0.46);
    float t = u_time;

    float spread = u_chromaSpread * 0.45;
    float cR = orbField(uv + vec2(spread * 0.03, 0.0), radius, t, 0.0);
    float cG = orbField(uv, radius, t, 1.1);
    float cB = orbField(uv - vec2(spread * 0.03, 0.0), radius, t, 2.2);

    vec3 bg = vec3(0.035, 0.038, 0.055);
    vec3 core = mix(u_primary, u_secondary, 0.5 + 0.5 * sin(uv.x * 4.0 + uv.y * 3.0 + t));
    vec3 orbCol = vec3(cR, cG, cB) * core * 1.35;

    float ring = smoothstep(0.03, 0.0, abs(length(uv) - radius)) * 0.35 * u_glow;
    vec3 finalCol = bg + orbCol + ring * mix(u_secondary, vec3(1.0), 0.35);

    gl_FragColor = vec4(clamp(finalCol, 0.0, 1.0), 1.0);
  }
`;

function hexToVec3(hex) {
  const clean = String(hex || '#6366f1').replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0').slice(0, 6);
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return [0.39, 0.4, 0.95];
  return [((num >> 16) & 255) / 255, ((num >> 8) & 255) / 255, (num & 255) / 255];
}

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

export default function WebGLShaderOrb({
  speed = 1.1,
  glow = 1.2,
  chromaSpread = 0.45,
  size = 0.62,
  primaryColor = '#6366f1',
  secondaryColor = '#10b981',
  height = 380,
}) {
  const canvasRef = useRef(null);
  const isVisibleRef = useRef(true);
  const propsRef = useRef({ speed, glow, chromaSpread, size, primaryColor, secondaryColor });

  useEffect(() => {
    propsRef.current = { speed, glow, chromaSpread, size, primaryColor, secondaryColor };
  }, [speed, glow, chromaSpread, size, primaryColor, secondaryColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = Boolean(entry?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const gl = canvas.getContext('webgl', { alpha: false, antialias: true });
    if (!gl) return undefined;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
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
    const glowLoc = gl.getUniformLocation(program, 'u_glow');
    const chromaLoc = gl.getUniformLocation(program, 'u_chromaSpread');
    const sizeLoc = gl.getUniformLocation(program, 'u_size');
    const primaryLoc = gl.getUniformLocation(program, 'u_primary');
    const secondaryLoc = gl.getUniformLocation(program, 'u_secondary');

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let accumTime = 0;
    let lastTime = performance.now();

    const drawFrame = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const latest = propsRef.current;
      accumTime += dt * (Number(latest.speed) || 1.1);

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

      gl.uniform1f(timeLoc, reducedMotion ? 2.0 : accumTime);
      gl.uniform2f(resLoc, w, h);
      gl.uniform1f(glowLoc, Number(latest.glow) || 1.2);
      gl.uniform1f(chromaLoc, Number(latest.chromaSpread) ?? 0.45);
      gl.uniform1f(sizeLoc, Number(latest.size) || 0.62);
      gl.uniform3fv(primaryLoc, hexToVec3(latest.primaryColor));
      gl.uniform3fv(secondaryLoc, hexToVec3(latest.secondaryColor));
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    drawFrame(performance.now());
    if (!reducedMotion) {
      const loop = (now) => {
        if (isVisibleRef.current) {
          drawFrame(now);
        } else {
          lastTime = now;
        }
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

  return (
    <div
      className="relative w-full overflow-hidden rounded-xl border border-white/10 bg-zinc-950"
      style={{ height: `${height}px` }}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center">
        <span className="rounded-full border border-white/15 bg-black/40 px-3 py-1 font-mono text-[10px] text-zinc-200 backdrop-blur-md">
          Fresnel Plasma Orb · WebGL
        </span>
      </div>
    </div>
  );
}

