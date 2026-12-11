import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Heart, Lock, ShieldAlert, Unlock, X } from 'lucide-react';
import type { PrankDeck } from '../data/pranks';
import { KineticText } from './KineticText';
import { ThreeStage } from './ThreeStage';
import { ScratchCard } from './ScratchCard';
import { DepthParallaxStage } from './DepthParallaxStage';
import { BreakingNewsPrank, CaptchaTrap, FakeSwipeTrap, IMessageTrap } from './ResearchPranks';
import { playDodge, playFanfare, playGlitch, playLaugh, playPop, playRickRoll, playSadTrombone, stopAllSounds } from '../utils/sound';

interface InteractivePrankStageProps {
  deck: PrankDeck;
  onExit: () => void;
}

const NO_TAUNTS = [
  'No, still mad 😠',
  'Are you sure?',
  'Pookie please',
  "Don't do this to me :(",
  "You're breaking my heart",
  "I'm gonna cry...",
];

export function InteractivePrankStage({ deck, onExit }: InteractivePrankStageProps) {
  // Runaway state
  const [dodges, setDodges] = useState(0);
  const [noPos, setNoPos] = useState<{ x: number; y: number } | null>(null);
  const [accepted, setAccepted] = useState(false);

  // WhoIs lockscreen state
  const [revealed, setRevealed] = useState(false);

  // Crash / Hack state
  const [crashPhase, setCrashPhase] = useState<'bait' | 'hacking' | 'twist'>('bait');
  const [progress, setProgress] = useState(12);

  // Unbox 3D state
  const [taps, setTaps] = useState(0);

  useEffect(() => {
    return () => {
      stopAllSounds();
    };
  }, []);

  const fireConfetti = (kind: 'laugh' | 'trombone' | 'fanfare' = 'laugh') => {
    if (kind === 'laugh') {
      playLaugh();
      playRickRoll(0.6);
    } else if (kind === 'trombone') {
      playSadTrombone();
    } else {
      playFanfare();
      playRickRoll(0.5);
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    confetti({
      particleCount: 95,
      spread: 85,
      origin: { y: 0.6 },
      colors: [deck.accent, '#ffffff', '#f43f5e', '#facc15'],
    });
  };

  const dodgeButton = () => {
    playDodge();
    setDodges((d) => d + 1);
    const x = 12 + Math.random() * 68;
    const y = 20 + Math.random() * 62;
    setNoPos({ x, y });
  };

  const startHack = () => {
    playGlitch();
    setCrashPhase('hacking');
    let cur = 14;
    const timer = window.setInterval(() => {
      cur += Math.floor(Math.random() * 18) + 9;
      if (cur >= 100) {
        window.clearInterval(timer);
        setProgress(100);
        setTimeout(() => {
          setCrashPhase('twist');
          fireConfetti('trombone');
        }, 420);
      } else {
        setProgress(cur);
      }
    }, 280);
  };

  const tapBox = () => {
    if (taps >= 3) return;
    const nextTaps = taps + 1;
    setTaps(nextTaps);
    playPop();
    if (nextTaps === 3) {
      setTimeout(fireConfetti, 220);
    }
  };

  return (
    <div className="stage-dvh relative w-full overflow-hidden flex flex-col justify-between px-5 sm:px-12 py-5 sm:py-8">
      <DepthParallaxStage
        sceneBg={deck.sceneBg}
        bgOpacityClass={deck.mode === 'whois' && !revealed ? 'opacity-80 blur-2xl' : 'opacity-45'}
        stepKey={`${deck.id}-${revealed}-${crashPhase}-${taps}`}
      >
      <div className="flex flex-col justify-between h-full">

      {/* Top Exit Bar */}
      <header className="relative z-20 flex items-center justify-between">
        <button
          type="button"
          onClick={onExit}
          aria-label="Exit prank"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/50 backdrop-blur-md px-4 py-2.5 min-h-[44px] text-sm font-medium text-white hover:bg-white/15 transition-colors"
        >
          <X className="w-4 h-4" />
          <span>Exit</span>
        </button>
        <span className="text-xs font-mono-tech font-semibold text-white/75 bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
          {deck.tag}
        </span>
      </header>

      {/* RUNAWAY BUTTON TRAP */}
      {deck.mode === 'runaway' && (
        <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-3xl mx-auto w-full gap-7">
          {!accepted ? (
            <>
              <img
                src={`${import.meta.env.BASE_URL}assets/cutout-arcade-crown.png`}
                alt="Arcade crown"
                className="w-44 sm:w-56 h-auto animate-float-slow drop-shadow-2xl"
              />
              <KineticText
                text="Will you forgive me for eating your fries?"
                effect="scramble"
                className={`${deck.fontClass} text-2xl sm:text-4xl leading-snug text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.9),0_1px_4px_rgba(0,0,0,0.95)]`}
              />
              <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
                <button
                  type="button"
                  onClick={() => {
                    setAccepted(true);
                    fireConfetti();
                  }}
                  style={{ transform: `scale(${Math.min(1 + dodges * 0.1, 1.55)})` }}
                  className="rounded-full bg-emerald-400 text-black font-bold px-8 py-4 min-h-[52px] text-base shadow-xl hover:bg-emerald-300 transition-transform"
                >
                  Yes, always ❤️
                </button>

                <button
                  type="button"
                  onMouseEnter={dodgeButton}
                  onClick={dodgeButton}
                  style={
                    noPos
                      ? {
                          position: 'fixed',
                          left: `${noPos.x}%`,
                          top: `${noPos.y}%`,
                          zIndex: 40,
                          transform: `scale(${Math.max(1 - dodges * 0.08, 0.65)})`,
                        }
                      : undefined
                  }
                  className="rounded-full border border-white/30 bg-black/70 backdrop-blur-md text-white font-semibold px-6 py-4 min-h-[52px] text-sm transition-transform duration-150"
                >
                  {NO_TAUNTS[Math.min(dodges, NO_TAUNTS.length - 1)]}
                </button>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <img
                src={`${import.meta.env.BASE_URL}scenes/surprised-cat.webp`}
                alt="Surprised cat"
                className="w-40 sm:w-48 mx-auto rounded-2xl border-2 border-emerald-400/50 shadow-2xl"
              />
              <KineticText
                text="Smart choice. Fries on me tonight."
                effect="slam"
                className={`${deck.fontClass} text-3xl sm:text-5xl text-emerald-300`}
              />
            </div>
          )}
        </main>
      )}

      {/* FAKE LOCK SCREEN / SNOOPING REVEAL */}
      {deck.mode === 'whois' && (
        <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-md mx-auto w-full gap-6">
          {!revealed ? (
            <div className="w-full rounded-[2rem] border border-white/25 bg-black/55 backdrop-blur-2xl p-6 sm:p-8 shadow-2xl space-y-6">
              <div className="flex flex-col items-center gap-1">
                <Lock className="w-6 h-6 text-white/80 mb-1" />
                <div className="font-display text-6xl font-bold tracking-tight">11:11</div>
                <div className="text-sm text-white/70">Friday, Dec 11</div>
              </div>

              <div className="rounded-lg border border-white/20 bg-white/15 p-4 text-left space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-sky-200">
                  <span>iMessage • Jessica 💕</span>
                  <span>now</span>
                </div>
                <p className="text-sm text-white font-medium">
                  “Don’t tell your girlfriend about last night…”
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setRevealed(true);
                  fireConfetti();
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-black font-bold px-6 py-4 min-h-[52px] text-base hover:bg-white/90 transition-colors"
              >
                <Unlock className="w-5 h-5" />
                <span>Tap To Reveal Photo</span>
              </button>
            </div>
          ) : (
            <div className="space-y-5 max-w-2xl">
              <img
                src={`${import.meta.env.BASE_URL}scenes/snooping-reveal.webp`}
                alt="Golden retriever wearing sunglasses holding an Uno Reverse card"
                className="w-full max-w-lg mx-auto rounded-3xl border-2 border-white/30 shadow-2xl"
              />
              <KineticText
                text="Caught You Snooping 👀"
                effect="slam"
                className="font-display text-4xl sm:text-6xl font-extrabold text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.9),0_1px_4px_rgba(0,0,0,0.95)]"
              />
            </div>
          )}
        </main>
      )}

      {/* FAKE SYSTEM HACK / CRASH */}
      {deck.mode === 'crash' && (
        <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-2xl mx-auto w-full gap-6">
          {crashPhase === 'bait' && (
            <div className="rounded-3xl border border-white/20 bg-black/55 backdrop-blur-xl p-8 space-y-6 w-full max-w-md">
              <Heart className="w-10 h-10 text-sky-400 mx-auto" />
              <h2 className="font-display text-3xl font-bold">2026 Couple Compatibility</h2>
              <button
                type="button"
                onClick={startHack}
                className="w-full rounded-full bg-sky-400 text-black font-bold px-6 py-4 min-h-[52px] text-base hover:bg-sky-300 transition-colors"
              >
                Run Compatibility Scan
              </button>
            </div>
          )}

          {crashPhase === 'hacking' && (
            <div className="rounded-3xl border-2 border-rose-500 bg-rose-950/85 backdrop-blur-xl p-7 sm:p-9 space-y-5 w-full max-w-lg shadow-2xl">
              <ShieldAlert className="w-12 h-12 text-rose-400 mx-auto" />
              <div className="font-mono-tech text-xl sm:text-2xl font-bold text-rose-200">
                CRITICAL ERROR: Exporting Camera Roll to Family Group Chat
              </div>
              <div className="w-full h-4 rounded-full bg-black/60 overflow-hidden border border-rose-400/40">
                <div
                  className="h-full bg-rose-500 transition-[width] duration-200"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="font-mono-tech text-lg font-bold text-white">{progress}%</div>
              <button
                type="button"
                onMouseEnter={dodgeButton}
                onClick={dodgeButton}
                style={
                  noPos
                    ? { position: 'fixed', left: `${noPos.x}%`, top: `${noPos.y}%`, zIndex: 40 }
                    : undefined
                }
                className="rounded-full bg-white text-rose-600 font-bold px-6 py-3.5 min-h-[48px] text-sm"
              >
                ABORT UPLOAD
              </button>
            </div>
          )}

          {crashPhase === 'twist' && (
            <KineticText
              text="Relax. Just wanted to remind you I love you."
              effect="slam"
              className="font-display text-4xl sm:text-6xl font-extrabold text-emerald-300"
            />
          )}
        </main>
      )}

      {/* 3D MYSTERY UNBOXING */}
      {deck.mode === 'unbox' && (
        <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-3xl mx-auto w-full gap-5">
          {taps < 3 ? (
            <>
              <div className="w-full max-w-[380px] h-[300px] sm:h-[360px] cursor-grab active:cursor-grabbing">
                <ThreeStage model="mystery-box" interactive shakeTrigger={taps} />
              </div>
              <KineticText
                text={taps === 0 ? 'Your Surprise Gift' : taps === 1 ? 'Almost Open...' : 'One More Tap!'}
                effect="stretch-rise"
                className="font-display text-3xl sm:text-5xl font-extrabold text-white"
              />
              <button
                type="button"
                onClick={tapBox}
                className="rounded-full bg-fuchsia-500 text-white font-bold px-8 py-4 min-h-[52px] text-base shadow-xl hover:bg-fuchsia-400 transition-colors"
              >
                Tap to Unbox ({taps}/3)
              </button>
            </>
          ) : (
            <div className="space-y-5">
              <img
                src={`${import.meta.env.BASE_URL}assets/cutout-velvet-gift.png`}
                alt="Luxury velvet gift box"
                className="w-52 sm:w-64 mx-auto animate-float-slow drop-shadow-2xl"
              />
              <KineticText
                text="A lifetime supply of my bad jokes. No refunds."
                effect="slam"
                className="font-display text-3xl sm:text-5xl font-extrabold text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.9),0_1px_4px_rgba(0,0,0,0.95)]"
              />
            </div>
          )}
        </main>
      )}

      {/* SCRATCH-OFF DATE NIGHT */}
      {deck.mode === 'scratch' && (
        <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-2xl mx-auto w-full gap-6">
          <KineticText
            text="Who Pays For Dinner Tonight?"
            effect="stretch-rise"
            className="font-display text-3xl sm:text-5xl font-extrabold text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.9),0_1px_4px_rgba(0,0,0,0.95)]"
          />
          <ScratchCard
            revealTitle="YOU DO 💳"
            revealSubtitle="NO REFUNDS"
            onComplete={() => fireConfetti('trombone')}
          />
        </main>
      )}

      {deck.mode === 'captcha' && <CaptchaTrap onPunchline={fireConfetti} />}
      {deck.mode === 'news' && <BreakingNewsPrank onPunchline={fireConfetti} />}
      {deck.mode === 'swipe' && <FakeSwipeTrap onPunchline={fireConfetti} />}
      {deck.mode === 'imessage' && <IMessageTrap onPunchline={fireConfetti} />}

      <footer className="relative z-20 flex justify-center pb-[env(safe-area-inset-bottom)]">
        <button
          type="button"
          onClick={onExit}
          className="text-xs font-mono-tech text-white/60 hover:text-white transition-colors py-2 px-4"
        >
          Back to Prank Studio
        </button>
      </footer>
      </div>
      </DepthParallaxStage>
    </div>
  );
}
