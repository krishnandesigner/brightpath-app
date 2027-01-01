/**
 * Lightweight Web Audio synthesizer for gentle kid-friendly game sound effects.
 * Zero audio files, zero dependencies, respects a persistent mute toggle.
 */

const MUTE_KEY = 'brightpath_sfx_muted_v1';

let sharedCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedCtx) {
    try {
      sharedCtx = new Ctx();
    } catch {
      return null;
    }
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

export function isSfxMuted(): boolean {
  try {
    return window.localStorage.getItem(MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

export function setSfxMuted(muted: boolean): void {
  try {
    window.localStorage.setItem(MUTE_KEY, muted ? '1' : '0');
  } catch {
    // Ignore storage errors
  }
}

export function toggleSfxMuted(): boolean {
  const next = !isSfxMuted();
  setSfxMuted(next);
  if (!next) {
    playPop();
  }
  return next;
}

function playTone(
  freq: number,
  durationSec: number,
  opts: {
    type?: OscillatorType;
    gain?: number;
    delay?: number;
    slideTo?: number;
  } = {}
): void {
  if (isSfxMuted()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const { type = 'sine', gain = 0.08, delay = 0, slideTo } = opts;
  const now = ctx.currentTime + delay;

  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (slideTo !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + durationSec);
  }

  amp.gain.setValueAtTime(0.0001, now);
  amp.gain.linearRampToValueAtTime(gain, now + 0.015);
  amp.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.03);
}

/** Soft bubbly tap sound (selecting a puzzle piece, tile, or map stop). */
export function playPop(): void {
  playTone(520, 0.08, { type: 'sine', gain: 0.075, slideTo: 720 });
}

/** Gentle dual-tick sound when swapping two jigsaw pieces. */
export function playSwap(): void {
  playTone(390, 0.07, { type: 'triangle', gain: 0.065, slideTo: 520 });
  playTone(560, 0.08, { type: 'triangle', gain: 0.055, delay: 0.055, slideTo: 680 });
}

/** Cheerful ascending two-note chime for a correct answer, match, or found word. */
export function playChime(): void {
  playTone(587.33, 0.16, { type: 'sine', gain: 0.08 }); // D5
  playTone(880, 0.24, { type: 'sine', gain: 0.085, delay: 0.09 }); // A5
}

/** Gentle friendly soft boop for wrong answers or locked stops (never harsh). */
export function playOops(): void {
  playTone(270, 0.14, { type: 'triangle', gain: 0.065, slideTo: 210 });
}

/** Crisp click + chime for unlocking a gate, padlock, or stop. */
export function playLockOpen(): void {
  playTone(523.25, 0.1, { type: 'triangle', gain: 0.07 }); // C5
  playTone(659.25, 0.14, { type: 'sine', gain: 0.075, delay: 0.07 }); // E5
  playTone(783.99, 0.22, { type: 'sine', gain: 0.08, delay: 0.14 }); // G5
}

/** Sparkling upward arpeggio when unwrapping a surprise gift box. */
export function playGiftOpen(): void {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, 0.22, { type: 'sine', gain: 0.075, delay: idx * 0.065 });
  });
}

/** Joyful celebration chord fanfare for solving a puzzle or opening the Grand Chest. */
export function playFanfare(): void {
  const melody = [
    { f: 523.25, d: 0, dur: 0.16 }, // C5
    { f: 659.25, d: 0.1, dur: 0.16 }, // E5
    { f: 783.99, d: 0.2, dur: 0.18 }, // G5
    { f: 1046.5, d: 0.32, dur: 0.48 }, // C6
    { f: 783.99, d: 0.32, dur: 0.45 }, // G5 harmony
    { f: 659.25, d: 0.32, dur: 0.45 }, // E5 harmony
  ];
  for (const m of melody) {
    playTone(m.f, m.dur, { type: 'triangle', gain: 0.065, delay: m.d });
  }
}
