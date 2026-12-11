import { useCallback, useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { ChevronLeft, ChevronRight, Maximize2, RotateCcw, X } from 'lucide-react';
import type { PrankDeck } from '../data/pranks';
import { KineticText } from './KineticText';
import { TrueFocusText } from './ui/TrueFocusText';
import { ThreeStage } from './ThreeStage';
import { VectorProp } from './VectorProp';
import { DepthParallaxStage } from './DepthParallaxStage';
import { playEvilLaugh, playGlitch, playLaugh, playPop, playRickRoll, playRomanticChord, stopAllSounds } from '../utils/sound';

interface PresentationStageProps {
  deck: PrankDeck;
  onExit: () => void;
}

export function PresentationStage({ deck, onExit }: PresentationStageProps) {
  const [index, setIndex] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const slide = deck.slides[index];
  const isFirst = index === 0;
  const isLast = index === deck.slides.length - 1;

  useEffect(() => {
    return () => {
      stopAllSounds();
    };
  }, []);

  const firePunchline = useCallback(() => {
    if (deck.id === 'breakup-horror') {
      playEvilLaugh();
    } else {
      playLaugh();
      playRickRoll(0.6);
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    confetti({
      particleCount: 85,
      spread: 78,
      origin: { y: 0.62 },
      colors: [deck.accent, '#ffffff', '#f43f5e', '#facc15'],
    });
  }, [deck.accent, deck.id]);

  const next = useCallback(() => {
    setIndex((prev) => {
      if (prev >= deck.slides.length - 1) return prev;
      const nxt = prev + 1;
      const nxtSlide = deck.slides[nxt];
      if (nxtSlide?.isPunchline) {
        setTimeout(firePunchline, 180);
      } else if (deck.id === 'candice' && nxt === 1) {
        playRomanticChord();
      } else if (deck.id === 'candice' && nxt === 2) {
        playGlitch();
      } else {
        playPop();
      }
      return nxt;
    });
  }, [deck.id, deck.slides, firePunchline]);

  const prev = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  const restart = useCallback(() => {
    setIndex(0);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      stageRef.current?.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        next();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        prev();
      } else if (e.key === 'Escape') {
        onExit();
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev, onExit, toggleFullscreen]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 24;
      const y = (e.clientY / window.innerHeight - 0.5) * 18;
      setParallax({ x, y });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div
      ref={stageRef}
      role="region"
      tabIndex={0}
      aria-label="Presentation stage"
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        touchStartX.current = null;
        if (dx < -45) next();
        else if (dx > 45) prev();
      }}
      onClick={(e) => {
        const target = e.target as HTMLElement;
        if (target.closest('button')) return;
        if (!isLast) next();
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (!isLast) next();
        }
      }}
      className="stage-dvh relative w-full overflow-hidden flex flex-col justify-between px-5 sm:px-12 py-5 sm:py-8 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-rose-400"
    >
      <DepthParallaxStage
        sceneBg={deck.sceneBg || 'scenes/hero-stage.webp'}
        fgCutout={deck.id === 'breakup-horror' ? 'assets/cutout-skull-heart.png' : 'assets/cutout-rose-uno.png'}
        stepKey={index}
        bgOpacityClass="opacity-45"
      >
      <div className="flex flex-col justify-between h-full">

      {/* Top Bar */}
      <header className="relative z-20 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={onExit}
          aria-label="Exit presentation"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 backdrop-blur-md px-4 py-2.5 min-h-[44px] text-sm font-medium text-white/85 hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
          <span>Exit</span>
        </button>

        <div className="flex items-center gap-1.5" aria-label="Slide progress">
          {deck.slides.map((_, idx) => (
            <span
              key={idx}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                idx === index ? 'w-8 bg-white' : idx < index ? 'w-3 bg-white/55' : 'w-3 bg-white/20'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label="Toggle fullscreen"
          className="hidden sm:inline-flex items-center justify-center rounded-full border border-white/15 bg-black/40 backdrop-blur-md w-11 h-11 text-white/80 hover:bg-white/10 transition"
        >
          <Maximize2 className="w-4 h-4" />
        </button>
      </header>

      {/* Center Stage: Layered Visual + Kinetic Text */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-5xl mx-auto w-full gap-6 sm:gap-8">
        {slide.visual.kind !== 'none' && (
          <div
            key={`vis-${deck.id}-${index}`}
            className="relative flex items-center justify-center w-full max-w-[320px] sm:max-w-[400px] h-[210px] sm:h-[290px] pointer-events-none transition-transform duration-300 ease-out"
            style={{ transform: `translate3d(${parallax.x * 0.85}px, ${parallax.y * 0.85}px, 0) scale(1)` }}
          >
            {slide.visual.kind === '3d' && <ThreeStage model={slide.visual.model} />}
            {slide.visual.kind === 'cutout' && (
              <img
                src={`${import.meta.env.BASE_URL}${slide.visual.src}`}
                alt={slide.visual.alt}
                className="max-h-full max-w-full object-contain animate-float-slow drop-shadow-[0_28px_50px_rgba(0,0,0,0.65)]"
              />
            )}
            {slide.visual.kind === 'svg' && <VectorProp variant={slide.visual.variant} />}
          </div>
        )}

        <div
          className="relative z-20 px-2"
          style={{ transform: `translate3d(${-parallax.x * 0.25}px, ${-parallax.y * 0.25}px, 0)` }}
        >
          {slide.subline && (
            <div
              className="mb-3 inline-block rounded-full border px-3.5 py-1 text-xs font-mono-tech font-bold"
              style={{ borderColor: `${slide.accentColor}66`, color: slide.accentColor }}
            >
              {slide.subline}
            </div>
          )}

          {slide.effect === 'focus-brackets' ? (
            <TrueFocusText
              key={`${deck.id}-${index}`}
              text={slide.headline}
              accentColor={deck.accent}
              className={`${deck.fontClass} text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight max-w-4xl mx-auto [text-shadow:0_4px_24px_rgba(0,0,0,0.9),0_1px_4px_rgba(0,0,0,0.95)]`}
            />
          ) : (
            <KineticText
              key={`${deck.id}-${index}`}
              text={slide.headline}
              effect={slide.effect}
              className={`${deck.fontClass} text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight max-w-4xl mx-auto [text-shadow:0_4px_24px_rgba(0,0,0,0.9),0_1px_4px_rgba(0,0,0,0.95)]`}
              style={{ color: slide.accentColor }}
            />
          )}
        </div>
      </main>

      {/* Bottom Controls */}
      <footer className="relative z-20 flex items-center justify-between gap-4 pb-[env(safe-area-inset-bottom)]">
        <button
          type="button"
          onClick={prev}
          disabled={isFirst}
          aria-label="Previous slide"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/40 backdrop-blur-md px-4 py-2.5 min-h-[48px] text-sm font-medium text-white/80 disabled:opacity-25 hover:bg-white/10 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Back</span>
        </button>

        <div className="text-xs font-mono-tech text-white/85 bg-black/45 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
          {isLast ? 'Tap replay' : 'Tap or Space'}
        </div>

        {isLast ? (
          <button
            type="button"
            onClick={restart}
            className="inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-2.5 min-h-[48px] text-sm font-bold hover:bg-white/90 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Replay</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={next}
            className="inline-flex items-center gap-2 rounded-full bg-white text-black px-5 py-2.5 min-h-[48px] text-sm font-bold hover:bg-white/90 transition-colors"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </footer>
      </div>
      </DepthParallaxStage>
    </div>
  );
}
