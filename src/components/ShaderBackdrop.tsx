import { useEffect, useRef } from 'react';
import type { ShaderTheme } from '../data/pranks';

interface ShaderBackdropProps {
  theme: ShaderTheme;
  intensity?: number;
}

const VERT_SRC = `#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
  v_uv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}`;

const FRAG_SRC = `#version 300 es
precision highp float;
in vec2 v_uv;
out vec4 outColor;

uniform float u_time;
uniform vec2 u_res;
uniform vec2 u_mouse;
uniform int u_mode;
uniform float u_intensity;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p *= 2.02;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
  vec2 m = (u_mouse - 0.5) * 0.55;
  float t = u_time * 0.45;
  vec3 col = vec3(0.08);

  if (u_mode == 0) {
    // Refined Obsidian-Velvet & Rose-Gold Liquid Silk
    vec2 p = uv * 1.45 + m * 0.45;
    float q = fbm(p + vec2(t * 0.35, -t * 0.25));
    float r = fbm(p + 2.4 * q + vec2(1.7, 9.2) + 0.28 * t);
    float f = fbm(p + 2.0 * r);
    float ribbon = smoothstep(0.52, 0.88, r) * 0.45;
    vec3 base = mix(vec3(0.03, 0.02, 0.05), vec3(0.24, 0.05, 0.14), clamp(f * 1.2, 0.0, 1.0));
    vec3 gold = vec3(0.95, 0.58, 0.45) * pow(clamp(r, 0.0, 1.0), 3.2) * 0.42;
    vec3 sheen = vec3(0.85, 0.22, 0.42) * ribbon;
    col = base + gold + sheen;
  } else if (u_mode == 1) {
    // Blood-Moon Zombie Mist
    vec2 p = uv * 2.0 - m * 0.6;
    float f1 = fbm(p + vec2(t * 0.25, t * 0.18));
    float f2 = fbm(p * 1.6 - vec2(t * 0.32, -t * 0.12));
    float moon = smoothstep(0.42, 0.05, length(uv - vec2(0.35, 0.28)));
    col = mix(vec3(0.06, 0.09, 0.05), vec3(0.58, 0.06, 0.12), f1);
    col += vec3(0.45, 0.92, 0.16) * pow(f2, 2.2) * 0.65;
    col += vec3(0.95, 0.22, 0.28) * moon * 0.55;
  } else if (u_mode == 2) {
    // Vivid Retro CRT Plasma
    vec2 p = uv * 2.4 + m * 0.4;
    float v = sin(p.x * 3.2 + t * 2.2) + sin(p.y * 3.2 - t * 1.6) + sin((p.x + p.y) * 2.6 + t);
    vec3 pal = 0.5 + 0.5 * cos(v * 0.85 + vec3(0.0, 2.1, 4.2));
    float scan = 0.88 + 0.12 * sin(gl_FragCoord.y * 1.8);
    col = mix(vec3(0.06, 0.05, 0.16), pal * 0.72, 0.85) * scan;
  } else if (u_mode == 3) {
    // Synthwave Cyber Horizon Grid
    vec2 p = uv + m * 0.35;
    float horizon = p.y + 0.15;
    float glow = 0.045 / (abs(horizon + 0.08 * sin(p.x * 3.2 + t * 2.0)) + 0.035);
    vec2 g = abs(fract(p * 5.5 - vec2(0.0, t * 1.6)) - 0.5) / fwidth(p * 5.5);
    float line = 1.0 - min(min(g.x, g.y), 1.0);
    col = mix(vec3(0.08, 0.03, 0.18), vec3(0.18, 0.05, 0.32), v_uv.y);
    col += vec3(0.96, 0.24, 0.88) * glow * 0.52;
    col += vec3(0.18, 0.92, 0.98) * line * 0.28;
  } else {
    // Luminous Electric Aurora
    vec2 p = uv * 1.45 + m * 0.5;
    float w = fbm(p + vec2(t * 0.3, -t * 0.22));
    float w2 = fbm(p * 1.8 - vec2(t * 0.2, t * 0.25));
    col = mix(vec3(0.05, 0.09, 0.22), vec3(0.12, 0.52, 0.85), w);
    col += vec3(0.28, 0.95, 0.82) * pow(w2, 2.1) * 0.65;
  }

  float vig = 1.0 - dot(uv, uv) * 0.25;
  col *= clamp(vig, 0.55, 1.05) * u_intensity;
  outColor = vec4(col, 1.0);
}`;

const MODE_MAP: Record<ShaderTheme, number> = {
  silk: 0,
  bloodfog: 1,
  crt: 2,
  cyber: 3,
  aurora: 4,
};

export function ShaderBackdrop({ theme, intensity = 1.0 }: ShaderBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  const intensityRef = useRef(intensity);
  themeRef.current = theme;
  intensityRef.current = intensity;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false });
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    const prog = gl.createProgram()!;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');
    const uMode = gl.getUniformLocation(prog, 'u_mode');
    const uIntensity = gl.getUniformLocation(prog, 'u_intensity');

    let mouse = [0.5, 0.5];
    const onMove = (e: PointerEvent) => {
      mouse = [e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight];
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const start = performance.now();

    const draw = (now: number) => {
      const t = reduced ? 1.2 : (now - start) * 0.001;
      gl.uniform1f(uTime, t);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouse[0], mouse[1]);
      gl.uniform1i(uMode, MODE_MAP[themeRef.current]);
      gl.uniform1f(uIntensity, intensityRef.current);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 h-full w-full pointer-events-none"
    />
  );
}
