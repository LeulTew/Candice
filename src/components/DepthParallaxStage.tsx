import { useEffect, useState, type ReactNode } from 'react';

interface DepthParallaxStageProps {
  sceneBg: string;
  fgCutout?: string;
  stepKey?: string | number;
  bgOpacityClass?: string;
  enableScrollDive?: boolean;
  children: ReactNode;
}

export function DepthParallaxStage({
  sceneBg,
  fgCutout,
  stepKey = 0,
  bgOpacityClass = 'opacity-45',
  enableScrollDive = false,
  children,
}: DepthParallaxStageProps) {
  const [cam, setCam] = useState({ x: 0, y: 0 });
  const [scrollP, setScrollP] = useState(0);
  const [dolly, setDolly] = useState(0.82);

  // "Going-in" Z-depth transition whenever stepKey or sceneBg changes
  useEffect(() => {
    setDolly(0.84);
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setDolly(1.12));
    });
    return () => cancelAnimationFrame(id);
  }, [stepKey, sceneBg]);

  // Real scroll-driven parallax + pointer 3D camera
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const onMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      setCam({ x: nx, y: ny });
    };

    const onScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      setScrollP(Math.min(Math.max(window.scrollY / maxScroll, 0), 1));
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    if (enableScrollDive) {
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (enableScrollDive) window.removeEventListener('scroll', onScroll);
    };
  }, [enableScrollDive]);

  const farScale = dolly + (enableScrollDive ? scrollP * 0.42 : 0);
  const farY = enableScrollDive ? -scrollP * 60 : 0;

  return (
    <div className="relative w-full min-h-[100dvh] overflow-x-clip [perspective:1400px]">
      {/* Layer 1: Far Scene Plate with Scroll & Step Dolly-In Zoom */}
      <img
        src={`${import.meta.env.BASE_URL}${sceneBg}`}
        alt=""
        aria-hidden="true"
        style={{
          transform: `translate3d(${-cam.x * 34}px, ${-cam.y * 24 + farY}px, 0) scale(${farScale})`,
        }}
        className={`fixed inset-0 z-0 h-full w-full object-cover mix-blend-screen pointer-events-none transition-transform duration-700 ease-out ${bgOpacityClass}`}
      />

      {/* Layer 2: Midground 3D Portal Depth Rings (gives Z-tunnel illusion on scroll/step) */}
      <div
        aria-hidden="true"
        style={{
          transform: `translate3d(${cam.x * 18}px, ${cam.y * 14}px, 0) scale(${1 + scrollP * 0.85})`,
          opacity: Math.max(0.12, 0.38 - scrollP * 0.25),
        }}
        className="fixed inset-0 z-0 flex items-center justify-center pointer-events-none transition-transform duration-500 ease-out"
      >
        <div className="w-[75vw] h-[75vw] max-w-[760px] max-h-[760px] rounded-full border border-white/10" />
        <div className="absolute w-[48vw] h-[48vw] max-w-[480px] max-h-[480px] rounded-full border border-rose-300/15" />
      </div>

      {/* Layer 3: Contrast Scrim */}
      <div aria-hidden="true" className="fixed inset-0 z-0 bg-black/30 pointer-events-none" />

      {/* Layer 4: Near-Camera Foreground Cutout (1.6x Parallax) */}
      {fgCutout && (
        <img
          src={`${import.meta.env.BASE_URL}${fgCutout}`}
          alt=""
          aria-hidden="true"
          style={{
            transform: `translate3d(${cam.x * 64}px, ${cam.y * 42 - scrollP * 90}px, 0) scale(${1.05 + scrollP * 0.35}) rotate(${cam.x * 8}deg)`,
          }}
          className="fixed -bottom-6 -right-6 z-10 w-40 sm:w-56 opacity-50 pointer-events-none transition-transform duration-200 ease-out select-none"
        />
      )}

      {/* Stage Content in 3D Perspective Space */}
      <div
        className="relative z-10 w-full min-h-[100dvh] transition-transform duration-200 ease-out"
        style={{
          transform: `rotateX(${-cam.y * 2.2}deg) rotateY(${cam.x * 2.8}deg)`,
        }}
      >
        {children}
      </div>
    </div>
  );
}
