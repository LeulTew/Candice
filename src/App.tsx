import { useEffect, useState } from 'react';
import { ArrowUpRight, Play, Plus } from 'lucide-react';
import { PRANK_DECKS, decodeCustomDeck, type PrankDeck } from './data/pranks';
import { ShaderBackdrop } from './components/ShaderBackdrop';
import { ThreeStage } from './components/ThreeStage';
import { KineticText } from './components/KineticText';
import { PresentationStage } from './components/PresentationStage';
import { CustomPrankModal } from './components/CustomPrankModal';

export function App() {
  const [activeDeck, setActiveDeck] = useState<PrankDeck | null>(null);
  const [hoveredShader, setHoveredShader] = useState<PrankDeck['shader']>('silk');
  const [showBuilder, setShowBuilder] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get('c');
    if (raw) {
      const decoded = decodeCustomDeck(raw);
      if (decoded) setActiveDeck(decoded);
    }
  }, []);

  if (activeDeck) {
    return (
      <>
        <ShaderBackdrop theme={activeDeck.shader} intensity={1.05} />
        <PresentationStage deck={activeDeck} onExit={() => setActiveDeck(null)} />
      </>
    );
  }

  return (
    <div className="min-h-[100dvh] flex flex-col justify-between px-5 sm:px-10 lg:px-16 py-6 sm:py-10 max-w-7xl mx-auto">
      <ShaderBackdrop theme={hoveredShader} intensity={0.9} />

      {/* Header */}
      <header className="flex items-center justify-between gap-4">
        <span className="font-display text-xl sm:text-2xl font-extrabold tracking-tight">CANDICE</span>
        <button
          type="button"
          onClick={() => setShowBuilder(true)}
          className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md px-4 py-2.5 min-h-[44px] text-sm font-medium hover:bg-white/20 transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Custom Trap</span>
        </button>
      </header>

      {/* Hero: Asymmetric 3D + Kinetic Headline */}
      <section className="my-8 sm:my-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
        <div className="lg:col-span-7 space-y-6">
          <KineticText
            text="Prank Your Girlfriend."
            effect="stretch-rise"
            className="font-display text-[2.65rem] sm:text-7xl lg:text-8xl font-extrabold tracking-tight"
          />
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setActiveDeck(PRANK_DECKS[0])}
              className="inline-flex items-center gap-3 rounded-full bg-rose-500 px-7 py-4 min-h-[52px] text-base font-bold text-white shadow-lg hover:bg-rose-400 transition-colors"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>Play Candice</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 h-[260px] sm:h-[340px] w-full">
          <ThreeStage model="trophy-heart" />
        </div>
      </section>

      {/* Prank Decks Grid */}
      <section aria-label="Prank decks" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pb-6">
        {PRANK_DECKS.map((deck) => (
          <button
            key={deck.id}
            type="button"
            onMouseEnter={() => setHoveredShader(deck.shader)}
            onFocus={() => setHoveredShader(deck.shader)}
            onClick={() => setActiveDeck(deck)}
            className="group text-left rounded-3xl border border-white/12 bg-black/45 backdrop-blur-xl p-6 min-h-[150px] flex flex-col justify-between hover:border-white/35 hover:bg-white/[0.08] transition-colors duration-200"
          >
            <div className="flex items-center justify-between w-full">
              <span
                className="text-xs font-mono-tech font-semibold"
                style={{ color: deck.accent }}
              >
                {deck.tag}
              </span>
              <ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </div>

            <h2 className={`${deck.fontClass} text-2xl sm:text-3xl font-bold text-white mt-4 leading-tight`}>
              {deck.title}
            </h2>
          </button>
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
  );
}

export default App;
