import { useEffect, useState, type ReactNode } from 'react';

interface DepthParallaxStageProps {
  sceneBg: string;
  fgCutout?: string;
  stepKey?: string | number;
  bgOpacityClass?: string;
  children: ReactNode;
}

export function DepthParallaxStage({
  sceneBg,
  fgCutout,
  stepKey = 0,
  bgOpacityClass = 'opacity-45',
  children,
}: DepthParallaxStageProps) {
  const [cam, setCam] = useState({ x: 0, y: 0 });
  const [dolly, setDolly] = useState(1.04);

  useEffect(() => {
    setDolly(1.04);
    const id = requestAnimationFrame(() => setDolly(1.14));
    return () => cancelAnimationFrame(id);
  }, [stepKey, sceneBg]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      setCam({ x: nx, y: ny });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden [perspective:1400px]">
      {/* Layer 1: Far Scene Plate with Dolly-In Zoom + 0.35x Parallax */}
      <img
        src={`${import.meta.env.BASE_URL}${sceneBg}`}
        alt=""
        aria-hidden="true"
        style={{
          transform: `translate3d(${-cam.x * 26}px, ${-cam.y * 18}px, 0) scale(${dolly})`,
        }}
        className={`fixed inset-0 z-0 h-full w-full object-cover mix-blend-screen pointer-events-none transition-transform duration-1000 ease-out ${bgOpacityClass}`}
      />

      {/* Layer 2: Midground Depth Vignette */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 bg-black/30 pointer-events-none"
      />

      {/* Layer 3: Near-Camera Foreground Cutout Accent (1.4x Parallax) */}
      {fgCutout && (
        <img
          src={`${import.meta.env.BASE_URL}${fgCutout}`}
          alt=""
          aria-hidden="true"
          style={{
            transform: `translate3d(${cam.x * 48}px, ${cam.y * 32}px, 0) rotate(${cam.x * 6}deg)`,
          }}
          className="fixed -bottom-8 -right-8 z-10 w-44 sm:w-64 opacity-40 blur-[1px] pointer-events-none transition-transform duration-200 ease-out select-none"
        />
      )}

      {/* Stage Content with Subtle 3D Camera Tilt */}
      <div
        className="relative z-10 w-full h-full transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${-cam.y * 2.5}deg) rotateY(${cam.x * 3}deg)`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
