import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Compass,
  Heart,
  Lightbulb,
  Lock,
  RotateCcw,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { ConfettiBurst } from './ConfettiBurst';
import {
  isSfxMuted,
  playChime,
  playFanfare,
  playGiftOpen,
  playLockOpen,
  playOops,
  playPop,
  toggleSfxMuted,
} from '../utils/gameAudio';
import { splitGraphemes } from '../data/puzzleGenerator';
import {
  getMapTotalCoins,
  type TreasureHuntMapChapter,
  type TreasureStopDef,
  type TreasureSubject,
} from '../data/treasureHuntData';
import { getAllTreasureMaps } from '../data/treasureHuntGenerator';
import type { ModuleKey, StudentState } from '../types/domain';
import {
  completeTreasureStop,
  loadTreasureMapState,
  resetChapterTreasureStops,
  type TreasureMapPersistState,
} from '../utils/treasureHuntStore';

interface TreasureHuntViewProps {
  student: StudentState;
  userId: string;
  onOpenModule: (moduleKey: ModuleKey, chapterId?: string) => void;
  onStopCleared?: () => void;
  onBack: () => void;
}

const SUBJECT_META: {
  id: TreasureSubject;
  label: string;
  emoji: string;
  activeClass: string;
  inactiveClass: string;
}[] = [
  {
    id: 'english',
    label: 'English',
    emoji: '📖',
    activeClass: 'bp-hero-gradient text-white shadow-[0_6px_14px_rgba(111,82,245,0.3)]',
    inactiveClass: 'border border-[#E5DCFF] bg-white text-[#53587A] hover:bg-[#F3EEFF]',
  },
  {
    id: 'hindi',
    label: 'Hindi',
    emoji: '🪔',
    activeClass:
      'bg-gradient-to-r from-[#FF8C42] to-[#F26419] text-white shadow-[0_6px_14px_rgba(242,100,25,0.3)]',
    inactiveClass: 'border border-[#FFE0C4] bg-white text-[#53587A] hover:bg-[#FFF4EA]',
  },
  {
    id: 'malayalam',
    label: 'Malayalam',
    emoji: '🌺',
    activeClass:
      'bg-gradient-to-r from-[#EC4899] to-[#D946EF] text-white shadow-[0_6px_14px_rgba(236,72,153,0.3)]',
    inactiveClass: 'border border-[#FFD0E6] bg-white text-[#53587A] hover:bg-[#FFF0F7]',
  },
  {
    id: 'evs',
    label: 'EVS',
    emoji: '🌱',
    activeClass:
      'bg-gradient-to-r from-[#34C77B] to-[#1FA463] text-white shadow-[0_6px_14px_rgba(31,164,99,0.3)]',
    inactiveClass: 'border border-[#C9EEDB] bg-white text-[#53587A] hover:bg-[#ECFAF2]',
  },
  {
    id: 'science',
    label: 'Science',
    emoji: '🔬',
    activeClass:
      'bg-gradient-to-r from-[#10B981] to-[#047857] text-white shadow-[0_6px_14px_rgba(4,120,87,0.3)]',
    inactiveClass: 'border border-[#A7F3D0] bg-white text-[#53587A] hover:bg-[#ECFDF5]',
  },
  {
    id: 'computer',
    label: 'Computer',
    emoji: '💻',
    activeClass:
      'bg-gradient-to-r from-[#38BDF8] to-[#0284C7] text-white shadow-[0_6px_14px_rgba(2,132,199,0.3)]',
    inactiveClass: 'border border-[#BFE6FF] bg-white text-[#53587A] hover:bg-[#EFF8FF]',
  },
  {
    id: 'gk',
    label: 'GK',
    emoji: '🌍',
    activeClass:
      'bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white shadow-[0_6px_14px_rgba(217,119,6,0.3)]',
    inactiveClass: 'border border-[#FDE68A] bg-white text-[#53587A] hover:bg-[#FFFBEB]',
  },
];

