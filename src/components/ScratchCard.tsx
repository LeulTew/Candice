import { useEffect, useRef, useState } from 'react';

interface ScratchCardProps {
  revealTitle: string;
  revealSubtitle: string;
  onComplete: () => void;
}

export function ScratchCard({ revealTitle, revealSubtitle, onComplete }: ScratchCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [done, setDone] = useState(false);
  const drawingRef = useRef(false);
  const strokesRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#cbd5e1');
    grad.addColorStop(0.5, '#f8fafc');
    grad.addColorStop(1, '#94a3b8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#334155';
    ctx.font = '700 18px "Space Grotesk", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('SCRATCH HERE', canvas.width / 2, canvas.height / 2 + 6);
  }, []);

  const scratchAt = (clientX: number, clientY: number) => {
    if (done) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();

    strokesRef.current += 1;
    if (strokesRef.current > 24 && !done) {
      setDone(true);
      onComplete();
    }
  };

  return (
    <div className="space-y-4 w-full max-w-sm mx-auto">
      <div className="relative w-full h-52 rounded-3xl overflow-hidden border-2 border-amber-300/60 bg-gradient-to-br from-amber-500 via-rose-500 to-fuchsia-600 shadow-2xl flex flex-col items-center justify-center p-6 text-center">
        <div className="font-display text-3xl sm:text-4xl font-extrabold text-white drop-shadow-md">
          {revealTitle}
        </div>
        <div className="text-sm font-mono-tech text-white/90 mt-2">{revealSubtitle}</div>

        {!done && (
          <canvas
            ref={canvasRef}
            width={380}
            height={208}
            onPointerDown={(e) => {
              drawingRef.current = true;
              scratchAt(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (drawingRef.current) scratchAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              drawingRef.current = false;
            }}
            onPointerLeave={() => {
              drawingRef.current = false;
            }}
            className="absolute inset-0 w-full h-full touch-none cursor-crosshair"
          />
        )}
      </div>

      {!done && (
        <button
          type="button"
          onClick={() => {
            setDone(true);
            onComplete();
          }}
          className="text-xs font-mono-tech text-white/75 hover:text-white underline underline-offset-4"
        >
          Instant Reveal
        </button>
      )}
    </div>
  );
}
