import { useEffect, useState } from 'react';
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
      className={`fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-between bg-white px-6 py-10 pt-safe pb-safe transition-opacity duration-300 ${
        isLeaving ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Top quiet curriculum pill */}
      <div className="flex w-full max-w-sm items-center justify-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F6F8] px-3.5 py-1.5 text-[11px] font-semibold tracking-wide text-[#6B7280]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#73A557]" />
          {APP_CONFIG.curriculum} · Classes 1–5
        </span>
      </div>

      {/* Centered mascot artwork & wordmark — inspired by 2_frame */}
      <div className="flex flex-col items-center text-center animate-fade-up">
        <div className="relative mb-2 h-60 w-60 sm:h-72 sm:w-72 animate-float-gentle">
          <img
            src="/images/splash-mascot.png"
            alt="BrightPath friendly study mascots"
            className="h-full w-full object-contain tile-artwork select-none"
          />
        </div>

        <h1 className="font-display text-[32px] font-black tracking-[0.06em] text-[#D86A59] sm:text-[38px]">
          BRIGHT<span className="text-[#3B7FA6]">PATH</span>
        </h1>
        <p className="mt-1.5 text-sm font-semibold text-[#6B7280] sm:text-[15px]">
          {APP_CONFIG.tagline}
        </p>

        {/* Smooth loading progress indicator */}
        <div className="mt-8 w-56 sm:w-64">
          <div className="relative h-2 w-full overflow-hidden rounded-full bg-[#EDF2F7]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#3B7FA6] via-[#5DA0C4] to-[#73A557] transition-all duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="mt-3 flex items-center justify-center gap-2">
            <span className="text-xs font-medium text-[#6B7280]">
              {LOADING_MESSAGES[messageIndex]}
            </span>
            <span className="flex items-center gap-1" aria-hidden="true">
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#3B7FA6] animate-dot-bounce"
                style={{ animationDelay: '0ms' }}
              />
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#E5B444] animate-dot-bounce"
                style={{ animationDelay: '160ms' }}
              />
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#73A557] animate-dot-bounce"
                style={{ animationDelay: '320ms' }}
              />
            </span>
          </div>
        </div>
      </div>

      {/* Bottom subtle skip hint & prototype label */}
      <div className="flex flex-col items-center gap-1 text-center">
        <p className="text-[11px] font-medium text-[#9CA3AF]">
          Tap anywhere to continue
        </p>
        <p className="text-[10px] font-medium tracking-wide text-[#CBD5E1] uppercase">
          {APP_CONFIG.schoolName} · {APP_CONFIG.stage}
        </p>
      </div>
    </div>
  );
}
