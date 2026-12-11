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
  vec2 m = (u_mouse - 0.5) * 0.45;
  float t = u_time * 0.35;
  vec3 col = vec3(0.03);

  if (u_mode == 0) {
    // Iridescent Silk (Shadertoy domain warp)
    vec2 p = uv * 1.8 + m;
    float q = fbm(p + vec2(t * 0.4, -t * 0.3));
    float r = fbm(p + 2.4 * q + vec2(1.7, 9.2) + 0.3 * t);
    float f = fbm(p + 2.2 * r);
    col = mix(vec3(0.04, 0.02, 0.06), vec3(0.55, 0.08, 0.24), clamp(f * 1.4, 0.0, 1.0));
    col += vec3(0.95, 0.35, 0.48) * pow(clamp(r, 0.0, 1.0), 3.0) * 0.45;
  } else if (u_mode == 1) {
    // Blood-Moon Zombie Fog
    vec2 p = uv * 2.2 - m * 0.5;
    float f1 = fbm(p + vec2(t * 0.2, t * 0.15));
    float f2 = fbm(p * 1.6 - vec2(t * 0.3, -t * 0.1));
    col = mix(vec3(0.03, 0.05, 0.02), vec3(0.42, 0.03, 0.06), f1);
    col += vec3(0.32, 0.68, 0.08) * pow(f2, 3.2) * 0.6;
  } else if (u_mode == 2) {
    // Retro CRT Plasma
    vec2 p = uv * 2.5 + m * 0.4;
    float v = sin(p.x * 3.0 + t * 2.0) + sin(p.y * 3.0 - t * 1.5) + sin((p.x + p.y) * 2.5 + t);
    vec3 pal = 0.5 + 0.5 * cos(v * 0.8 + vec3(0.0, 2.1, 4.2));
    float scan = 0.86 + 0.14 * sin(gl_FragCoord.y * 1.6);
    col = mix(vec3(0.03, 0.03, 0.08), pal * 0.42, 0.75) * scan;
  } else if (u_mode == 3) {
    // Cyber Horizon Grid
    vec2 p = uv + m * 0.3;
    float glow = 0.03 / (abs(p.y + 0.15 * sin(p.x * 3.0 + t * 2.0)) + 0.03);
    vec2 g = abs(fract(p * 6.0 - vec2(0.0, t * 1.5)) - 0.5) / fwidth(p * 6.0);
    float line = 1.0 - min(min(g.x, g.y), 1.0);
    col = vec3(0.04, 0.02, 0.09);
    col += vec3(0.85, 0.2, 0.95) * glow * 0.32;
    col += vec3(0.2, 0.85, 0.95) * line * 0.14;
  } else {
    // Velvet Aurora (Corporate Deck)
    vec2 p = uv * 1.5 + m * 0.5;
    float w = fbm(p + vec2(t * 0.25, -t * 0.2));
    col = mix(vec3(0.02, 0.04, 0.09), vec3(0.06, 0.32, 0.55), w);
    col += vec3(0.22, 0.78, 0.95) * pow(w, 2.8) * 0.4;
  }

  float vig = 1.0 - dot(uv, uv) * 0.45;
  col *= clamp(vig, 0.25, 1.0) * u_intensity;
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
      className="fixed inset-0 -z-10 h-full w-full pointer-events-none"
    />
  );
}