/* ─── Animated SVG Island Map ─────────────────────────────────────── */
function IslandTreasureMap({
  chapter,
  completedStops,
  onSelectStop,
  onLockedTap,
}: {
  chapter: TreasureHuntMapChapter;
  completedStops: Set<string>;
  onSelectStop: (stop: TreasureStopDef) => void;
  onLockedTap: (stop: TreasureStopDef, requiredStop: TreasureStopDef) => void;
}) {
  const firstPendingIdx = chapter.stops.findIndex((s) => !completedStops.has(s.id));
  const activeIdx = firstPendingIdx === -1 ? chapter.stops.length - 1 : firstPendingIdx;
  const activeStop = chapter.stops[activeIdx];
  const allDone = completedStops.size === chapter.stops.length;

  return (
    <div className="relative mx-auto w-full max-w-[420px] overflow-clip rounded-[32px] border-4 border-[#FDE68A] bg-[#38BDF8] shadow-[0_14px_34px_rgba(14,116,144,0.28)]">
      <svg
        viewBox="0 0 360 440"
        className="block h-auto w-full select-none"
        role="group"
        aria-label={`${chapter.islandName} treasure map`}
      >
        <defs>
          <linearGradient id="th-sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="55%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
          <linearGradient id="th-sand" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FEF3C7" />
            <stop offset="100%" stopColor="#FCD34D" />
          </linearGradient>
          <linearGradient id="th-grass" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#86EFAC" />
            <stop offset="100%" stopColor="#34D399" />
          </linearGradient>
          <filter id="th-shadow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#0F172A" floodOpacity="0.28" />
          </filter>
          <style>{`
            @keyframes thBob {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-6px); }
            }
            @keyframes thPulse {
              0%, 100% { transform: scale(1); opacity: 0.75; }
              50% { transform: scale(1.22); opacity: 0.25; }
            }
            @keyframes thWave {
              0%, 100% { transform: translateX(0px); }
              50% { transform: translateX(8px); }
            }
            .th-bob { animation: thBob 1.7s ease-in-out infinite; }
            .th-pulse { animation: thPulse 1.6s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
            .th-wave { animation: thWave 4s ease-in-out infinite; }
          `}</style>
        </defs>

        {/* Ocean Background */}
        <rect x="0" y="0" width="360" height="440" fill="url(#th-sea)" />

        {/* Gentle ocean wave ripples */}
        <g className="th-wave" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.55">
          <path d="M 18 46 Q 32 38 46 46 T 74 46" />
          <path d="M 284 72 Q 298 64 312 72 T 340 72" />
          <path d="M 24 176 Q 38 168 52 176" />
          <path d="M 294 244 Q 308 236 322 244 T 344 244" />
          <path d="M 24 398 Q 38 390 52 398 T 80 398" />
          <path d="M 258 408 Q 272 400 286 408" />
        </g>

        {/* Sandy island shore */}
        <path
          d="M 42 365 C 24 322, 46 266, 62 218 C 72 180, 74 128, 114 82 C 154 34, 212 30, 254 68 C 296 106, 326 168, 316 238 C 306 300, 320 348, 286 382 C 248 418, 166 408, 118 406 C 72 404, 52 392, 42 365 Z"
          fill="url(#th-sand)"
          stroke="#F59E0B"
          strokeWidth="3"
          opacity="0.96"
        />

        {/* Lush green inner island hills */}
        <path
          d="M 66 346 C 56 308, 74 260, 86 218 C 96 184, 98 136, 130 98 C 162 60, 206 58, 240 88 C 276 118, 298 174, 292 234 C 286 286, 292 332, 266 360 C 236 388, 170 382, 128 380 C 92 378, 72 368, 66 346 Z"
          fill="url(#th-grass)"
        />

        {/* Decorative island landmarks (trees, mountains, digital sparks) */}
        <g opacity="0.92">
          {/* Palm trees */}
          <g transform="translate(88,128)">
            <path d="M 0 24 Q 4 10 0 0" stroke="#92400E" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M 0 0 Q -14 -4 -18 8" stroke="#15803D" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M 0 0 Q 14 -6 18 6" stroke="#16A34A" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M 0 0 Q -6 -14 8 -14" stroke="#22C55E" strokeWidth="4" fill="none" strokeLinecap="round" />
          </g>
          <g transform="translate(270,224) scale(0.9)">
            <path d="M 0 24 Q -4 10 0 0" stroke="#92400E" strokeWidth="4" fill="none" strokeLinecap="round" />
            <path d="M 0 0 Q -14 -4 -18 8" stroke="#15803D" strokeWidth="5" fill="none" strokeLinecap="round" />
            <path d="M 0 0 Q 14 -6 18 6" stroke="#16A34A" strokeWidth="5" fill="none" strokeLinecap="round" />
          </g>
          {/* Cute mountains */}
          <polygon points="154,196 182,150 210,196" fill="#0D9488" opacity="0.45" />
          <polygon points="170,170 182,150 194,170" fill="#CCFBF1" opacity="0.85" />
          {/* Little flower tufts */}
          <circle cx="196" cy="348" r="3.5" fill="#FEF08A" />
          <circle cx="204" cy="354" r="2.8" fill="#FDE047" />
          <circle cx="148" cy="296" r="3.2" fill="#FBCFE8" />
          <circle cx="222" cy="252" r="3" fill="#FEF08A" />
          <circle cx="122" cy="144" r="3" fill="#BFDBFE" />
        </g>

        {/* Compass rose watermark in ocean corner */}
        <g transform="translate(46, 86)" opacity="0.55">
          <circle r="22" fill="#FFFFFF" fillOpacity="0.22" stroke="#FFFFFF" strokeWidth="1.5" />
          <polygon points="0,-16 4,0 0,16 -4,0" fill="#FFFFFF" />
          <polygon points="-16,0 0,-4 16,0 0,4" fill="#FEF08A" />
          <text y="-24" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="900">N</text>
        </g>

        {/* Winding Dotted Treasure Trail between stops */}
        {chapter.stops.slice(0, -1).map((st, idx) => {
          const next = chapter.stops[idx + 1];
          const done = completedStops.has(st.id);
          const midX = (st.x + next.x) / 2 + (idx % 2 === 0 ? 18 : -18);
          const midY = (st.y + next.y) / 2;
          return (
            <path
              key={st.id}
              d={`M ${st.x} ${st.y} Q ${midX} ${midY} ${next.x} ${next.y}`}
              fill="none"
              stroke={done ? '#F59E0B' : '#DC2626'}
              strokeWidth={done ? 6 : 5}
              strokeDasharray="10 9"
              strokeLinecap="round"
              opacity={done ? 0.95 : 0.72}
            />
          );
        })}

        {/* Stop Nodes */}
        {chapter.stops.map((stop, idx) => {
          const isDone = completedStops.has(stop.id);
          // STRICT sequential locking: EVERY previous stop must be completed before opening the next lock
          const firstMissingPrev = chapter.stops
            .slice(0, idx)
            .find((prev) => !completedStops.has(prev.id));
          const isUnlocked = !firstMissingPrev;
          const isCurrent = !allDone && idx === activeIdx;

          const activateStop = () => {
            if (!isUnlocked && firstMissingPrev) {
              onLockedTap(stop, firstMissingPrev);
              return;
            }
            onSelectStop(stop);
          };

          return (
            <g
              key={stop.id}
              transform={`translate(${stop.x}, ${stop.y})`}
              onClick={activateStop}
              style={{ cursor: isUnlocked ? 'pointer' : 'not-allowed' }}
              role="button"
              tabIndex={0}
              aria-label={`Stop ${stop.order}: ${stop.title}${!isUnlocked ? ' (locked)' : ''}`}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  activateStop();
                }
              }}
            >
              {/* Soft cloud hiding locked future stops */}
              {!isUnlocked && (
                <g opacity="0.88" pointerEvents="none">
                  <circle cx="-18" cy="4" r="18" fill="#FFFFFF" />
                  <circle cx="18" cy="4" r="17" fill="#FFFFFF" />
                  <circle cx="0" cy="-6" r="21" fill="#F8FAFC" />
                </g>
              )}

              {/* Current stop pulsing halo */}
              {isCurrent && (
                <circle
                  r="34"
                  fill="#FEF08A"
                  stroke="#F59E0B"
                  strokeWidth="3"
                  className="th-pulse"
                />
              )}

              {/* Main node circle */}
              <circle
                r={stop.type === 'boss' ? 32 : 26}
                fill={
                  isDone
                    ? '#22C55E'
                    : isUnlocked
                      ? stop.bgColor
                      : '#CBD5E1'
                }
                stroke={
                  isDone
                    ? '#FFFFFF'
                    : isCurrent
                      ? '#F59E0B'
                      : isUnlocked
                        ? stop.accentColor
                        : '#94A3B8'
                }
                strokeWidth="4"
                filter="url(#th-shadow)"
              />

              {/* Red X behind Stop 5 (X marks the spot!) */}
              {stop.type === 'boss' && !isDone && (
                <g stroke="#DC2626" strokeWidth="4.5" strokeLinecap="round" opacity="0.85">
                  <line x1="-11" y1="-11" x2="11" y2="11" />
                  <line x1="11" y1="-11" x2="-11" y2="11" />
                </g>
              )}

              {/* Stop icon */}
              <text
                y={stop.type === 'boss' ? 7 : 6}
                textAnchor="middle"
                fontSize={stop.type === 'boss' ? '22' : '19'}
              >
                {isDone ? '✓' : !isUnlocked ? '🔒' : stop.type === 'boss' ? '🎁' : stop.lootEmoji}
              </text>

              {/* Pill label underneath */}
              <rect
                x="-46"
                y={stop.type === 'boss' ? 36 : 30}
                width="92"
                height="20"
                rx="10"
                fill={isDone ? '#166534' : isCurrent ? '#B45309' : '#FFFFFF'}
                fillOpacity="0.95"
                stroke={isDone || isCurrent ? '#FFFFFF' : '#CBD5E1'}
                strokeWidth="1.5"
              />
              <text
                y={stop.type === 'boss' ? 49 : 43}
                textAnchor="middle"
                fontSize="9.5"
                fontWeight="800"
                fill={isDone || isCurrent ? '#FFFFFF' : '#1E293B'}
              >
                {stop.order}. {stop.shortLabel}
              </text>
            </g>
          );
        })}

        {/* Bouncing Explorer Pin floating above the current active stop */}
        {activeStop && !allDone && (
          <g transform={`translate(${activeStop.x}, ${activeStop.y - 46})`} pointerEvents="none">
            <g className="th-bob">
              <circle r="15" fill="#7C5CFC" stroke="#FFFFFF" strokeWidth="3" filter="url(#th-shadow)" />
              <text y="5" textAnchor="middle" fontSize="14">🧭</text>
              <polygon points="-5,14 5,14 0,22" fill="#7C5CFC" />
            </g>
          </g>
        )}

        {/* Island Name Banner */}
        <g transform="translate(180, 26)">
          <rect
            x="-110"
            y="-14"
            width="220"
            height="28"
            rx="14"
            fill="#0F172A"
            fillOpacity="0.72"
            stroke="#FDE68A"
            strokeWidth="2"
          />
          <text y="4" textAnchor="middle" fill="#FEF08A" fontSize="11.5" fontWeight="900">
            🏝️ {chapter.islandName}
          </text>
        </g>
      </svg>
    </div>
  );
}

