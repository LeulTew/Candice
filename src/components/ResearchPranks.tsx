import { useEffect, useState } from 'react';
import { Check, MoreHorizontal, Radio, ShieldCheck, ChevronRight } from 'lucide-react';
import { KineticText } from './KineticText';
import { playGlitch, playPop } from '../utils/sound';

interface TrapProps {
  onPunchline: (sound?: 'laugh' | 'trombone' | 'fanfare') => void;
}

export function CaptchaTrap({ onPunchline }: TrapProps) {
  const [step, setStep] = useState<'check' | 'grid' | 'twist'>('check');
  const [selected, setSelected] = useState<number[]>([]);

  const toggleTile = (idx: number) => {
    playPop();
    setSelected((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  };

  return (
    <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-md mx-auto w-full gap-5">
      {step === 'check' && (
        <div className="w-full rounded-2xl bg-white text-neutral-900 p-6 shadow-2xl border border-neutral-200 space-y-4">
          <div className="text-xs font-mono-tech text-neutral-500 uppercase tracking-wider">Security Check</div>
          <div className="flex items-center justify-between rounded-xl border border-neutral-300 bg-neutral-50 px-4 py-3.5">
            <button
              type="button"
              onClick={() => {
                playPop();
                setStep('grid');
              }}
              className="flex items-center gap-3 text-left font-medium text-neutral-800"
            >
              <span className="w-7 h-7 rounded border-2 border-neutral-400 bg-white flex items-center justify-center hover:border-sky-500" />
              <span>I am not a robot</span>
            </button>
            <ShieldCheck className="w-7 h-7 text-sky-600" />
          </div>
        </div>
      )}

      {step === 'grid' && (
        <div className="w-full rounded-2xl bg-white text-neutral-900 p-5 shadow-2xl border border-neutral-200 space-y-4">
          <div className="rounded-xl bg-sky-600 text-white p-4 text-left">
            <div className="text-xs opacity-85">Select all squares with</div>
            <div className="text-xl font-bold">Traffic Lights</div>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: 9 }, (_, i) => {
              const active = selected.includes(i);
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => toggleTile(i)}
                  className={`relative h-20 rounded-lg border-2 flex items-center justify-center text-2xl transition-colors ${
                    active ? 'border-sky-600 bg-sky-50' : 'border-neutral-200 bg-neutral-100 hover:bg-neutral-200'
                  }`}
                >
                  <span>{i % 2 === 0 ? '🚦' : '🚗'}</span>
                  {active && (
                    <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-sky-600 text-white flex items-center justify-center">
                      <Check className="w-3 h-3" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => {
              playGlitch();
              setStep('twist');
              onPunchline('laugh');
            }}
            className="w-full rounded-xl bg-sky-600 text-white font-bold py-3.5 min-h-[48px] hover:bg-sky-500 transition-colors"
          >
            VERIFY
          </button>
        </div>
      )}

      {step === 'twist' && (
        <div className="space-y-4">
          <div className="inline-block rounded-full bg-rose-500/20 border border-rose-400/50 px-4 py-1 text-xs font-mono-tech font-bold text-rose-200">
            VERIFICATION FAILED
          </div>
          <KineticText
            text="ERROR: Too cute to verify. ❤️"
            effect="slam"
            className="font-display text-4xl sm:text-5xl font-extrabold text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.9)]"
          />
        </div>
      )}
    </main>
  );
}

const NEWS_BEATS = [
  'BREAKING NEWS: Urgent Local Alert.',
  'Police searching for dangerous suspect.',
  'Last seen near your couch.',
  'Wanted for stealing all blankets.',
  'Reward: One iced coffee immediately.',
];

export function BreakingNewsPrank({ onPunchline }: TrapProps) {
  const [beat, setBeat] = useState(0);

  useEffect(() => {
    if (beat >= NEWS_BEATS.length - 1) return;
    const id = window.setTimeout(() => {
      const nxt = beat + 1;
      setBeat(nxt);
      if (nxt === NEWS_BEATS.length - 1) {
        onPunchline('laugh');
      } else {
        playGlitch();
      }
    }, 2100);
    return () => window.clearTimeout(id);
  }, [beat, onPunchline]);

  return (
    <main className="relative z-10 flex-1 flex flex-col items-center justify-center w-full max-w-3xl mx-auto gap-6">
      <div className="w-full rounded-3xl overflow-hidden border-2 border-red-500 bg-black/75 backdrop-blur-xl shadow-2xl">
        <div className="flex items-center justify-between bg-red-600 px-5 py-2.5 text-white font-mono-tech text-xs font-bold">
          <span className="inline-flex items-center gap-2">
            <Radio className="w-4 h-4 animate-pulse" />
            <span>LIVE • CHANNEL 24</span>
          </span>
          <span>URGENT</span>
        </div>

        <div className="p-7 sm:p-10 text-center space-y-6">
          {beat >= 3 && beat < 4 && (
            <img
              src={`${import.meta.env.BASE_URL}scenes/cat-shocked.webp`}
              alt="Shocked suspect"
              className="w-56 sm:w-64 mx-auto rounded-2xl border-2 border-red-500 shadow-xl"
            />
          )}
          {beat === 4 && (
            <img
              src={`${import.meta.env.BASE_URL}assets/cutout-coffee-cup.png`}
              alt="Iced coffee reward"
              className="w-36 sm:w-44 mx-auto animate-float-slow drop-shadow-2xl"
            />
          )}
          <KineticText
            key={beat}
            text={NEWS_BEATS[beat]}
            effect="slam"
            className="font-display text-3xl sm:text-5xl font-extrabold text-white"
          />
        </div>

        <div className="bg-white text-red-700 font-mono-tech text-xs font-extrabold px-4 py-2 text-left">
          BREAKING: SUSPECT ARMED WITH COLD FEET &amp; NO CHILL
        </div>
      </div>
    </main>
  );
}

const SWIPE_CARDS = [
  '5 things I adore about you',
  '1. Your terrible morning hair.',
  '2. Your laugh during bad movies.',
  '3. Your loyalty to iced coffee.',
  '4. Swipe for the real secret.',
];

export function FakeSwipeTrap({ onPunchline }: TrapProps) {
  const [idx, setIdx] = useState(0);
  const [trapped, setTrapped] = useState(false);

  const advance = () => {
    if (trapped) return;
    if (idx < SWIPE_CARDS.length - 1) {
      playPop();
      setIdx((i) => i + 1);
    } else {
      setTrapped(true);
      onPunchline('laugh');
    }
  };

  return (
    <main className="relative z-10 flex-1 flex flex-col items-center justify-center w-full max-w-sm mx-auto gap-5">
      {!trapped ? (
        <div className="w-full rounded-3xl border border-white/20 bg-black/65 backdrop-blur-xl p-6 sm:p-8 shadow-2xl space-y-6 text-center">
          <div className="flex justify-end">
            <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-mono-tech font-bold text-white">
              {idx === 4 ? '5/6' : `${idx + 1}/5`}
            </span>
          </div>

          <KineticText
            key={idx}
            text={SWIPE_CARDS[idx]}
            effect="stretch-rise"
            className="font-display text-2xl sm:text-3xl font-bold text-white min-h-[110px] flex items-center justify-center"
          />

          {/* Fake 6th dot on slide 5 */}
          <div className="flex items-center justify-center gap-1.5" aria-hidden="true">
            {Array.from({ length: idx === 4 ? 6 : 5 }, (_, d) => (
              <span
                key={d}
                className={`h-2 rounded-full transition-[width,background-color] ${d === idx ? 'w-5 bg-white' : 'w-2 bg-white/35'}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={advance}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-black font-bold py-3.5 min-h-[48px] hover:bg-white/90 transition-colors"
          >
            <span>Swipe Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <KineticText
          text="Gotcha. Slide six never existed. 😂"
          effect="slam"
          className="font-display text-4xl sm:text-5xl font-extrabold text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.9)]"
        />
      )}
    </main>
  );
}

export function IMessageTrap({ onPunchline }: TrapProps) {
  const [phase, setPhase] = useState<'chat' | 'update' | 'done'>('chat');

  return (
    <main className="relative z-10 flex-1 flex flex-col items-center justify-center w-full max-w-sm mx-auto gap-5">
      {phase === 'chat' && (
        <div className="w-full rounded-3xl border border-white/15 bg-neutral-900/90 backdrop-blur-xl p-5 shadow-2xl space-y-4">
          <div className="text-center text-xs font-medium text-white/60 pb-2 border-b border-white/10">
            iMessage • Today 7:42 PM
          </div>
          <div className="flex flex-col items-start gap-2.5">
            <div className="rounded-2xl rounded-bl-sm bg-neutral-800 px-4 py-2.5 text-sm text-white">
              We need to talk.
            </div>
            <div className="rounded-2xl rounded-bl-sm bg-neutral-800 px-4 py-2 flex items-center">
              <MoreHorizontal className="w-5 h-5 text-white/60 animate-pulse" />
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              playGlitch();
              setPhase('update');
            }}
            className="w-full rounded-full bg-sky-500 text-white font-bold py-3.5 min-h-[48px] hover:bg-sky-400 transition-colors"
          >
            Open Message
          </button>
        </div>
      )}

      {phase === 'update' && (
        <div className="w-full rounded-3xl bg-black border border-white/15 p-8 text-center space-y-6 shadow-2xl">
          <div className="text-4xl"></div>
          <div className="text-sm font-mono-tech text-white/85">Updating iOS... 99%</div>
          <div className="w-full h-1.5 rounded-full bg-white/20 overflow-hidden">
            <div className="h-full w-[99%] bg-white" />
          </div>
          <button
            type="button"
            onClick={() => {
              setPhase('done');
              onPunchline('laugh');
            }}
            className="text-xs font-mono-tech text-rose-400 hover:text-rose-300"
          >
            Tap Screen (Do Not Close)
          </button>
        </div>
      )}

      {phase === 'done' && (
        <div className="space-y-4">
          <img
            src={`${import.meta.env.BASE_URL}assets/cutout-laugh-cat.png`}
            alt="Laughing cat"
            className="w-44 sm:w-52 mx-auto animate-float-slow drop-shadow-2xl"
          />
          <KineticText
            text="Pranked! Just wanted your attention. 😂"
            effect="slam"
            className="font-display text-4xl sm:text-5xl font-extrabold text-white [text-shadow:0_4px_24px_rgba(0,0,0,0.9)]"
          />
        </div>
      )}
    </main>
  );
}
