import { APP_CONFIG } from '../config/appConfig';

/**
 * Web Speech API helpers for kid-friendly audio narration and voice input.
 * Safely degrades on browsers that do not expose SpeechSynthesis or SpeechRecognition.
 */

export function isSpeechSynthesisSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

export interface SpeechSegment {
  id: string;
  text: string;
  lang?: string;
  /** Used automatically if the device has no native voice for `lang` (e.g. Malayalam on desktop browsers) */
  fallbackText?: string;
  fallbackLang?: string;
  /** Last-resort English phonetic text if neither native nor fallback voice exists */
  fallbackEnText?: string;
}

let activeQueueToken = 0;
let sharedAudioEl: HTMLAudioElement | null = null;
let melodyCtx: AudioContext | null = null;
let melodyTimer: number | null = null;

function detectLangFromText(text: string): string {
  if (/[\u0900-\u097F]/.test(text)) return 'hi-IN';
  if (/[\u0D00-\u0D7F]/.test(text)) return 'ml-IN';
  return 'en-IN';
}

function pickVoiceForLang(lang: string): SpeechSynthesisVoice | null {
  if (!isSpeechSynthesisSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const target = lang.toLowerCase();
  const prefix = target.split('-')[0];

  if (prefix === 'hi') {
    return (
      voices.find((v) => v.lang.toLowerCase() === 'hi-in') ??
      voices.find((v) => v.lang.toLowerCase().startsWith('hi')) ??
      voices.find((v) => v.name.toLowerCase().includes('hindi')) ??
      voices.find((v) => v.name.toLowerCase().includes('हिन्दी')) ??
      voices.find((v) => v.name.toLowerCase().includes('lekha')) ??
      null
    );
  }

  if (prefix === 'ml') {
    return (
      voices.find((v) => v.lang.toLowerCase() === 'ml-in') ??
      voices.find((v) => v.lang.toLowerCase().startsWith('ml')) ??
      voices.find((v) => v.name.toLowerCase().includes('malayalam')) ??
      null
    );
  }

  return (
    voices.find((v) => v.lang === 'en-IN') ??
    voices.find((v) => v.lang.startsWith('en-GB')) ??
    voices.find((v) => v.lang.startsWith('en')) ??
    null
  );
}

function pickPreferredVoice(): SpeechSynthesisVoice | null {
  return pickVoiceForLang('en-IN');
}

export function hasVoiceForLang(lang: string): boolean {
  return pickVoiceForLang(lang) !== null;
}

/**
 * Picks the warmest, clearest available female English voice across
 * Android Chrome, iOS Safari, and macOS/desktop browsers.
 */
function pickFemaleVoice(): SpeechSynthesisVoice | null {
  if (!isSpeechSynthesisSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const englishVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  const pool = englishVoices.length > 0 ? englishVoices : voices;

  const preferredFemaleNames = [
    'samantha',
    'karen',
    'moira',
    'tessa',
    'serena',
    'fiona',
    'veena',
    'victoria',
    'zira',
    'heera',
    'aria',
    'jenny',
    'allison',
    'ava',
    'susan',
    'libby',
    'sonia',
    'female',
  ];

  // 1. Named female voice match (case-insensitive)
  for (const name of preferredFemaleNames) {
    const found = pool.find((v) => v.name.toLowerCase().includes(name));
    if (found) return found;
  }

  // 2. Google female English voices common on Android Chrome
  const googleFemale = pool.find(
    (v) =>
      v.name.toLowerCase().includes('google') &&
      (v.lang === 'en-GB' || v.lang === 'en-IN' || v.lang === 'en-US')
  );
  if (googleFemale) return googleFemale;

  // 3. Avoid obvious male names as a fallback
  const nonMale = pool.find(
    (v) =>
      !/male|daniel|david|mark|alex|fred|rishi|oliver|george|thomas|james|ryan/i.test(
        v.name
      )
  );
  return nonMale ?? pickPreferredVoice();
}

/* -------------------------------------------------------------------------- */
/*  Gentle Acoustic Music-Box / Glockenspiel Backing Track (Web Audio API)    */
/* -------------------------------------------------------------------------- */

// Playful C-major nursery melody notes (frequencies in Hz)
const LAUGHING_SONG_NOTES: Array<{ freq: number; beat: number }> = [
  { freq: 523.25, beat: 0.5 }, // C5
  { freq: 659.25, beat: 0.5 }, // E5
  { freq: 783.99, beat: 0.5 }, // G5
  { freq: 659.25, beat: 0.5 }, // E5
  { freq: 698.46, beat: 0.5 }, // F5
  { freq: 587.33, beat: 0.5 }, // D5
  { freq: 659.25, beat: 0.75 }, // E5
  { freq: 0, beat: 0.25 },
  { freq: 783.99, beat: 0.5 }, // G5
  { freq: 880.0, beat: 0.5 }, // A5
  { freq: 783.99, beat: 0.5 }, // G5
  { freq: 659.25, beat: 0.5 }, // E5
  { freq: 587.33, beat: 0.5 }, // D5
  { freq: 659.25, beat: 0.5 }, // E5
  { freq: 523.25, beat: 0.75 }, // C5
  { freq: 0, beat: 0.25 },
];

// Gentle companion bass notes played on downbeats
const BASS_NOTES = [261.63, 293.66, 329.63, 261.63]; // C4, D4, E4, C4

function playBellNote(ctx: AudioContext, freq: number, startTime: number, duration: number, gainLevel: number) {
  if (freq <= 0) return;
  const osc = ctx.createOscillator();
  const harmonic = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(freq, startTime);

  harmonic.type = 'sine';
  harmonic.frequency.setValueAtTime(freq * 2, startTime);

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(gainLevel, startTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  const harmGain = ctx.createGain();
  harmGain.gain.setValueAtTime(0.28, startTime);

  osc.connect(gain);
  harmonic.connect(harmGain);
  harmGain.connect(gain);
  gain.connect(ctx.destination);

  osc.start(startTime);
  harmonic.start(startTime);
  osc.stop(startTime + duration + 0.02);
  harmonic.stop(startTime + duration + 0.02);
}

function startSongMelody(): void {
  stopSongMelody();
  if (typeof window === 'undefined') return;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    melodyCtx = ctx;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const bpm = 112;
    const secPerBeat = 60 / bpm;
    let step = 0;

    const tick = () => {
      if (!melodyCtx || melodyCtx !== ctx) return;
      const now = ctx.currentTime + 0.02;
      const note = LAUGHING_SONG_NOTES[step % LAUGHING_SONG_NOTES.length];
      playBellNote(ctx, note.freq, now, note.beat * secPerBeat * 1.15, 0.045);

      if (step % 4 === 0) {
        const bassFreq = BASS_NOTES[Math.floor(step / 4) % BASS_NOTES.length];
        playBellNote(ctx, bassFreq, now, secPerBeat * 1.8, 0.03);
      }

      const waitMs = Math.round(note.beat * secPerBeat * 1000);
      step += 1;
      melodyTimer = window.setTimeout(tick, waitMs);
    };

    tick();
  } catch {
    // Ignore audio context restrictions silently
  }
}

export function stopSongMelody(): void {
  if (melodyTimer !== null) {
    window.clearTimeout(melodyTimer);
    melodyTimer = null;
  }
  if (melodyCtx) {
    const old = melodyCtx;
    melodyCtx = null;
    try {
      void old.close();
    } catch {
      // ignore
    }
  }
}

/**
 * Performs a poem/song line by line with a warm female voice, playful
 * rising/falling musical pitch contour, and a soft acoustic melody backing track.
 */
export function singPoemLines(
  stanzas: string[][],
  onLineChange: (lineKey: string | null) => void,
  onComplete?: () => void
): void {
  if (!isSpeechSynthesisSupported()) {
    onLineChange(null);
    onComplete?.();
    return;
  }

  activeQueueToken += 1;
  const token = activeQueueToken;
  window.speechSynthesis.cancel();
  window.speechSynthesis.getVoices(); // warm up voice list for mobile browsers
  startSongMelody();

  const items: Array<{ key: string; text: string; pitch: number; rate: number; pauseMs: number }> = [];
  const pitchCurve = [1.22, 1.28, 1.20, 1.32];

  stanzas.forEach((stanza, sIdx) => {
    stanza.forEach((line, lIdx) => {
      const isChorus = line.toLowerCase().includes('ha, ha, he');
      items.push({
        key: `${sIdx}-${lIdx}`,
        text: isChorus
          ? line.replace(/“?Ha, ha, he!”?/i, 'Ha! Ha! Hee!')
          : line.replace(/[;:,.]+$/, ''),
        pitch: isChorus ? 1.36 : pitchCurve[lIdx % pitchCurve.length],
        rate: isChorus ? 0.96 : 0.90,
        pauseMs: lIdx === stanza.length - 1 ? 650 : 180,
      });
    });
  });

  const performAt = (idx: number) => {
    if (token !== activeQueueToken) return;
    if (idx >= items.length) {
      // Let the gentle music-box outro linger softly for a moment
      onLineChange(null);
      window.setTimeout(() => {
        if (token !== activeQueueToken) return;
        stopSongMelody();
        onComplete?.();
      }, 1200);
      return;
    }

    const item = items[idx];
    onLineChange(item.key);

    const voice = pickFemaleVoice();
    const utterance = new SpeechSynthesisUtterance(item.text);
    if (voice) utterance.voice = voice;
    utterance.lang = voice?.lang ?? 'en-GB';
    utterance.pitch = item.pitch;
    utterance.rate = item.rate;
    utterance.volume = 1;

    utterance.onend = () => {
      if (token !== activeQueueToken) return;
      window.setTimeout(() => performAt(idx + 1), item.pauseMs);
    };
    utterance.onerror = () => {
      if (token !== activeQueueToken) return;
      stopSongMelody();
      onLineChange(null);
      onComplete?.();
    };

    window.speechSynthesis.speak(utterance);
  };

  // Play a short cheerful musical intro before singing line 1
  window.setTimeout(() => {
    if (token !== activeQueueToken) return;
    performAt(0);
  }, 950);
}

function normalizeBlanksForSpeech(text: string): string {
  return text
    .replace(/(_{2,}|─{2,})/g, ' dash ')
    .replace(/\s+([.,!?;:])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export function speakText(text: string, onEnd?: () => void, lang?: string): void {
  if (!isSpeechSynthesisSupported()) {
    onEnd?.();
    return;
  }
  activeQueueToken += 1;
  window.speechSynthesis.cancel();
  const normalized = normalizeBlanksForSpeech(text);
  const targetLang = lang ?? detectLangFromText(normalized);
  const utterance = new SpeechSynthesisUtterance(normalized);
  const voice = pickVoiceForLang(targetLang);
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang ?? targetLang;
  utterance.rate = targetLang.startsWith('en') ? 0.94 : 0.88;
  utterance.pitch = 1.03;
  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();
  window.speechSynthesis.speak(utterance);
}

export interface WordProgress {
  segmentId: string;
  chunk: string;
  progress: number;
  charIndex?: number;
}

/**
 * Reads an ordered list of page sections sequentially, notifying which section
 * is currently being spoken so the UI can highlight and follow along.
 */
export function speakSegments(
  segments: SpeechSegment[],
  onSegmentChange: (segmentId: string | null) => void,
  onComplete?: () => void,
  onWordProgress?: (info: WordProgress) => void
): void {
  if (!isSpeechSynthesisSupported() || segments.length === 0) {
    onSegmentChange(null);
    onComplete?.();
    return;
  }

  activeQueueToken += 1;
  const token = activeQueueToken;
  if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
    window.speechSynthesis.cancel();
  }
  if (window.speechSynthesis.paused) {
    window.speechSynthesis.resume();
  }

  const readAt = (index: number) => {
    if (token !== activeQueueToken) return;
    if (index >= segments.length) {
      onSegmentChange(null);
      onComplete?.();
      return;
    }

    const seg = segments[index];
    onSegmentChange(seg.id);

    const targetLang = seg.lang ?? detectLangFromText(seg.text);
    const voice = pickVoiceForLang(targetLang);
    let spokenText = seg.text;
    let chosenLang = targetLang;
    let chosenVoice = voice;

    // Fallback gracefully if the device has no voice installed for targetLang
    if (!chosenVoice && seg.fallbackText && seg.fallbackLang) {
      const fbVoice = pickVoiceForLang(seg.fallbackLang);
      if (fbVoice) {
        chosenVoice = fbVoice;
        spokenText = seg.fallbackText;
        chosenLang = seg.fallbackLang;
      }
    }
    if (!chosenVoice && seg.fallbackEnText) {
      const enVoice = pickVoiceForLang('en-IN');
      if (enVoice) {
        chosenVoice = enVoice;
        spokenText = seg.fallbackEnText;
        chosenLang = enVoice.lang;
      }
    }

    const utterance = new SpeechSynthesisUtterance(normalizeBlanksForSpeech(spokenText));
    if (chosenVoice) utterance.voice = chosenVoice;
    utterance.lang = chosenVoice?.lang ?? chosenLang;
    utterance.onboundary = (ev) => {
      if (token !== activeQueueToken) return;
      if (typeof ev.charIndex === 'number' && spokenText.length > 0) {
        onWordProgress?.({
          segmentId: seg.id,
          chunk: spokenText,
          progress: ev.charIndex / Math.max(1, spokenText.length),
          charIndex: ev.charIndex,
        });
      }
    };
    utterance.rate = chosenLang.startsWith('en') ? 0.90 : 0.86;
    utterance.pitch = 1.02;
    utterance.onend = () => {
      if (token !== activeQueueToken) return;
      readAt(index + 1);
    };
    utterance.onerror = () => {
      if (token !== activeQueueToken) return;
      readAt(index + 1);
    };
    window.speechSynthesis.speak(utterance);
  };

  // Speak synchronously inside the user gesture so Chrome/Safari never block playback
  readAt(0);
}

function toGoogleTtsLang(lang: string): string {
  const lower = lang.toLowerCase();
  if (lower.startsWith('hi')) return 'hi';
  if (lower.startsWith('ml')) return 'ml';
  return 'en-IN';
}

function stopSharedAudio(): void {
  if (!sharedAudioEl) return;
  try {
    sharedAudioEl.onended = null;
    sharedAudioEl.onerror = null;
    sharedAudioEl.ontimeupdate = null;
    sharedAudioEl.pause();
    sharedAudioEl.removeAttribute('src');
  } catch {
    // ignore
  }
}

function splitIntoTtsChunks(text: string, maxLen = 175): string[] {
  const normalized = normalizeBlanksForSpeech(text);
  if (!normalized) return [];
  if (normalized.length <= maxLen) return [normalized];

  const sentences = normalized.split(/(?<=[.!?।;:])\s+/);
  const chunks: string[] = [];
  let current = '';

  const pushLongPiece = (piece: string) => {
    const words = piece.split(/\s+/);
    let buf = '';
    for (const word of words) {
      if (!buf) {
        buf = word;
      } else if (`${buf} ${word}`.length <= maxLen) {
        buf = `${buf} ${word}`;
      } else {
        chunks.push(buf);
        buf = word;
      }
    }
    if (buf) chunks.push(buf);
  };

  for (const sentence of sentences) {
    if (!sentence.trim()) continue;
    if (sentence.length > maxLen) {
      if (current) {
        chunks.push(current);
        current = '';
      }
      pushLongPiece(sentence.trim());
    } else if (!current) {
      current = sentence.trim();
    } else if (`${current} ${sentence.trim()}`.length <= maxLen) {
      current = `${current} ${sentence.trim()}`;
    } else {
      chunks.push(current);
      current = sentence.trim();
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

function playSingleGoogleChunk(
  chunk: string,
  targetLang: string,
  token: number,
  onDone: () => void,
  onProgress?: (progress: number, charIndex?: number) => void
): void {
  const apiRoot = APP_CONFIG.apiBaseUrl.replace(/\/+$/, '');
  const base = APP_CONFIG.ttsApiUrl || (apiRoot ? `${apiRoot}/api/tts` : '/api/tts');
  const googleLang = toGoogleTtsLang(targetLang);
  const url = `${base}?lang=${encodeURIComponent(googleLang)}&text=${encodeURIComponent(chunk)}`;

  if (!sharedAudioEl) {
    sharedAudioEl = new Audio();
    sharedAudioEl.preload = 'auto';
  }
  const audio = sharedAudioEl;

  const fallback = () => {
    if (token !== activeQueueToken) return;
    stopSharedAudio();
    if (!isSpeechSynthesisSupported()) {
      onDone();
      return;
    }
    const utterance = new SpeechSynthesisUtterance(chunk);
    const voice = pickVoiceForLang(targetLang);
    if (voice) utterance.voice = voice;
    utterance.lang = voice?.lang ?? targetLang;
    utterance.rate = targetLang.startsWith('en') ? 0.92 : 0.86;
    utterance.pitch = 1.02;
    utterance.onboundary = (ev) => {
      if (token !== activeQueueToken) return;
      if (typeof ev.charIndex === 'number' && chunk.length > 0) {
        onProgress?.(ev.charIndex / Math.max(1, chunk.length), ev.charIndex);
      }
    };
    utterance.onend = () => {
      if (token !== activeQueueToken) return;
      onDone();
    };
    utterance.onerror = () => {
      if (token !== activeQueueToken) return;
      onDone();
    };
    window.speechSynthesis.speak(utterance);
  };

  audio.ontimeupdate = () => {
    if (token !== activeQueueToken) return;
    if (audio.duration && Number.isFinite(audio.duration) && audio.duration > 0) {
      onProgress?.(audio.currentTime / audio.duration);
    }
  };
  audio.onended = () => {
    if (token !== activeQueueToken) return;
    audio.ontimeupdate = null;
    audio.onended = null;
    audio.onerror = null;
    onDone();
  };
  audio.onerror = () => {
    audio.ontimeupdate = null;
    fallback();
  };
  audio.src = url;
  onProgress?.(0);
  audio.play().catch(fallback);
}

/**
 * Plays natural Google voice audio through the app's existing zero-key `/api/tts`
 * proxy (no API key stored in the project). Splits long text cleanly across
 * sentence boundaries and falls back to browser Web Speech API if offline.
 */
export function playNaturalSpeech(
  text: string,
  onEnd?: () => void,
  lang?: string
): void {
  if (typeof window === 'undefined') {
    onEnd?.();
    return;
  }
  const clean = text.trim();
  if (!clean) {
    onEnd?.();
    return;
  }

  activeQueueToken += 1;
  const token = activeQueueToken;
  stopSharedAudio();
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }

  const targetLang = lang ?? detectLangFromText(clean);
  const chunks = splitIntoTtsChunks(clean);

  const playAt = (idx: number) => {
    if (token !== activeQueueToken) return;
    if (idx >= chunks.length) {
      onEnd?.();
      return;
    }
    playSingleGoogleChunk(chunks[idx], targetLang, token, () => playAt(idx + 1));
  };

  playAt(0);
}

/**
 * Reads an ordered list of page sections sequentially using Google's free voice
 * proxy (`/api/tts`), keeping exact section highlights and falling back gracefully
 * to browser Web Speech API if unreachable.
 */
export function playNaturalSegments(
  segments: SpeechSegment[],
  onSegmentChange: (segmentId: string | null) => void,
  onComplete?: () => void,
  onWordProgress?: (info: WordProgress) => void
): void {
  if (typeof window === 'undefined' || segments.length === 0) {
    onSegmentChange(null);
    onComplete?.();
    return;
  }

  activeQueueToken += 1;
  const token = activeQueueToken;
  stopSharedAudio();
  if (isSpeechSynthesisSupported()) {
    window.speechSynthesis.cancel();
  }

  const queue: Array<{ segmentId: string; chunk: string; lang: string }> = [];
  for (const seg of segments) {
    const lang = seg.lang ?? detectLangFromText(seg.text);
    const parts = splitIntoTtsChunks(seg.text);
    for (const part of parts) {
      queue.push({ segmentId: seg.id, chunk: part, lang });
    }
  }

  if (queue.length === 0) {
    onSegmentChange(null);
    onComplete?.();
    return;
  }

  let activeSegId: string | null = null;
  const readAt = (idx: number) => {
    if (token !== activeQueueToken) return;
    if (idx >= queue.length) {
      onSegmentChange(null);
      onComplete?.();
      return;
    }
    const item = queue[idx];
    if (item.segmentId !== activeSegId) {
      activeSegId = item.segmentId;
      onSegmentChange(item.segmentId);
    }
    playSingleGoogleChunk(
      item.chunk,
      item.lang,
      token,
      () => readAt(idx + 1),
      (progress, charIndex) => {
        onWordProgress?.({
          segmentId: item.segmentId,
          chunk: item.chunk,
          progress,
          charIndex,
        });
      }
    );
  };

  readAt(0);
}

export function stopSpeaking(): void {
  activeQueueToken += 1;
  stopSharedAudio();
  stopSongMelody();
  if (!isSpeechSynthesisSupported()) return;
  window.speechSynthesis.cancel();
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

interface SpeechWindow extends Window {
  SpeechRecognition?: new () => SpeechRecognitionInstance;
  webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
}

export function isSpeechRecognitionSupported(): boolean {
  if (typeof window === 'undefined') return false;
  const w = window as SpeechWindow;
  return Boolean(w.SpeechRecognition || w.webkitSpeechRecognition);
}

export function startVoiceRecognition(
  onResult: (transcript: string) => void,
  onEnd: () => void
): (() => void) | null {
  if (!isSpeechRecognitionSupported()) {
    onEnd();
    return null;
  }
  const w = window as SpeechWindow;
  const Constructor = w.SpeechRecognition || w.webkitSpeechRecognition;
  if (!Constructor) {
    onEnd();
    return null;
  }
  const recognition = new Constructor();
  recognition.lang = 'en-IN';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;

  recognition.onresult = (event) => {
    const transcript = event.results?.[0]?.[0]?.transcript ?? '';
    if (transcript) onResult(transcript);
  };
  recognition.onerror = () => onEnd();
  recognition.onend = () => onEnd();

  try {
    recognition.start();
  } catch {
    onEnd();
  }

  return () => {
    try {
      recognition.stop();
    } catch {
      // ignore
    }
  };
}
