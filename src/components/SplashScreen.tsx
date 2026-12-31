import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';

interface SplashScreenProps {
  onComplete: () => void;
}

const LOADING_MESSAGES = [
  'Opening your classroom...',
  'Loading ICSE chapters & quizzes...',
  'Waking up your AI study buddy...',
  'Ready to learn!',
];

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(12);
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const start = Date.now();
    const duration = APP_CONFIG.splashDurationMs;

    const tick = window.setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed >= duration) {
        window.clearInterval(tick);
        setIsLeaving(true);
        window.setTimeout(() => {
          onComplete();
        }, 360);
      }
    }, 50);

    return () => window.clearInterval(tick);
  }, [onComplete]);

  const messageIndex =
    progress < 30 ? 0 : progress < 65 ? 1 : progress < 92 ? 2 : 3;

  const handleSkip = () => {
    if (isLeaving) return;
    setProgress(100);
    setIsLeaving(true);
    window.setTimeout(onComplete, 260);
  };

  return (
    <div
      onClick={handleSkip}
      role="button"
      tabIndex={0}
      aria-label="Skip loading screen"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleSkip();
      }}
      className={`bp-hero-gradient fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-between overflow-hidden px-6 py-10 pt-safe pb-safe text-white transition-opacity duration-300 ${
        isLeaving ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Decorative floating bubbles matching Dashboard hero */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-10 h-48 w-48 rounded-full bg-white/10"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-14 h-40 w-40 rounded-full bg-white/10"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 right-8 h-52 w-52 rounded-full bg-white/10"
      />

      {/* Top curriculum pill */}
      <div className="relative flex w-full max-w-sm items-center justify-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3.5 py-1.5 text-[11px] font-extrabold tracking-wide text-white backdrop-blur-sm ring-1 ring-white/25">
          <Sparkles className="h-3.5 w-3.5 text-[#FFE45E]" />
          {APP_CONFIG.curriculum} · Classes 1–5
        </span>
      </div>

      {/* Centered mascot artwork & wordmark matching Dashboard hero */}
      <div className="relative flex flex-col items-center text-center animate-fade-up">
        <div className="relative mb-6 h-40 w-40 overflow-hidden rounded-[36px] bg-white/15 p-2 shadow-[0_18px_42px_rgba(38,21,115,0.34)] ring-4 ring-white/25 sm:h-48 sm:w-48 animate-float-gentle">
          <img
            src="/images/mascot-star-reader.jpg"
            alt="BrightPath friendly star mascot reading a book"
            className="h-full w-full rounded-[28px] object-cover select-none"
          />
        </div>

        <h1 className="font-display text-[36px] font-black tracking-[0.05em] text-white drop-shadow-[0_4px_14px_rgba(38,21,115,0.3)] sm:text-[42px]">
          BRIGHT<span className="text-[#FFE45E]">PATH</span>
        </h1>
        <p className="mt-1.5 text-sm font-semibold text-white/90 sm:text-[15px]">
          {APP_CONFIG.tagline}
        </p>

        {/* Smooth playful loading progress indicator */}
        <div className="mt-8 w-60 sm:w-68">
          <div className="relative h-3 w-full overflow-hidden rounded-full bg-white/20 p-0.5 ring-1 ring-white/25">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#FFE45E] via-[#FFF1A6] to-[#7EE8B8] shadow-[0_0_12px_rgba(255,228,94,0.65)] transition-all duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-3.5 flex items-center justify-center gap-2">
            <span className="text-xs font-bold text-white/95">
              {LOADING_MESSAGES[messageIndex]}
            </span>
            <span className="flex items-center gap-1" aria-hidden="true">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#FFE45E] animate-dot-bounce"
                style={{ animationDelay: '0ms' }}
              />
              <span
                className="h-1.5 w-1.5 rounded-full bg-white animate-dot-bounce"
                style={{ animationDelay: '160ms' }}
              />
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#7EE8B8] animate-dot-bounce"
                style={{ animationDelay: '320ms' }}
              />
            </span>
          </div>
        </div>
      </div>

      {/* Bottom subtle skip hint */}
      <div className="relative flex flex-col items-center gap-1 text-center">
        <p className="rounded-full bg-white/15 px-3.5 py-1 text-[11px] font-bold text-white/90 backdrop-blur-sm">
          Tap anywhere to continue
        </p>
        <p className="mt-1 text-[10px] font-bold tracking-wider text-white/60 uppercase">
          {APP_CONFIG.schoolName} · {APP_CONFIG.stage}
        </p>
      </div>
    </div>
  );
}
