// Adapted from Aceternity UI 3D Card & Spotlight pattern (MIT)
import { useRef, useState, type ReactNode } from 'react';

interface TiltSpotlightCardProps {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
  onMouseEnter?: () => void;
  onFocus?: () => void;
  onClick?: () => void;
}

export function TiltSpotlightCard({
  children,
  className = '',
  spotlightColor = 'rgba(255, 255, 255, 0.16)',
  onMouseEnter,
  onFocus,
  onClick,
}: TiltSpotlightCardProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [transform, setTransform] = useState('perspective(900px) rotateX(0deg) rotateY(0deg)');
  const [spot, setSpot] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 9;
    const ry = (px - 0.5) * 9;
    setTransform(`perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`);
    setSpot({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleLeave = () => {
    setTransform('perspective(900px) rotateX(0deg) rotateY(0deg)');
    setSpot((s) => ({ ...s, opacity: 0 }));
  };

  return (
    <button
      ref={ref}
      type="button"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onMouseEnter={onMouseEnter}
      onFocus={onFocus}
      onClick={onClick}
      style={{ transform }}
      className={`relative overflow-hidden transition-transform duration-200 ease-out will-change-transform ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: spot.opacity,
          background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, ${spotlightColor}, transparent 75%)`,
        }}
      />
      {children}
    </button>
  );
}
