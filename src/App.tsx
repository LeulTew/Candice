import { useEffect, useState } from 'react';
import { ArrowUpRight, Play, Plus, Volume2, VolumeX } from 'lucide-react';
import { PRANK_DECKS, decodeCustomDeck, type PrankDeck } from './data/pranks';
import { ShaderBackdrop } from './components/ShaderBackdrop';
import { ThreeStage } from './components/ThreeStage';
import { KineticText } from './components/KineticText';
import { PresentationStage } from './components/PresentationStage';
import { InteractivePrankStage } from './components/InteractivePrankStage';
import { CustomPrankModal } from './components/CustomPrankModal';
import { TiltSpotlightCard } from './components/ui/TiltSpotlightCard';
import { BorderBeam } from './components/ui/BorderBeam';
import { DepthParallaxStage } from './components/DepthParallaxStage';
import { setSoundMuted, stopAllSounds } from './utils/sound';

export function App() {
  const [activeDeck, setActiveDeck] = useState<PrankDeck | null>(null);
  const [hoveredShader, setHoveredShader] = useState<PrankDeck['shader']>('silk');
  const [hoveredScene, setHoveredScene] = useState<string>('scenes/hero-stage.webp');
  const [showBuilder, setShowBuilder] = useState(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('c');
    if (raw) {
      const decoded = decodeCustomDeck(raw);
      if (decoded) setActiveDeck(decoded);
    }
  }, []);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    setSoundMuted(next);
  };

  const [enteringDeck, setEnteringDeck] = useState<PrankDeck | null>(null);

  const launchDeck = (deck: PrankDeck) => {
    setHoveredShader(deck.shader);
    setHoveredScene(deck.sceneBg);
    setEnteringDeck(deck);
    window.setTimeout(() => {
      setEnteringDeck(null);
      setActiveDeck(deck);
    }, 320);
  };
  const exitDeck = () => {
    stopAllSounds();
    setActiveDeck(null);
    setHoveredShader('silk');
    setHoveredScene('scenes/hero-stage.webp');
  };

  if (activeDeck) {
    return (
      <>
        <ShaderBackdrop theme={activeDeck.shader} intensity={1.15} />
        {activeDeck.mode === 'slides' ? (
          <PresentationStage deck={activeDeck} onExit={exitDeck} />
        ) : (
          <InteractivePrankStage deck={activeDeck} onExit={exitDeck} />
        )}
      </>
    );
  }

  return (
    <div className="relative min-h-[100dvh] w-full">
      <ShaderBackdrop theme={hoveredShader} intensity={1.05} />
      <DepthParallaxStage
        sceneBg={hoveredScene}
        bgOpacityClass="opacity-15"
        enableScrollDive
        stepKey={enteringDeck ? enteringDeck.id : 'home'}
      >
      <div
        className={`min-h-[100dvh] flex flex-col justify-between px-5 sm:px-10 lg:px-16 py-6 sm:py-10 max-w-7xl mx-auto transition-[transform,opacity] duration-300 ease-in ${
          enteringDeck ? 'scale-110 opacity-0' : 'scale-100 opacity-100'
        }`}
      >

      {/* Header */}
      <header className="relative z-10 flex items-center justify-between gap-2">
        <span className="font-display text-lg sm:text-2xl font-extrabold tracking-tight shrink-0">CANDICE</span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute sound' : 'Mute sound'}
            className="inline-flex items-center justify-center rounded-full border border-white/20 bg-black/50 backdrop-blur-md w-10 h-10 sm:w-11 sm:h-11 shrink-0 hover:bg-white/15 transition-colors"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setShowBuilder(true)}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-white/20 bg-black/50 backdrop-blur-md px-3 sm:px-4 py-2 min-h-[40px] sm:min-h-[44px] text-xs sm:text-sm font-medium shrink-0 hover:bg-white/15 transition-colors"
          >
            <Plus className="w-3.5 h-3.5 shrink-0" />
            <span>Custom Trap</span>
          </button>
        </div>
      </header>

      {/* Hero: Asymmetric 3D + Kinetic Headline */}
      <section className="relative z-10 my-6 sm:my-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
        <div className="lg:col-span-7 space-y-6">
          <KineticText
            text="Prank Your Girlfriend."
            effect="stretch-rise"
            className="font-display text-[2.65rem] sm:text-7xl lg:text-8xl font-extrabold tracking-tight drop-shadow-lg"
          />
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => launchDeck(PRANK_DECKS[0])}
              className="inline-flex items-center gap-3 rounded-full bg-rose-500 px-7 py-4 min-h-[52px] text-base font-bold text-white shadow-xl hover:bg-rose-400 transition-colors"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Play Candice</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 h-[280px] sm:h-[360px] w-full">
          <ThreeStage model="trophy-heart" interactive />
        </div>
      </section>

      {/* Prank Decks Grid with Scene Previews */}
      <section aria-label="Prank decks" className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pb-6">
        {PRANK_DECKS.map((deck, idx) => (
          <TiltSpotlightCard
            key={deck.id}
            spotlightColor={`${deck.accent}38`}
            onMouseEnter={() => {
              setHoveredShader(deck.shader);
              setHoveredScene(deck.sceneBg);
            }}
            onFocus={() => {
              setHoveredShader(deck.shader);
              setHoveredScene(deck.sceneBg);
            }}
            onClick={() => launchDeck(deck)}
            className="group text-left rounded-3xl border border-white/20 bg-black/45 backdrop-blur-xl p-5 min-h-[164px] flex flex-col justify-between hover:border-white/45"
          >
            {idx === 0 && <BorderBeam color={deck.accent} />}
            <img
              src={`${import.meta.env.BASE_URL}${deck.sceneBg}`}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 z-0 h-full w-full object-cover opacity-50 group-hover:opacity-75 group-hover:scale-105 transition-[opacity,transform] duration-300"
            />
            <div className="relative z-10 flex items-center justify-between w-full">
              <span
                className="text-xs font-mono-tech font-bold px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm"
                style={{ color: deck.accent }}
              >
                {deck.tag}
              </span>
              <ArrowUpRight className="w-5 h-5 text-white/75 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>

            <h2 className={`relative z-10 ${deck.fontClass} text-xl sm:text-2xl font-bold text-white mt-4 leading-tight drop-shadow-md`}>
              {deck.title}
            </h2>
          </TiltSpotlightCard>
        ))}
      </section>

      {showBuilder && (
        <CustomPrankModal
          onClose={() => setShowBuilder(false)}
          onLaunch={(custom) => {
            setShowBuilder(false);
            setActiveDeck(custom);
          }}
        />
      )}
      </div>
      </DepthParallaxStage>
    </div>
  );
}

export default App;
