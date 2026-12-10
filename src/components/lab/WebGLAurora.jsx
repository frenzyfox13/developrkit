// ============================================================================
// WebGLAurora — Real WebGL GLSL Fragment Shader Liquid Aurora Backdrop
// Features:
//   - Layered FBM cosine waves blended across 3 user-configurable hex colors
//   - Pauses requestAnimationFrame automatically when offscreen (IntersectionObserver)
//   - Respects prefers-reduced-motion (renders a crisp static frame)
// Customize shader speeds, ribbon turbulence, or default palette below.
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
  uniform float u_scale;
  uniform float u_intensity;
  uniform vec3 u_colorA;
  uniform vec3 u_colorB;
  uniform vec3 u_colorC;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float val = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      val += amp * noise(p);
      p = p * 2.02 + vec2(1.7, 9.2);
      amp *= 0.5;
    }
    return val;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / max(u_resolution, vec2(1.0));
    vec2 p = (uv - 0.5) * vec2(u_resolution.x / max(u_resolution.y, 1.0), 1.0) * u_scale;

    float t = u_time * 0.28;
    float n1 = fbm(p + vec2(t, -t * 0.6));
    float n2 = fbm(p * 1.35 + vec2(-t * 0.7, n1 * 1.6));
    float curtain = sin(p.x * 2.4 + n2 * 4.5 + t * 1.8) * 0.5 + 0.5;
    float glow = smoothstep(0.18, 0.95, n1 * 0.65 + curtain * 0.45);

    vec3 base = vec3(0.03, 0.035, 0.06);
    vec3 blend = mix(u_colorA, u_colorB, smoothstep(0.15, 0.85, n1));
    blend = mix(blend, u_colorC, smoothstep(0.25, 0.92, n2));

    vec3 finalCol = base + blend * glow * u_intensity;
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

export default function WebGLAurora({
  speed = 1.0,
  scale = 1.8,
  intensity = 1.0,
  colorA = '#6366f1',
  colorB = '#06b6d4',
  colorC = '#ec4899',
  height = 380,
}) {
  const canvasRef = useRef(null);
  const isVisibleRef = useRef(true);
  const propsRef = useRef({ speed, scale, intensity, colorA, colorB, colorC });

  useEffect(() => {
    propsRef.current = { speed, scale, intensity, colorA, colorB, colorC };
  }, [speed, scale, intensity, colorA, colorB, colorC]);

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
    const scaleLoc = gl.getUniformLocation(program, 'u_scale');
    const intensityLoc = gl.getUniformLocation(program, 'u_intensity');
    const colorALoc = gl.getUniformLocation(program, 'u_colorA');
    const colorBLoc = gl.getUniformLocation(program, 'u_colorB');
    const colorCLoc = gl.getUniformLocation(program, 'u_colorC');

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let accumTime = 0;
    let lastTime = performance.now();

    const renderFrame = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const latest = propsRef.current;
      accumTime += dt * (Number(latest.speed) || 1.0);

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

      gl.uniform1f(timeLoc, reducedMotion ? 1.5 : accumTime);
      gl.uniform2f(resLoc, w, h);
      gl.uniform1f(scaleLoc, Number(latest.scale) || 1.8);
      gl.uniform1f(intensityLoc, Number(latest.intensity) || 1.0);
      gl.uniform3fv(colorALoc, hexToVec3(latest.colorA));
      gl.uniform3fv(colorBLoc, hexToVec3(latest.colorB));
      gl.uniform3fv(colorCLoc, hexToVec3(latest.colorC));
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    };

    renderFrame(performance.now());
    if (!reducedMotion) {
      const loop = (now) => {
        if (isVisibleRef.current) {
          renderFrame(now);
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
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
        <span className="rounded-full border border-white/20 bg-black/30 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-white/90 backdrop-blur-md">
          WebGL GLSL Aurora
        </span>
        <h3 className="mt-3 text-xl font-semibold tracking-tight text-white drop-shadow">
          Liquid Atmospheric Shader
        </h3>
        <p className="mt-1 max-w-sm text-xs text-white/75">
          Tweak colors, turbulence scale, speed, and bloom intensity in real time.
        </p>
      </div>
    </div>
  );
}

