import { useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { encodeCustomDeck, type PrankDeck } from '../data/pranks';

interface CustomPrankModalProps {
  onClose: () => void;
  onLaunch: (deck: PrankDeck) => void;
}

export function CustomPrankModal({ onClose, onLaunch }: CustomPrankModalProps) {
  const [title, setTitle] = useState('Girls I would replace my girlfriend with');
  const [calm, setCalm] = useState('1. No One ❤️');
  const [trap, setTrap] = useState('2. Candice');
  const [punchline, setPunchline] = useState('Can-this dick fit in your mouth?');
  const [copied, setCopied] = useState(false);

  const buildDeck = (): PrankDeck => ({
    id: 'custom',
    title: 'Custom Trap',
    tag: 'CUSTOM',
    mode: 'slides',
    fontClass: 'font-serif-editorial',
    shader: 'silk',
    sceneBg: 'scenes/hero-stage.webp',
    accent: '#fb7185',
    slides: [
      {
        headline: title.trim() || 'Question',
        effect: 'stretch-rise',
        accentColor: '#f8fafc',
        visual: { kind: '3d', model: 'trophy-heart' },
      },
      {
        headline: calm.trim() || 'No One',
        effect: 'type',
        accentColor: '#fda4af',
        visual: { kind: 'svg', variant: 'heart-pulse' },
      },
      {
        headline: trap.trim() || 'Candice',
        effect: 'scramble',
        accentColor: '#fb7185',
        visual: { kind: 'cutout', src: 'assets/cutout-rose-uno.png', alt: 'Uno reverse' },
      },
      {
        headline: punchline.trim() || 'Gotcha',
        subline: 'GOTTEM',
        effect: 'slam',
        accentColor: '#f43f5e',
        visual: { kind: 'svg', variant: 'uno-card' },
        isPunchline: true,
      },
    ],
  });

  const copyShareUrl = () => {
    const encoded = encodeCustomDeck(buildDeck());
    const url = `${window.location.origin}${window.location.pathname}?c=${encodeURIComponent(encoded)}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4">
      <div className="w-full max-w-lg rounded-3xl border border-white/15 bg-zinc-950 p-6 sm:p-8 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-bold tracking-tight">Build Your Own Trap</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <label className="block">
            <span className="text-sm font-medium text-white/70">Slide 1 (Hook)</span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-white focus:border-rose-400 focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-white/70">Slide 2 (False Calm)</span>
            <input
              value={calm}
              onChange={(e) => setCalm(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-white focus:border-rose-400 focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-white/70">Slide 3 (The Setup)</span>
            <input
              value={trap}
              onChange={(e) => setTrap(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-white focus:border-rose-400 focus:outline-none"
            />
          </label>
          <label className="block">
            <span className="text-sm font-medium text-white/70">Slide 4 (Punchline)</span>
            <input
              value={punchline}
              onChange={(e) => setPunchline(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-base text-white focus:border-rose-400 focus:outline-none"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={copyShareUrl}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3.5 min-h-[48px] text-sm font-medium hover:bg-white/10 transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Link Copied' : 'Copy Link'}</span>
          </button>
          <button
            type="button"
            onClick={() => onLaunch(buildDeck())}
            className="flex-1 inline-flex items-center justify-center rounded-full bg-rose-500 px-5 py-3.5 min-h-[48px] text-sm font-bold text-white hover:bg-rose-400 transition-colors"
          >
            Present Now
          </button>
        </div>
      </div>
    </div>
  );
}
