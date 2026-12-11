export type ShaderTheme = 'silk' | 'bloodfog' | 'crt' | 'cyber' | 'aurora';
export type TextEffect = 'stretch-rise' | 'type' | 'scramble' | 'slam' | 'focus-brackets';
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
  shake?: boolean;
}

export interface PrankDeck {
  id: string;
  title: string;
  tag: string;
  fontClass: string;
  shader: ShaderTheme;
  accent: string;
  slides: PrankSlide[];
}

export const PRANK_DECKS: PrankDeck[] = [
  {
    id: 'candice',
    title: 'Girls I Would Replace You With',
    tag: 'KEYNOTE TRAP',
    fontClass: 'font-serif-editorial',
    shader: 'silk',
    accent: '#fb7185',
    slides: [
      {
        headline: 'Girls I would replace my girlfriend with',
        effect: 'stretch-rise',
        accentColor: '#f8fafc',
        visual: { kind: '3d', model: 'trophy-heart' },
      },
      {
        headline: '1. No One ❤️',
        effect: 'type',
        accentColor: '#fda4af',
        visual: { kind: 'svg', variant: 'heart-pulse' },
      },
      {
        headline: '2. Candice',
        effect: 'scramble',
        accentColor: '#fb7185',
        visual: { kind: 'cutout', src: 'assets/cutout-rose-uno.png', alt: 'Glass rose and Uno reverse card' },
        shake: true,
      },
      {
        headline: 'Can-this dick fit in your mouth?',
        subline: 'GOTTEM',
        effect: 'slam',
        accentColor: '#f43f5e',
        visual: { kind: 'svg', variant: 'uno-card' },
        isPunchline: true,
        shake: true,
      },
    ],
  },
  {
    id: 'breakup-horror',
    title: '3 Reasons We Are Breaking Up',
    tag: 'ZOMBIE HORROR',
    fontClass: 'font-horror',
    shader: 'bloodfog',
    accent: '#84cc16',
    slides: [
      {
        headline: '3 Reasons I Am Breaking Up With You',
        effect: 'focus-brackets',
        accentColor: '#ef4444',
        visual: { kind: 'cutout', src: 'assets/cutout-skull-heart.png', alt: 'Obsidian zombie heart padlock' },
      },
      {
        headline: '1. You Are Too Cute',
        effect: 'type',
        accentColor: '#a3e635',
        visual: { kind: 'none' },
      },
      {
        headline: '2. You Steal All My Hoodies',
        effect: 'scramble',
        accentColor: '#facc15',
        visual: { kind: '3d', model: 'skull-monolith' },
      },
      {
        headline: '3. Pay The Hoodie Tax: Fries Now 🍟',
        effect: 'slam',
        accentColor: '#84cc16',
        visual: { kind: 'cutout', src: 'assets/cutout-skull-heart.png', alt: 'Zombie heart' },
        isPunchline: true,
        shake: true,
      },
    ],
  },
  {
    id: 'q4-review',
    title: 'Girlfriend Q4 Performance Review',
    tag: 'CORPORATE DECK',
    fontClass: 'font-display',
    shader: 'aurora',
    accent: '#38bdf8',
    slides: [
      {
        headline: 'Q4 Girlfriend Performance Review',
        effect: 'stretch-rise',
        accentColor: '#e0f2fe',
        visual: { kind: 'svg', variant: 'kpi-chart' },
      },
      {
        headline: 'Cuddles KPI: +420% YoY',
        effect: 'type',
        accentColor: '#38bdf8',
        visual: { kind: '3d', model: 'trophy-heart' },
      },
      {
        headline: 'Sharing Fries: Critical Deficit (-99%)',
        effect: 'scramble',
        accentColor: '#fb923c',
        visual: { kind: 'svg', variant: 'kpi-chart' },
        shake: true,
      },
      {
        headline: 'Verdict: Contract Renewed Forever',
        subline: 'SIGN HERE',
        effect: 'slam',
        accentColor: '#34d399',
        visual: { kind: '3d', model: 'trophy-heart' },
        isPunchline: true,
      },
    ],
  },
  {
    id: 'arcade-crushes',
    title: 'My Secret Crushes Tier List',
    tag: '8-BIT ARCADE',
    fontClass: 'font-arcade',
    shader: 'crt',
    accent: '#22d3ee',
    slides: [
      {
        headline: 'SECRET CRUSHES TIER LIST',
        effect: 'scramble',
        accentColor: '#22d3ee',
        visual: { kind: 'cutout', src: 'assets/cutout-arcade-crown.png', alt: 'Retro neon arcade crown' },
      },
      {
        headline: 'S-TIER: NOBODY',
        effect: 'type',
        accentColor: '#a78bfa',
        visual: { kind: 'none' },
      },
      {
        headline: 'SS-TIER: JOE',
        effect: 'focus-brackets',
        accentColor: '#f472b6',
        visual: { kind: 'cutout', src: 'assets/cutout-arcade-crown.png', alt: 'Retro neon arcade crown' },
        shake: true,
      },
      {
        headline: 'JOE MAMA.',
        subline: 'K.O.',
        effect: 'slam',
        accentColor: '#facc15',
        visual: { kind: 'cutout', src: 'assets/cutout-arcade-crown.png', alt: 'Retro neon arcade crown' },
        isPunchline: true,
        shake: true,
      },
    ],
  },
  {
    id: 'anniversary-box',
    title: 'What I Got You For Tonight',
    tag: 'MYSTERY 3D',
    fontClass: 'font-display',
    shader: 'cyber',
    accent: '#e879f9',
    slides: [
      {
        headline: 'Your Surprise Gift',
        effect: 'stretch-rise',
        accentColor: '#f5d0fe',
        visual: { kind: '3d', model: 'mystery-box' },
      },
      {
        headline: 'Hint: Shiny, Priceless, Unforgettable',
        effect: 'type',
        accentColor: '#e879f9',
        visual: { kind: 'cutout', src: 'assets/cutout-velvet-gift.png', alt: 'Luxury black gift box with holographic bow' },
      },
      {
        headline: 'Tap To Unbox...',
        effect: 'focus-brackets',
        accentColor: '#f0abfc',
        visual: { kind: '3d', model: 'mystery-box' },
        shake: true,
      },
      {
        headline: 'Me. Still Obsessed With You.',
        subline: 'NO REFUNDS',
        effect: 'slam',
        accentColor: '#f43f5e',
        visual: { kind: 'cutout', src: 'assets/cutout-velvet-gift.png', alt: 'Gift reveal' },
        isPunchline: true,
      },
    ],
  },
  {
    id: 'wendys-trap',
    title: 'Pick Our Dinner Spot',
    tag: 'QUICK TRAP',
    fontClass: 'font-mono-tech',
    shader: 'cyber',
    accent: '#f97316',
    slides: [
      {
        headline: 'Where Should We Eat Tonight?',
        effect: 'stretch-rise',
        accentColor: '#fed7aa',
        visual: { kind: 'none' },
      },
      {
        headline: 'Craving Wendy’s?',
        effect: 'type',
        accentColor: '#fb923c',
        visual: { kind: 'svg', variant: 'uno-card' },
      },
      {
        headline: 'WHEN DEEZ...',
        subline: 'TOO SLOW',
        effect: 'slam',
        accentColor: '#ef4444',
        visual: { kind: 'cutout', src: 'assets/cutout-rose-uno.png', alt: 'Uno reverse card' },
        isPunchline: true,
        shake: true,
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
