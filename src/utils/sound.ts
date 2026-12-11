let audioCtx: AudioContext | null = null;
let isMuted = false;
let activeAudio: HTMLAudioElement | null = null;
let activeMusicGain: GainNode | null = null;
let activeMusicOscs: OscillatorNode[] = [];

export function stopAllSounds() {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  if (activeMusicGain) {
    try {
      activeMusicGain.disconnect();
    } catch {
      // ignore already disconnected
    }
    activeMusicGain = null;
  }
  for (const osc of activeMusicOscs) {
    try {
      osc.stop();
      osc.disconnect();
    } catch {
      // ignore already stopped
    }
  }
  activeMusicOscs = [];
}

export function setSoundMuted(muted: boolean) {
  isMuted = muted;
  if (muted) {
    stopAllSounds();
  }
}

export function getSoundMuted() {
  return isMuted;
}

function getCtx(): AudioContext | null {
  if (isMuted || typeof window === 'undefined') return null;
  if (!audioCtx) {
    const win = window as Window & { webkitAudioContext?: typeof AudioContext };
    const Ctx = window.AudioContext ?? win.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx?.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playClip(file: string, volume = 0.75) {
  if (isMuted || typeof window === 'undefined') return;
  if (activeAudio) {
    activeAudio.pause();
    activeAudio = null;
  }
  const audio = new Audio(`${import.meta.env.BASE_URL}audio/${file}`);
  audio.volume = volume;
  activeAudio = audio;
  audio.play().catch(() => {});
}

export function playLaugh() {
  playClip('cartoon-laugh.ogg', 0.8);
}

export function playEvilLaugh() {
  playClip('evil-laugh.ogg', 0.75);
}

export function playSadTrombone() {
  playClip('sad-trombone.ogg', 0.8);
}

export function playRomanticChord() {
  const ctx = getCtx();
  if (!ctx) return;
  // Sweet warm major-9th arpeggio to lull her into false calm
  const notes = [261.63, 329.63, 392.0, 493.88, 587.33];
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    const start = ctx.currentTime + i * 0.11;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.08, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.9);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.92);
  });
}

export function playPop() {
  const ctx = getCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.setValueAtTime(520, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.08);
  gain.gain.setValueAtTime(0.12, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.1);
}

export function playDodge() {
  const ctx = getCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(340, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(160, ctx.currentTime + 0.14);
  gain.gain.setValueAtTime(0.15, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.15);
}

export function playGlitch() {
  const ctx = getCtx();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(120, ctx.currentTime);
  osc.frequency.setValueAtTime(240, ctx.currentTime + 0.04);
  osc.frequency.setValueAtTime(85, ctx.currentTime + 0.08);
  gain.gain.setValueAtTime(0.12, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.16);
}

export function playFanfare() {
  const ctx = getCtx();
  if (!ctx) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    const start = ctx.currentTime + i * 0.07;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.14, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.36);
  });
}

// Note frequencies (Hz) for Rick Astley - "Never Gonna Give You Up" chorus
const RICK_NOTES: Record<string, number> = {
  Bb2: 116.54,
  C3: 130.81,
  D3: 146.83,
  G2: 98.0,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
  F5: 698.46,
};

// [note, durationInSixteenths]
const RICK_MELODY: ReadonlyArray<readonly [keyof typeof RICK_NOTES | null, number]> = [
  // "Ne-ver gon-na give you up"
  ['F4', 1], ['G4', 1], ['Bb4', 1], ['G4', 1],
  ['D5', 3], ['D5', 3], ['C5', 6],
  // "Ne-ver gon-na let you down"
  ['F4', 1], ['G4', 1], ['Bb4', 1], ['G4', 1],
  ['C5', 3], ['C5', 3], ['Bb4', 3], ['A4', 1], ['G4', 2],
  // "Ne-ver gon-na run a-round and de-sert you"
  ['F4', 1], ['G4', 1], ['Bb4', 1], ['G4', 1],
  ['Bb4', 4], ['C5', 2], ['A4', 3], ['G4', 1],
  ['F4', 4], ['F4', 2], ['C5', 4], ['Bb4', 6],
  // "Ne-ver gon-na make you cry"
  ['F4', 1], ['G4', 1], ['Bb4', 1], ['G4', 1],
  ['D5', 3], ['D5', 3], ['C5', 6],
  // "Ne-ver gon-na say good-bye"
  ['F4', 1], ['G4', 1], ['Bb4', 1], ['G4', 1],
  ['F5', 4], ['A4', 2], ['Bb4', 3], ['A4', 1], ['G4', 2],
  // "Ne-ver gon-na tell a lie and hurt you"
  ['F4', 1], ['G4', 1], ['Bb4', 1], ['G4', 1],
  ['Bb4', 4], ['C5', 2], ['A4', 3], ['G4', 1],
  ['F4', 4], ['F4', 2], ['C5', 4], ['Bb4', 6],
];

/**
 * Plays a synthesized 80s synth-pop rendition of "Never Gonna Give You Up"
 * using Web Audio API, cleanly stoppable via stopAllSounds().
 */
export function playRickRoll(delaySec = 0) {
  const ctx = getCtx();
  if (!ctx) return;

  // Stop any previous music loop without killing one-shot SFX AudioContext
  if (activeMusicGain) {
    try {
      activeMusicGain.disconnect();
    } catch {
      // ignore
    }
  }
  for (const osc of activeMusicOscs) {
    try {
      osc.stop();
      osc.disconnect();
    } catch {
      // ignore
    }
  }
  activeMusicOscs = [];

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.18, ctx.currentTime);

  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(2400, ctx.currentTime);

  filter.connect(master).connect(ctx.destination);
  activeMusicGain = master;

  const step = 0.132; // ~113 BPM 16th note
  let cursor = ctx.currentTime + delaySec;

  // Schedule lead melody
  for (const [note, sixteenths] of RICK_MELODY) {
    const dur = sixteenths * step;
    if (note) {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(RICK_NOTES[note], cursor);
      env.gain.setValueAtTime(0.001, cursor);
      env.gain.linearRampToValueAtTime(0.32, cursor + 0.015);
      env.gain.exponentialRampToValueAtTime(0.001, cursor + Math.max(0.05, dur - 0.015));
      osc.connect(env).connect(filter);
      osc.start(cursor);
      osc.stop(cursor + dur);
      activeMusicOscs.push(osc);
    }
    cursor += dur;
  }

  // Schedule 80s octave bassline across the chorus
  const bassPattern: ReadonlyArray<keyof typeof RICK_NOTES> = ['Bb2', 'C3', 'G2', 'C3'];
  const totalDur = cursor - (ctx.currentTime + delaySec);
  const barDur = step * 16;
  const bassStep = step * 4;
  let bassCursor = ctx.currentTime + delaySec;
  let idx = 0;
  while (bassCursor < ctx.currentTime + delaySec + totalDur - 0.05) {
    const root = bassPattern[Math.floor((idx * bassStep) / barDur) % bassPattern.length];
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(RICK_NOTES[root], bassCursor);
    env.gain.setValueAtTime(0.001, bassCursor);
    env.gain.linearRampToValueAtTime(0.45, bassCursor + 0.015);
    env.gain.exponentialRampToValueAtTime(0.001, bassCursor + bassStep - 0.02);
    osc.connect(env).connect(master);
    osc.start(bassCursor);
    osc.stop(bassCursor + bassStep);
    activeMusicOscs.push(osc);
    bassCursor += bassStep;
    idx += 1;
  }
}
