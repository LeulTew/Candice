export type ShaderTheme = 'silk' | 'bloodfog' | 'crt' | 'cyber' | 'aurora';
export type TextEffect = 'stretch-rise' | 'type' | 'scramble' | 'slam' | 'focus-brackets';
export type PrankMode = 'slides' | 'runaway' | 'whois' | 'crash' | 'unbox' | 'scratch' | 'captcha' | 'news' | 'swipe' | 'imessage';

export type SlideVisual =
  | { kind: '3d'; model: 'trophy-heart' | 'mystery-box' | 'skull-monolith' }
  | { kind: 'cutout'; src: string; alt: string }
  | { kind: 'svg'; variant: 'kpi-chart' | 'uno-card' | 'heart-pulse' }
  | { kind: 'none' };

export interface PrankSlide {
  headline: string;
  subline?: string;
  effect: TextEffect;
  accentColor: string;
  visual: SlideVisual;
  isPunchline?: boolean;
}

export interface PrankDeck {
  id: string;
  title: string;
  tag: string;
  mode: PrankMode;
  fontClass: string;
  shader: ShaderTheme;
  sceneBg: string;
  accent: string;
  slides: PrankSlide[];
}

export const PRANK_DECKS: PrankDeck[] = [
  {
    id: 'candice',
    title: 'Girls I Would Replace You With',
    tag: 'KEYNOTE TRAP',
    mode: 'slides',
    fontClass: 'font-serif-editorial',
    shader: 'silk',
    sceneBg: 'scenes/hero-stage.webp',
    accent: '#fb7185',
    slides: [
      {
        headline: 'Girls I would replace my girlfriend with',
        effect: 'stretch-rise',
        accentColor: '#ffffff',
        visual: { kind: '3d', model: 'trophy-heart' },
      },
      {
        headline: '1. No One ❤️',
        effect: 'type',
        accentColor: '#ffffff',
        visual: { kind: 'svg', variant: 'heart-pulse' },
      },
      {
        headline: '2. Candice',
        effect: 'scramble',
        accentColor: '#ffffff',
        visual: { kind: 'cutout', src: 'assets/cutout-rose-uno.png', alt: 'Glass rose and Uno reverse card' },
      },
      {
        headline: 'Can-this dick fit in your mouth?',
        subline: 'GOTTEM',
        effect: 'slam',
        accentColor: '#ffffff',
        visual: { kind: 'cutout', src: 'assets/cutout-laugh-cat.png', alt: 'Laughing tuxedo cat in sunglasses' },
        isPunchline: true,
      },
    ],
  },
  {
    id: 'runaway',
    title: 'Do You Forgive Me?',
    tag: 'DODGE TRAP',
    mode: 'runaway',
    fontClass: 'font-arcade',
    shader: 'crt',
    sceneBg: 'scenes/arcade-synth.webp',
    accent: '#22d3ee',
    slides: [
      {
        headline: 'Will you forgive me for eating your fries?',
        effect: 'scramble',
        accentColor: '#ffffff',
        visual: { kind: 'cutout', src: 'assets/cutout-arcade-crown.png', alt: 'Retro arcade crown' },
      },
    ],
  },
  {
    id: 'whois',
    title: 'New Text: "Don’t Tell Her"',
    tag: 'LOCK SCREEN',
    mode: 'whois',
    fontClass: 'font-display',
    shader: 'aurora',
    sceneBg: 'scenes/snooping-reveal.webp',
    accent: '#38bdf8',
    slides: [
      {
        headline: 'Caught You Snooping 👀',
        effect: 'slam',
        accentColor: '#ffffff',
        visual: { kind: 'none' },
        isPunchline: true,
      },
    ],
  },
  {
    id: 'crash',
    title: '2026 Couple Compatibility Test',
    tag: 'FAKE HACK',
    mode: 'crash',
    fontClass: 'font-mono-tech',
    shader: 'cyber',
    sceneBg: 'scenes/hack-matrix.webp',
    accent: '#f43f5e',
    slides: [
      {
        headline: 'Relax. Just wanted to remind you I love you.',
        effect: 'slam',
        accentColor: '#34d399',
        visual: { kind: 'svg', variant: 'heart-pulse' },
        isPunchline: true,
      },
    ],
  },
  {
    id: 'unbox',
    title: 'Tap To Open Your Gift',
    tag: '3D UNBOX',
    mode: 'unbox',
    fontClass: 'font-display',
    shader: 'cyber',
    sceneBg: 'scenes/cyber-vault.webp',
    accent: '#e879f9',
    slides: [
      {
        headline: 'A lifetime supply of my bad jokes.',
        subline: 'NO REFUNDS',
        effect: 'slam',
        accentColor: '#ffffff',
        visual: { kind: 'cutout', src: 'assets/cutout-velvet-gift.png', alt: 'Luxury gift reveal' },
        isPunchline: true,
      },
    ],
  },
  {
    id: 'breakup-horror',
    title: '3 Reasons We Are Breaking Up',
    tag: 'HORROR DECK',
    mode: 'slides',
    fontClass: 'font-horror',
    shader: 'bloodfog',
    sceneBg: 'scenes/horror-moon.webp',
    accent: '#84cc16',
    slides: [
      {
        headline: '3 Reasons I Am Breaking Up With You',
        effect: 'focus-brackets',
        accentColor: '#f87171',
        visual: { kind: 'cutout', src: 'assets/cutout-skull-heart.png', alt: 'Obsidian zombie heart padlock' },
      },
      {
        headline: '1. You Are Too Cute',
        effect: 'type',
        accentColor: '#ffffff',
        visual: { kind: 'none' },
      },
      {
        headline: '2. You Steal All My Hoodies',
        effect: 'scramble',
        accentColor: '#fef08a',
        visual: { kind: '3d', model: 'skull-monolith' },
      },
      {
        headline: '3. Pay The Hoodie Tax: Fries Now 🍟',
        effect: 'slam',
        accentColor: '#d9f99d',
        visual: { kind: 'cutout', src: 'assets/cutout-skull-heart.png', alt: 'Zombie heart' },
        isPunchline: true,
      },
    ],
  },
  {
    id: 'wrapped',
    title: '2026 Relationship Wrapped',
    tag: 'WRAPPED',
    mode: 'slides',
    fontClass: 'font-display',
    shader: 'aurora',
    sceneBg: 'scenes/wrapped-stage.webp',
    accent: '#4ade80',
    slides: [
      {
        headline: 'Your 2026 Relationship Wrapped',
        effect: 'stretch-rise',
        accentColor: '#ffffff',
        visual: { kind: '3d', model: 'trophy-heart' },
      },
      {
        headline: 'Minutes Stealing My Fries: 42,069',
        effect: 'type',
        accentColor: '#4ade80',
        visual: { kind: 'svg', variant: 'kpi-chart' },
      },
      {
        headline: 'Top Genre: Leaving Me On Read',
        effect: 'focus-brackets',
        accentColor: '#facc15',
        visual: { kind: 'cutout', src: 'assets/cutout-arcade-crown.png', alt: 'Crown' },
      },
      {
        headline: 'Still My #1 Artist Forever.',
        subline: 'TOP 0.001%',
        effect: 'slam',
        accentColor: '#ffffff',
        visual: { kind: 'cutout', src: 'assets/cutout-rose-uno.png', alt: 'Rose' },
        isPunchline: true,
      },
    ],
  },
  {
    id: 'scratch-dinner',
    title: 'Scratch-Off Date Night',
    tag: 'SCRATCH CARD',
    mode: 'scratch',
    fontClass: 'font-display',
    shader: 'silk',
    sceneBg: 'scenes/scratch-gold.webp',
    accent: '#facc15',
    slides: [
      {
        headline: 'YOU PAY TONIGHT 💳',
        effect: 'slam',
        accentColor: '#facc15',
        visual: { kind: 'none' },
        isPunchline: true,
      },
    ],
  },
  {
    id: 'captcha-trap',
    title: 'Security Check: Prove You’re Human',
    tag: 'RECAPTCHA',
    mode: 'captcha',
    fontClass: 'font-sans',
    shader: 'aurora',
    sceneBg: 'scenes/hack-matrix.webp',
    accent: '#38bdf8',
    slides: [
      {
        headline: 'ERROR: Too cute to verify.',
        effect: 'slam',
        accentColor: '#38bdf8',
        visual: { kind: 'none' },
        isPunchline: true,
      },
    ],
  },
  {
    id: 'breaking-news',
    title: 'BREAKING NEWS: Local Suspect',
    tag: 'LIVE TV',
    mode: 'news',
    fontClass: 'font-display',
    shader: 'bloodfog',
    sceneBg: 'scenes/horror-moon.webp',
    accent: '#ef4444',
    slides: [
      {
        headline: 'Wanted for stealing all blankets.',
        effect: 'slam',
        accentColor: '#ef4444',
        visual: { kind: 'none' },
        isPunchline: true,
      },
    ],
  },
  {
    id: 'fake-swipe',
    title: '5 Things I Adore About You',
    tag: 'FAKE SWIPE',
    mode: 'swipe',
    fontClass: 'font-display',
    shader: 'silk',
    sceneBg: 'scenes/hero-stage.webp',
    accent: '#f472b6',
    slides: [
      {
        headline: 'Gotcha. Slide six never existed.',
        effect: 'slam',
        accentColor: '#f472b6',
        visual: { kind: 'none' },
        isPunchline: true,
      },
    ],
  },
  {
    id: 'imessage-talk',
    title: 'We Need To Talk.',
    tag: 'IMESSAGE',
    mode: 'imessage',
    fontClass: 'font-sans',
    shader: 'aurora',
    sceneBg: 'scenes/neon-heart.webp',
    accent: '#38bdf8',
    slides: [
      {
        headline: 'Pranked! Just wanted your attention.',
        effect: 'slam',
        accentColor: '#38bdf8',
        visual: { kind: 'none' },
        isPunchline: true,
      },
    ],
  },
];

export function encodeCustomDeck(deck: PrankDeck): string {
  const json = JSON.stringify(deck);
  return btoa(unescape(encodeURIComponent(json)));
}

export function decodeCustomDeck(encoded: string): PrankDeck | null {
  try {
    const json = decodeURIComponent(escape(atob(encoded)));
    const parsed = JSON.parse(json) as PrankDeck;
    if (!parsed || !Array.isArray(parsed.slides) || parsed.slides.length === 0) return null;
    return parsed;
  } catch {
    return null;
  }
}