/* ─── Stop Mystery Gift Box Surprise Reveal (Stops 1–4) ──────────── */
function StopSurpriseReveal({
  stop,
  coinsEarned,
  onContinue,
  onUnwrap,
}: {
  stop: TreasureStopDef;
  coinsEarned: number;
  onContinue: () => void;
  onUnwrap?: () => void;
}) {
  const [opened, setOpened] = useState(false);
  const surprise = stop.surprise;

  return (
    <div className="relative overflow-clip rounded-[32px] border-4 border-[#F59E0B] bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7] to-[#EDE9FE] p-6 text-center shadow-[0_18px_40px_rgba(124,92,252,0.22)] animate-fade-up">
      <style>{`
        @keyframes thGiftWiggle {
          0%, 100% { transform: rotate(-6deg) scale(1); }
          50% { transform: rotate(6deg) scale(1.08); }
        }
        @keyframes thPopReveal {
          0% { transform: scale(0.4) rotate(-14deg); opacity: 0; }
          60% { transform: scale(1.16) rotate(4deg); opacity: 1; }
          100% { transform: scale(1) rotate(0deg); opacity: 1; }
        }
        @keyframes thConfetti {
          0% { transform: translateY(10px) scale(0.8); opacity: 1; }
          100% { transform: translateY(-34px) scale(1.25); opacity: 0; }
        }
        .th-wiggle { animation: thGiftWiggle 0.9s ease-in-out infinite; }
        .th-pop-rev { animation: thPopReveal 0.55s cubic-bezier(0.22, 1, 0.36, 1) both; }
        .th-conf { animation: thConfetti 1.6s ease-out infinite; }
      `}</style>

      {!opened ? (
        <div className="py-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#7C5CFC] px-3 py-1 text-[10.5px] font-black uppercase tracking-wide text-white">
            <Sparkles className="h-3 w-3 text-[#FFE45E]" />
            Stop {stop.order} Cleared! Surprise Waiting
          </span>
          <h3 className="mt-2.5 font-display text-xl font-extrabold text-[#1F2242]">
            Tap the Gift Box to Open Your Surprise!
          </h3>

          <button
            type="button"
            onClick={() => {
              playGiftOpen();
              setOpened(true);
              onUnwrap?.();
            }}
            aria-label="Open surprise gift box"
            className="th-wiggle mx-auto mt-5 flex h-28 w-28 items-center justify-center rounded-[30px] bg-white text-6xl shadow-[0_14px_30px_rgba(245,158,11,0.35)] ring-4 ring-[#FACC15] transition hover:scale-110 active:scale-95"
          >
            🎁
          </button>

          <p className="mt-4 text-xs font-extrabold text-[#92400E]">
            {stop.lootEmoji} {stop.lootLabel} found · Tap to unwrap!
          </p>
        </div>
      ) : (
        <div className="relative py-2">
          {/* Confetti sparkles */}
          <div className="pointer-events-none relative mx-auto mb-2 flex h-24 w-48 items-center justify-center">
            <span className="th-conf absolute top-2 left-1 text-2xl">🎉</span>
            <span className="th-conf absolute top-0 right-2 text-2xl" style={{ animationDelay: '0.3s' }}>
              ✨
            </span>
            <span className="th-conf absolute bottom-2 left-6 text-xl" style={{ animationDelay: '0.6s' }}>
              ⭐
            </span>
            <span className="th-conf absolute right-6 bottom-1 text-xl" style={{ animationDelay: '0.9s' }}>
              🪙
            </span>
            <div
              style={{ borderColor: surprise?.color ?? '#F59E0B' }}
              className="th-pop-rev flex h-24 w-24 items-center justify-center rounded-full border-4 bg-white text-5xl shadow-lg"
            >
              {surprise?.emoji ?? stop.lootEmoji}
            </div>
          </div>

          <span
            style={{ backgroundColor: surprise?.color ?? '#7C5CFC' }}
            className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10.5px] font-black uppercase tracking-wide text-white"
          >
            Surprise Sticker Unlocked!
          </span>
          <h3 className="mt-2 font-display text-xl font-extrabold text-[#1F2242]">
            {surprise?.title ?? stop.lootLabel}
          </h3>
          {surprise?.fact && (
            <p className="mx-auto mt-2 max-w-md rounded-2xl bg-white/90 px-4 py-2.5 text-xs font-bold leading-relaxed text-[#334155] ring-1 ring-[#FDE68A]">
              💡 Secret Fact: {surprise.fact}
            </p>
          )}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-extrabold">
            <span className="rounded-full bg-[#DCFCE7] px-3 py-1 text-[#166534]">
              {stop.lootEmoji} {stop.lootLabel}
            </span>
            <span className="rounded-full bg-[#FEF9C3] px-3 py-1 text-[#854D0E]">
              {coinsEarned > 0 ? `+${coinsEarned} Coins!` : 'Coins already collected ✓'}
            </span>
          </div>

          <button
            type="button"
            onClick={onContinue}
            className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0D9488] to-[#14B8A6] px-6 py-2.5 font-display text-sm font-extrabold text-white shadow-md transition hover:-translate-y-0.5 active:scale-95"
          >
            Continue Adventure
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

/* ─── Grand 3-Chest Mystery Surprise Celebration (Stop 5) ─────────── */
function ChestCelebration({
  chapter,
  bonusCoins,
  onPlayAgain,
  onBackToMap,
  onChestOpen,
}: {
  chapter: TreasureHuntMapChapter;
  bonusCoins: number;
  onPlayAgain: () => void;
  onBackToMap: () => void;
  onChestOpen?: () => void;
}) {
  const [pickedChest, setPickedChest] = useState<number | null>(null);

  return (
    <div className="relative overflow-clip rounded-[32px] border-4 border-[#FACC15] bg-gradient-to-br from-[#FEF9C3] via-[#FEF08A] to-[#FDE68A] p-6 text-center shadow-[0_18px_40px_rgba(217,119,6,0.3)] animate-fade-up">
      <style>{`
        @keyframes thChestPop {
          0% { transform: scale(0.75) rotate(-8deg); }
          35% { transform: scale(1.12) rotate(6deg); }
          65% { transform: scale(0.98) rotate(-3deg); }
          100% { transform: scale(1) rotate(0deg); }
        }
        @keyframes thChestShake {
          0%, 100% { transform: rotate(-4deg) scale(1); }
          50% { transform: rotate(4deg) scale(1.06); }
        }
        @keyframes thSparkleFloat {
          0% { transform: translateY(0) scale(0.8); opacity: 1; }
          100% { transform: translateY(-30px) scale(1.25); opacity: 0; }
        }
        .th-chest-pop { animation: thChestPop 0.7s ease-out both; }
        .th-chest-shake { animation: thChestShake 1.1s ease-in-out infinite; }
        .th-sp { animation: thSparkleFloat 1.7s ease-out infinite; }
      `}</style>

      {pickedChest === null ? (
        <div className="py-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-[#B45309] px-3 py-1 text-[11px] font-black uppercase tracking-wide text-white">
            <Trophy className="h-3.5 w-3.5 text-[#FEF08A]" />
            Pick Your Surprise Chest!
          </span>
          <h3 className="mt-2.5 font-display text-2xl font-extrabold text-[#78350F]">
            Choose 1 of 3 Golden Chests!
          </h3>
          <p className="mt-1 text-xs font-bold text-[#92400E]">
            Tap a shaking chest to reveal your grand chapter surprise!
          </p>

          <div className="mt-5 grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  playFanfare();
                  setPickedChest(i);
                  onChestOpen?.();
                }}
                className="th-chest-shake flex flex-col items-center gap-1.5 rounded-3xl border-2 border-[#F59E0B] bg-white/95 p-3 shadow-md transition hover:scale-105 hover:bg-[#FFFBEB] active:scale-95"
                style={{ animationDelay: `${i * 0.18}s` }}
              >
                <span className="text-4xl sm:text-5xl">🧰</span>
                <span className="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[10px] font-black text-[#92400E]">
                  Chest {i + 1}
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* Full-size collectible Grand Treasure Gift Poster */}
          <div className="relative mx-auto mb-3 max-w-[290px]">
            <span className="th-sp pointer-events-none absolute -top-3 -left-3 z-10 text-2xl">🎉</span>
            <span
              className="th-sp pointer-events-none absolute -top-3 -right-3 z-10 text-2xl"
              style={{ animationDelay: '0.35s' }}
            >
              ✨
            </span>
            <span
              className="th-sp pointer-events-none absolute -bottom-2 -left-2 z-10 text-xl"
              style={{ animationDelay: '0.7s' }}
            >
              🪙
            </span>
            <span
              className="th-sp pointer-events-none absolute -right-2 -bottom-2 z-10 text-xl"
              style={{ animationDelay: '1.05s' }}
            >
              💎
            </span>
            <div className="th-chest-pop overflow-hidden rounded-[28px] border-4 border-[#F59E0B] bg-white shadow-[0_14px_30px_rgba(217,119,6,0.35)]">
              <img
                src={chapter.grandRewardImageUrl || '/images/tile3d-treasure-hunt.png'}
                alt={`${chapter.islandName} Grand Treasure Gift`}
                className="aspect-square h-auto w-full object-cover"
              />
            </div>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full bg-[#B45309] px-3 py-1 text-[11px] font-black uppercase tracking-wide text-white">
            <Trophy className="h-3.5 w-3.5 text-[#FEF08A]" />
            Grand Surprise Unlocked!
          </span>
          <h3 className="mt-2 font-display text-2xl font-extrabold text-[#78350F]">
            {chapter.trophyEmoji} {chapter.trophyTitle}
          </h3>
          <p className="mx-auto mt-2 max-w-md rounded-2xl bg-white/90 px-4 py-2.5 text-xs font-bold leading-relaxed text-[#78350F] ring-1 ring-[#F59E0B]">
            {chapter.grandSurpriseEmoji} <strong>{chapter.grandSurpriseTitle}</strong> —{' '}
            {chapter.grandSurpriseFact}
          </p>
          <p className="mt-2 text-xs font-extrabold text-[#92400E]">
            {bonusCoins > 0
              ? `Woohoo! Chest ${pickedChest + 1} gave you +${bonusCoins} Bonus Coins!`
              : `Awesome replay! Your trophy & stickers are shining on your Treasure Shelf.`}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={onBackToMap}
              className="rounded-full bg-[#B45309] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#92400E] active:scale-95"
            >
              View Treasure Map
            </button>
            <button
              type="button"
              onClick={onPlayAgain}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-xs font-extrabold text-[#92400E] ring-2 ring-[#F59E0B] hover:bg-[#FEFCE8] active:scale-95"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Replay Hunt
            </button>
          </div>
        </>
      )}
    </div>
  );
}

/* ─── Playable Stop Mini-Game Runner ──────────────────────────────── */
function StopChallengeModal({
  stop,
  chapter,
  hintsLeft,
  onUseHint,
  onLoseHeart,
  onComplete,
  onClose,
  onReadChapter,
}: {
  stop: TreasureStopDef;
  chapter: TreasureHuntMapChapter;
  hintsLeft: number;
  onUseHint: () => void;
  onLoseHeart: () => void;
  onComplete: () => void;
  onClose: () => void;
  onReadChapter: () => void;
}) {
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [showHint, setShowHint] = useState(false);

  // Gate (2 True/False questions)
  const [gateIdx, setGateIdx] = useState(0);

  // Match (3 pairs)
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const shuffledRight = useMemo(() => {
    const arr = [...(stop.matchPairs ?? [])];
    return arr.reverse();
  }, [stop.matchPairs]);

  // Word Lock (scrambled tiles)
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);

  const triggerHint = () => {
    if (!showHint && hintsLeft > 0) {
      onUseHint();
      setShowHint(true);
    }
  };

  const currentMcq =
    stop.type === 'gate'
      ? stop.gateQuestions?.[gateIdx]
      : stop.type === 'riddle' || stop.type === 'boss'
        ? stop.mcq
        : undefined;

  const handleMcqPick = (idx: number) => {
    if (!currentMcq) return;
    if (idx === currentMcq.correctIndex) {
      if (stop.type === 'gate' && stop.gateQuestions && gateIdx + 1 < stop.gateQuestions.length) {
        playChime();
        setFeedback({ ok: true, text: '✅ Lock 1 opened! One more gate lock left!' });
        setShowHint(false);
        window.setTimeout(() => {
          setGateIdx((g) => g + 1);
          setFeedback(null);
        }, 700);
      } else {
        playLockOpen();
        setFeedback({ ok: true, text: `🎉 Awesome! You earned ${stop.lootEmoji} ${stop.lootLabel}!` });
        window.setTimeout(onComplete, 750);
      }
    } else {
      playOops();
      onLoseHeart();
      setFeedback({ ok: false, text: `Not quite! Tip: ${currentMcq.hint}` });
    }
  };

  const handleMatchRight = (pairId: string) => {
    if (!selectedLeft || matchedIds.includes(pairId)) return;
    if (selectedLeft === pairId) {
      const next = [...matchedIds, pairId];
      setMatchedIds(next);
      setSelectedLeft(null);
      setFeedback({ ok: true, text: '✨ Map pieces snapped together!' });
      if (stop.matchPairs && next.length === stop.matchPairs.length) {
        playLockOpen();
        setFeedback({ ok: true, text: `🎉 Full map piece earned! ${stop.lootEmoji}` });
        window.setTimeout(onComplete, 750);
      } else {
        playChime();
      }
    } else {
      playOops();
      onLoseHeart();
      setSelectedLeft(null);
      setFeedback({ ok: false, text: 'Those two scraps do not match — try again!' });
    }
  };

  const handleWordTileTap = (tileIdx: number) => {
    if (!stop.wordLock) return;
    if (pickedIndices.includes(tileIdx)) return;
    playPop();
    const answerGraphemes = splitGraphemes(stop.wordLock.answer);
    const next = [...pickedIndices, tileIdx];
    setPickedIndices(next);
    setFeedback(null);
    if (next.length === answerGraphemes.length) {
      const guess = next.map((i) => stop.wordLock!.scrambled[i]).join('');
      if (guess === stop.wordLock.answer) {
        playLockOpen();
        setFeedback({ ok: true, text: `🔓 Padlock clicked open! "${guess}" is right!` });
        window.setTimeout(onComplete, 800);
      } else {
        playOops();
        onLoseHeart();
        setFeedback({ ok: false, text: `"${guess}" didn't unlock it! ${stop.wordLock.hint}` });
        window.setTimeout(() => setPickedIndices([]), 650);
      }
    }
  };

  return (
    <div className="mt-4 rounded-[30px] border-2 border-[#14B8A6] bg-white p-5 shadow-[0_14px_34px_rgba(15,118,110,0.18)] animate-fade-up">
      {/* Stop Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            style={{ backgroundColor: stop.bgColor }}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl shadow-inner"
          >
            {stop.lootEmoji}
          </div>
          <div>
            <span className="rounded-full bg-[#CCFBF1] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wide text-[#0F766E]">
              Stop {stop.order} · {stop.lootLabel} (+{stop.coins} 🪙)
            </span>
            <h3 className="mt-0.5 font-display text-lg font-extrabold text-[#1F2242]">
              {stop.title}
            </h3>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full bg-[#F1F5F9] px-3 py-1 text-xs font-extrabold text-[#475569] hover:bg-[#E2E8F0]"
        >
          Map
        </button>
      </div>

      {/* Helper Actions (Compass Hint + Optional Chapter Link) */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        {(currentMcq || stop.wordLock) && (
          <button
            type="button"
            disabled={!showHint && hintsLeft <= 0}
            onClick={triggerHint}
            className="inline-flex items-center gap-1 rounded-full bg-[#FEF9C3] px-3 py-1 text-[11px] font-extrabold text-[#854D0E] transition hover:bg-[#FEF08A] disabled:opacity-50"
          >
            <Lightbulb className="h-3.5 w-3.5" />
            {showHint ? 'Hint shown' : `Compass Hint (${hintsLeft})`}
          </button>
        )}
        <button
          type="button"
          onClick={onReadChapter}
          className="inline-flex items-center gap-1 rounded-full bg-[#EDE9FE] px-3 py-1 text-[11px] font-extrabold text-[#5B21B6] transition hover:bg-[#DDD6FE]"
        >
          <BookOpen className="h-3.5 w-3.5" />
          Peek Ch {chapter.chapterNumber}
        </button>
      </div>

      {/* Hint Reveal */}
      {showHint && (currentMcq?.hint || stop.wordLock?.hint) && (
        <div className="mt-3 rounded-2xl bg-[#FEFCE8] px-3.5 py-2.5 text-xs font-bold text-[#854D0E] ring-1 ring-[#FDE047]">
          🧭 Hint: {currentMcq?.hint || stop.wordLock?.hint}
        </div>
      )}

      {/* 1. Riddle / Gate / Boss MCQ */}
      {currentMcq && (
        <div className="mt-4">
          {stop.type === 'gate' && (
            <p className="mb-1.5 text-[11px] font-black uppercase tracking-wide text-[#4338CA]">
              Gate Lock {gateIdx + 1} of {stop.gateQuestions?.length ?? 2}
            </p>
          )}
          <p className="rounded-2xl bg-[#F8FAFC] p-3.5 font-display text-sm font-extrabold leading-snug text-[#1F2242] ring-1 ring-[#E2E8F0]">
            {currentMcq.emoji} {currentMcq.prompt}
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {currentMcq.options.map((opt, idx) => (
              <button
                key={opt}
                type="button"
                onClick={() => handleMcqPick(idx)}
                className="rounded-2xl border-2 border-[#E2E8F0] bg-white px-4 py-3 text-left text-xs font-extrabold text-[#1E293B] shadow-xs transition hover:border-[#14B8A6] hover:bg-[#F0FDFA] active:scale-[0.98]"
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 2. Torn Map Match (3 quick pairs) */}
      {stop.type === 'match' && stop.matchPairs && (
        <div className="mt-4">
          <p className="mb-2 text-xs font-bold text-[#475569]">
            Tap a storage device on the left, then match its inventor on the right! ({matchedIds.length}/{stop.matchPairs.length})
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="space-y-2">
              {stop.matchPairs.map((p) => {
                const done = matchedIds.includes(p.id);
                const selected = selectedLeft === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    disabled={done}
                    onClick={() => setSelectedLeft(p.id)}
                    className={`w-full rounded-2xl border-2 px-3 py-2.5 text-left text-[11.5px] font-extrabold transition ${
                      done
                        ? 'border-[#86EFAC] bg-[#ECFDF5] text-[#166534]'
                        : selected
                          ? 'border-[#7C5CFC] bg-[#EDE9FE] text-[#4C1D95] ring-2 ring-[#7C5CFC]/30'
                          : 'border-[#CBD5E1] bg-white text-[#1E293B] hover:border-[#14B8A6]'
                    }`}
                  >
                    {done ? '✓ ' : ''}
                    {p.left}
                  </button>
                );
              })}
            </div>
            <div className="space-y-2">
              {shuffledRight.map((p) => {
                const done = matchedIds.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    disabled={done || !selectedLeft}
                    onClick={() => handleMatchRight(p.id)}
                    className={`w-full rounded-2xl border-2 px-3 py-2.5 text-left text-[11.5px] font-extrabold transition ${
                      done
                        ? 'border-[#86EFAC] bg-[#ECFDF5] text-[#166534]'
                        : selectedLeft
                          ? 'border-[#F59E0B] bg-[#FFFBEB] text-[#78350F] hover:bg-[#FEF3C7]'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#64748B]'
                    }`}
                  >
                    {done ? '✓ ' : ''}
                    {p.right}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* 3. Secret Word Lock (Unscramble letter tiles!) */}
      {stop.type === 'wordlock' && stop.wordLock && (
        <div className="mt-4">
          <p className="rounded-2xl bg-[#FAF5FF] p-3.5 text-center font-display text-sm font-extrabold leading-snug text-[#581C87] ring-1 ring-[#E9D5FF]">
            {stop.wordLock.emoji} {stop.wordLock.prompt}
          </p>

          {/* Answer padlock slots */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {splitGraphemes(stop.wordLock.answer).map((_, slotIdx) => {
              const tileIdx = pickedIndices[slotIdx];
              const letter = tileIdx !== undefined ? stop.wordLock!.scrambled[tileIdx] : '';
              return (
                <button
                  key={slotIdx}
                  type="button"
                  onClick={() => {
                    if (tileIdx !== undefined) {
                      setPickedIndices((prev) => prev.filter((_, i) => i !== slotIdx));
                    }
                  }}
                  className={`flex h-12 w-11 items-center justify-center rounded-2xl border-2 font-display text-lg font-black transition ${
                    letter
                      ? 'border-[#7C5CFC] bg-[#EDE9FE] text-[#4C1D95] shadow-xs'
                      : 'border-dashed border-[#94A3B8] bg-[#F8FAFC] text-[#94A3B8]'
                  }`}
                >
                  {letter || '_'}
                </button>
              );
            })}
          </div>

          {/* Scrambled letter tile tray */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
            {stop.wordLock.scrambled.map((ch, idx) => {
              const used = pickedIndices.includes(idx);
              return (
                <button
                  key={idx}
                  type="button"
                  disabled={used}
                  onClick={() => handleWordTileTap(idx)}
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl border-2 font-display text-lg font-black shadow-sm transition active:scale-90 ${
                    used
                      ? 'border-[#E2E8F0] bg-[#F1F5F9] text-[#CBD5E1]'
                      : 'border-[#F59E0B] bg-[#FEF3C7] text-[#78350F] hover:-translate-y-0.5 hover:bg-[#FDE68A]'
                  }`}
                >
                  {ch}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`mt-4 rounded-2xl px-4 py-2.5 text-center text-xs font-extrabold ${
            feedback.ok
              ? 'bg-[#ECFDF5] text-[#166534] ring-1 ring-[#86EFAC]'
              : 'bg-[#FFF1F2] text-[#9F1239] ring-1 ring-[#FDA4AF]'
          }`}
        >
          {feedback.text}
        </div>
      )}
    </div>
  );
}

/* ─── Main Treasure Hunt View ─────────────────────────────────────── */
export function TreasureHuntView({
  student,
  userId,
  onOpenModule,
  onStopCleared,
  onBack,
}: TreasureHuntViewProps) {
  const classMaps = useMemo(
    () => getAllTreasureMaps(student.classLevel),
    [student.classLevel]
  );

  const [persistState, setPersistState] = useState<TreasureMapPersistState>(() =>
    loadTreasureMapState(userId)
  );
  const [selectedSubject, setSelectedSubject] = useState<TreasureSubject>('english');
  const [selectedTerm, setSelectedTerm] = useState<string>('');
  const [selectedChapter, setSelectedChapter] = useState<TreasureHuntMapChapter | null>(null);
  const [activeStop, setActiveStop] = useState<TreasureStopDef | null>(null);
  const [hearts, setHearts] = useState(3);
  const [hintsLeft, setHintsLeft] = useState(2);
  const [toast, setToast] = useState<string | null>(null);
  const [showCelebration, setShowCelebration] = useState(false);
  const [lastBonusCoins, setLastBonusCoins] = useState(0);
  const [pendingSurprise, setPendingSurprise] = useState<{
    stop: TreasureStopDef;
    coinsEarned: number;
  } | null>(null);
  const [muted, setMuted] = useState(() => isSfxMuted());
  const [confettiTrigger, setConfettiTrigger] = useState(0);

  const handleToggleMute = () => setMuted(toggleSfxMuted());
  const fireConfetti = () => setConfettiTrigger((c) => c + 1);

  // Local replay session tracks strict sequential progress without deleting earned trophies/coins
  const [isReplaying, setIsReplaying] = useState(false);
  const [sessionDoneStops, setSessionDoneStops] = useState<string[]>([]);

  const activeCompletedSet = useMemo(() => {
    if (!selectedChapter) return new Set<string>();
    if (isReplaying) return new Set(sessionDoneStops);
    return new Set(persistState.completedStopsByChapter[selectedChapter.id] ?? []);
  }, [isReplaying, persistState.completedStopsByChapter, selectedChapter, sessionDoneStops]);

  const handleOpenChapter = (ch: TreasureHuntMapChapter) => {
    setSelectedChapter(ch);
    setActiveStop(null);
    setHearts(3);
    setHintsLeft(2);
    setShowCelebration(false);
    setPendingSurprise(null);
    setIsReplaying(false);
    setSessionDoneStops([]);
    setToast(null);
  };

  const handleReplay = () => {
    setIsReplaying(true);
    setSessionDoneStops([]);
    setHearts(3);
    setHintsLeft(2);
    setShowCelebration(false);
    setPendingSurprise(null);
    setActiveStop(null);
    setToast('🔒 Fresh adventure started! Open Stop 1 first to unlock Stop 2.');
  };

  const handleResetChapter = () => {
    if (!selectedChapter) return;
    const next = resetChapterTreasureStops(userId, selectedChapter.id);
    setPersistState(next);
    setIsReplaying(false);
    setSessionDoneStops([]);
    setHearts(3);
    setHintsLeft(2);
    setShowCelebration(false);
    setPendingSurprise(null);
    setActiveStop(null);
    setToast('🔄 Reset to Stop 1! Complete each lock in order (1 → 2 → 3 → 4 → 5).');
  };

  const handleRestoreCompleted = () => {
    setIsReplaying(false);
    setSessionDoneStops([]);
    setShowCelebration(false);
    setPendingSurprise(null);
    setActiveStop(null);
    setToast('✅ Completed progress restored! Tap Open My Grand Gift anytime.');
  };

  const handleSelectMapStop = (stop: TreasureStopDef) => {
    if (!selectedChapter) return;
    const stopIdx = selectedChapter.stops.findIndex((s) => s.id === stop.id);
    const missingPrev = selectedChapter.stops
      .slice(0, Math.max(0, stopIdx))
      .find((prev) => !activeCompletedSet.has(prev.id));
    if (missingPrev) {
      playOops();
      setToast(`🔒 Complete Stop ${missingPrev.order} (${missingPrev.title}) first!`);
      return;
    }
    playPop();
    // If all 5 stops are already complete and kid taps the final Chest, open their Grand Gift!
    if (
      stop.type === 'boss' &&
      activeCompletedSet.size === selectedChapter.stops.length
    ) {
      setLastBonusCoins(0);
      setShowCelebration(true);
      return;
    }
    setActiveStop(stop);
  };

  const handleFinishStop = (stop: TreasureStopDef) => {
    if (!selectedChapter) return;
    const result = completeTreasureStop(userId, selectedChapter, stop.id, stop.coins);
    setPersistState(result.nextState);
    setSessionDoneStops((prev) => (prev.includes(stop.id) ? prev : [...prev, stop.id]));
    setActiveStop(null);
    onStopCleared?.();

    if (result.chestUnlockedNow || stop.type === 'boss') {
      setLastBonusCoins(result.bonusEarnedNow);
      setShowCelebration(true);
      setPendingSurprise(null);
      setToast(
        result.coinsEarnedNow + result.bonusEarnedNow > 0
          ? `🎉 +${result.coinsEarnedNow + result.bonusEarnedNow} Treasure Coins earned!`
          : '🏆 Chest opened again! (Already collected)'
      );
    } else {
      setPendingSurprise({ stop, coinsEarned: result.coinsEarnedNow });
      setToast(null);
    }
  };

  const handleLoseHeart = () => {
    setHearts((h) => {
      if (h <= 1) {
        setToast('💖 Hearts refilled! Check the hint or Peek the chapter anytime.');
        return 3;
      }
      return h - 1;
    });
  };

  const availableSubjects = SUBJECT_META.filter((subj) =>
    classMaps.some((ch) => ch.subject === subj.id)
  );
  const effectiveSubjectMeta =
    availableSubjects.find((s) => s.id === selectedSubject) ??
    availableSubjects[0] ??
    null;

  const subjectMaps = effectiveSubjectMeta
    ? classMaps.filter((ch) => ch.subject === effectiveSubjectMeta.id)
    : [];

  const availableTerms = Array.from(
    new Set(
      subjectMaps
        .map((ch) => ch.term?.trim())
        .filter((t): t is string => Boolean(t))
    )
  ).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  const effectiveTerm =
    availableTerms.length > 0 && availableTerms.includes(selectedTerm)
      ? selectedTerm
      : (availableTerms[0] ?? '');

  const visibleChapters = subjectMaps.filter(
    (ch) =>
      availableTerms.length === 0 ||
      !ch.term?.trim() ||
      ch.term.trim() === effectiveTerm
  );

  const earnedTrophies = Object.values(persistState.trophies);

  // ── Step 2: Interactive Island Treasure Map ────────────────────────────────
  if (selectedChapter) {
    return (
      <div className="mx-auto w-full max-w-3xl px-5 pt-4 pb-32 sm:px-6 animate-fade-up">
        {/* Top Bar */}
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedChapter(null);
              setActiveStop(null);
              setShowCelebration(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-extrabold text-[#1F2242] shadow-sm ring-1 ring-[#EAE4FF] transition hover:bg-[#F4F0FF]"
          >
            <ArrowLeft className="h-4 w-4 text-[#7C5CFC]" />
            Islands
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
              title={muted ? 'Turn sound on' : 'Mute sound'}
              className={`flex h-8 w-8 items-center justify-center rounded-full shadow-xs ring-1 transition ${
                muted
                  ? 'bg-[#F1F5F9] text-[#64748B] ring-[#CBD5E1]'
                  : 'bg-[#ECFDF5] text-[#059669] ring-[#A7F3D0]'
              }`}
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            {/* Hearts */}
            <span
              className="inline-flex items-center gap-0.5 rounded-full bg-[#FFF1F2] px-2.5 py-1.5 text-xs font-extrabold text-[#BE123C] ring-1 ring-[#FECDD3]"
              aria-label={`${hearts} hearts left`}
            >
              {[0, 1, 2].map((i) => (
                <Heart
                  key={i}
                  className={`h-3.5 w-3.5 ${
                    i < hearts ? 'fill-[#E11D48] text-[#E11D48]' : 'text-[#FDA4AF]'
                  }`}
                />
              ))}
            </span>

            {/* Total Coins */}
            <span className="inline-flex items-center gap-1 rounded-full bg-[#FFFBEB] px-3 py-1.5 text-xs font-extrabold text-[#92400E] ring-1 ring-[#FDE68A]">
              🪙 {persistState.totalCoins}
            </span>
          </div>
        </div>

        {/* Loot Bag Bar */}
        <div className="mb-3 flex items-center justify-between gap-2 rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-[#EAE4FF]">
          <div className="flex flex-wrap items-center gap-1.5">
            {selectedChapter.stops.map((st) => {
              const got = activeCompletedSet.has(st.id);
              return (
                <span
                  key={st.id}
                  title={st.lootLabel}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-extrabold transition ${
                    got
                      ? 'bg-[#DCFCE7] text-[#166534] ring-1 ring-[#86EFAC]'
                      : 'bg-[#F1F5F9] text-[#94A3B8]'
                  }`}
                >
                  <span className={got ? '' : 'grayscale opacity-50'}>{st.lootEmoji}</span>
                  <span className="hidden sm:inline">{st.lootLabel}</span>
                </span>
              );
            })}
          </div>
          <span className="shrink-0 text-[11px] font-black text-[#0F766E]">
            {activeCompletedSet.size}/{selectedChapter.stops.length}
          </span>
        </div>

        {/* Toast Banner */}
        {toast && (
          <div className="mb-3 flex items-center justify-between gap-2 rounded-2xl border-2 border-[#FDE047] bg-[#FEFCE8] px-4 py-2.5 text-xs font-extrabold text-[#854D0E]">
            <span>{toast}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="rounded-full bg-[#FEF08A] px-2 py-0.5 text-[10px]"
            >
              OK
            </button>
          </div>
        )}

        {/* Celebration Chest OR Stop Surprise Gift Box OR Active Mini-Game OR Island Map */}
        {showCelebration ? (
          <ChestCelebration
            chapter={selectedChapter}
            bonusCoins={lastBonusCoins}
            onPlayAgain={handleReplay}
            onBackToMap={() => setShowCelebration(false)}
            onChestOpen={fireConfetti}
          />
        ) : pendingSurprise ? (
          <StopSurpriseReveal
            stop={pendingSurprise.stop}
            coinsEarned={pendingSurprise.coinsEarned}
            onContinue={() => setPendingSurprise(null)}
            onUnwrap={fireConfetti}
          />
        ) : activeStop ? (
          <StopChallengeModal
            stop={activeStop}
            chapter={selectedChapter}
            hintsLeft={hintsLeft}
            onUseHint={() => setHintsLeft((h) => Math.max(0, h - 1))}
            onLoseHeart={handleLoseHeart}
            onComplete={() => handleFinishStop(activeStop)}
            onClose={() => setActiveStop(null)}
            onReadChapter={() => onOpenModule('learn', selectedChapter.id)}
          />
        ) : (
          <>
            <IslandTreasureMap
              chapter={selectedChapter}
              completedStops={activeCompletedSet}
              onSelectStop={handleSelectMapStop}
              onLockedTap={(stop, req) => {
                playOops();
                setToast(
                  `🔒 Stop ${stop.order} is locked! Complete Stop ${req.order} (${req.title}) first.`
                );
              }}
            />

            {/* Quick Tap Hint + Next Stop / Open Grand Gift / Reset & Restore Buttons */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
              {activeCompletedSet.size < selectedChapter.stops.length ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      const next = selectedChapter.stops.find((s) => !activeCompletedSet.has(s.id));
                      if (next) handleSelectMapStop(next);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0D9488] to-[#14B8A6] px-6 py-3 font-display text-sm font-extrabold text-white shadow-[0_8px_20px_rgba(13,148,136,0.3)] transition hover:-translate-y-0.5 active:scale-95"
                  >
                    <Compass className="h-4 w-4" />
                    Play Next Stop
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  {isReplaying &&
                    (persistState.completedStopsByChapter[selectedChapter.id]?.length ?? 0) >=
                      selectedChapter.stops.length && (
                      <button
                        type="button"
                        onClick={handleRestoreCompleted}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-3 font-display text-sm font-extrabold text-[#166534] ring-2 ring-[#86EFAC] hover:bg-[#ECFDF5] active:scale-95"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        Restore Completed
                      </button>
                    )}
                </>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setLastBonusCoins(0);
                      setShowCelebration(true);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#D97706] px-6 py-3 font-display text-sm font-extrabold text-white shadow-[0_8px_20px_rgba(217,119,6,0.35)] transition hover:-translate-y-0.5 active:scale-95"
                  >
                    🎁 Open My Grand Gift!
                  </button>
                  <button
                    type="button"
                    onClick={handleResetChapter}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-3 font-display text-sm font-extrabold text-[#92400E] ring-2 ring-[#F59E0B] hover:bg-[#FEFCE8] active:scale-95"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset to Stop 1
                  </button>
                </>
              )}
            </div>
            <p className="mt-2 text-center text-[11px] font-semibold text-[#64748B]">
              Tap any glowing stop on the island to solve its clue & unlock the Treasure Chest!
            </p>
          </>
        )}
        <ConfettiBurst trigger={confettiTrigger} />
      </div>
    );
  }

  // ── Step 1: Subject Pills + Ribbon Term Tabs + Trophy Shelf ────────────────
  const activeSubjectMeta = effectiveSubjectMeta;

  return (
    <div className="mx-auto w-full max-w-3xl px-5 pt-safe pb-28 sm:px-6 md:pt-8 animate-fade-up">
      <div className="flex items-center justify-between gap-3 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to dashboard"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FA] text-[#374151] transition hover:bg-[#E8EEF5]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="font-display text-xl font-extrabold text-[#1F2937]">
              Treasure Hunt · Class {student.classLevel} ICSE
            </h1>
            <p className="text-xs font-medium text-[#6B7280]">
              Explore chapter islands, solve clues & unlock golden chests!
            </p>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FFFBEB] px-3 py-1.5 text-xs font-extrabold text-[#92400E] shadow-xs ring-1 ring-[#FDE68A]">
          🪙 {persistState.totalCoins}
        </span>
      </div>

      {/* Trophy & Surprise Sticker Shelf Strip */}
      <div className="mb-3 rounded-2xl border border-[#FDE68A] bg-gradient-to-r from-[#FFFBEB] to-[#FEF3C7] px-4 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#92400E]">
            <Trophy className="h-4 w-4 text-[#D97706]" />
            <span>Trophy & Sticker Shelf</span>
          </div>
          <span className="text-[11px] font-extrabold text-[#A16207]">
            {earnedTrophies.length} 🏆 · {persistState.stickers.length} 🎁
          </span>
        </div>
        <div className="mt-1.5 flex items-center gap-1.5 overflow-x-auto pb-0.5 text-xs font-extrabold text-[#78350F] no-scrollbar">
          {earnedTrophies.length === 0 && persistState.stickers.length === 0 ? (
            <span className="text-[11px] font-semibold text-[#A16207]">
              Complete any stop to unwrap your first surprise sticker!
            </span>
          ) : (
            <>
              {earnedTrophies.map((t) => (
                <span
                  key={t.chapterId}
                  title={t.title}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[11px] shadow-xs ring-1 ring-[#FACC15]"
                >
                  {t.emoji} {t.islandName}
                </span>
              ))}
              {persistState.stickers.slice(-12).map((st) => (
                <span
                  key={st.stopId}
                  title={st.title}
                  style={{ borderColor: st.color }}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border bg-white px-2 py-0.5 text-[10.5px] shadow-xs"
                >
                  {st.emoji} {st.title}
                </span>
              ))}
            </>
          )}
        </div>
      </div>

      {/* Subject Pills (only subjects with chapters in this class) */}
      {availableSubjects.length > 0 && (
        <div className="mt-1 flex gap-2 overflow-x-auto pb-1.5 no-scrollbar">
          {availableSubjects.map((subj) => (
            <button
              key={subj.id}
              type="button"
              onClick={() => setSelectedSubject(subj.id)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition active:scale-95 ${
                effectiveSubjectMeta?.id === subj.id ? subj.activeClass : subj.inactiveClass
              }`}
            >
              <span>{subj.emoji}</span> {subj.label}
            </button>
          ))}
        </div>
      )}

      {/* Term / Ribbon Tabs (only terms/ribbons present for this class & subject) */}
      {availableTerms.length > 0 && (
        <div className="mt-1.5 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {availableTerms.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setSelectedTerm(term)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-bold transition ${
                effectiveTerm === term
                  ? 'bg-[#4E8A6E] text-white shadow-sm'
                  : 'bg-[#EEF6F1] text-[#4E8A6E] hover:bg-[#E0EFE6]'
              }`}
            >
              {term}
            </button>
          ))}
        </div>
      )}

      {/* Island Chapters List */}
      <div className="mt-3 space-y-3">
        {visibleChapters.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-[#99F6E4] bg-[#F0FDFA] px-5 py-8 text-center">
            <p className="text-3xl" aria-hidden="true">🏝️</p>
            <p className="mt-2 font-display text-sm font-bold text-[#0A3B38]">
              {activeSubjectMeta
                ? effectiveTerm
                  ? `${activeSubjectMeta.label} · ${effectiveTerm} islands coming soon`
                  : `${activeSubjectMeta.label} islands coming soon`
                : `No treasure islands in Class ${student.classLevel} yet!`}
            </p>
            <p className="mt-1 text-xs font-medium text-[#475569]">
              Try our live interactive sample island in Computer · Chapter 1!
            </p>
            {classMaps[0] && (
              <button
                type="button"
                onClick={() => setSelectedSubject(classMaps[0].subject)}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#0D9488] px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-[#0F766E]"
              >
                Explore Sample Island
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        ) : (
          visibleChapters.map((chapter) => {
            const doneCount = (persistState.completedStopsByChapter[chapter.id] ?? []).length;
            const hasTrophy = Boolean(persistState.trophies[chapter.id]);
            const maxCoins = getMapTotalCoins(chapter);
            const pct = Math.round((doneCount / chapter.stops.length) * 100);

            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => handleOpenChapter(chapter)}
                style={{ borderColor: hasTrophy ? '#FACC15' : '#5EEAD4' }}
                className="group flex w-full items-center gap-4 rounded-[26px] border-2 bg-white p-4 text-left shadow-[0_8px_22px_rgba(15,118,110,0.1)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_28px_rgba(15,118,110,0.16)] active:scale-[0.99] sm:p-5"
              >
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#CCFBF1] to-[#FEF3C7] text-3xl shadow-inner transition-transform group-hover:scale-110 group-hover:-rotate-3">
                  {hasTrophy ? chapter.trophyEmoji : '🏝️'}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      style={{ backgroundColor: chapter.bgColor, color: chapter.accentColor }}
                      className="rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide"
                    >
                      {chapter.chapterNumber > 0
                        ? `${chapter.subjectLabel} · Ch ${chapter.chapterNumber}`
                        : chapter.subjectLabel}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF9C3] px-2.5 py-0.5 text-[10px] font-extrabold text-[#854D0E]">
                      <Sparkles className="h-3 w-3 text-[#F59E0B]" />
                      {maxCoins} coins
                    </span>
                    {hasTrophy && (
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-[#DCFCE7] px-2 py-0.5 text-[10px] font-extrabold text-[#166534]">
                        <CheckCircle2 className="h-3 w-3" /> Completed
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1 font-display text-base font-extrabold text-[#1F2242]">
                    {chapter.islandName}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-[#64748B]">
                    {chapter.title} · {doneCount}/{chapter.stops.length} stops cleared
                  </p>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                    <div
                      style={{ width: `${pct}%` }}
                      className={`h-full rounded-full transition-all duration-300 ${
                        hasTrophy ? 'bg-[#F59E0B]' : 'bg-[#14B8A6]'
                      }`}
                    />
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0D9488]" />
              </button>
            );
          })
        )}
      </div>

      {/* Tiny Legend Note */}
      <div className="mt-5 flex items-center justify-center gap-4 text-[11px] font-bold text-[#64748B]">
        <span className="inline-flex items-center gap-1">
          <Lock className="h-3 w-3" /> 5 fun clue stops
        </span>
        <span>•</span>
        <span>🗝️ Keys, Match & Word Lock</span>
        <span>•</span>
        <span>🏆 Chapter Trophy</span>
      </div>
    </div>
  );
}
