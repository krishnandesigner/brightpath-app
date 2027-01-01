import { useState } from 'react';
import { CheckCircle2, ChevronRight, Gift, Lock, Sparkles, X } from 'lucide-react';
import type { ModuleKey } from '../types/domain';
import {
  claimDailyWheelReward,
  DAILY_MISSIONS,
  SPIN_WHEEL_REWARDS,
  type DailyQuestState,
  type EarnedDailySticker,
  type SpinWheelReward,
} from '../utils/dailyQuestStore';
import { playFanfare, playGiftOpen, playSwap } from '../utils/gameAudio';
import { ConfettiBurst } from './ConfettiBurst';

interface DailyQuestCardProps {
  userId: string;
  questState: DailyQuestState;
  onStateChange: (next: DailyQuestState) => void;
  onOpenModule: (module: ModuleKey) => void;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function slicePath(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? 0 : 1;
  return `M ${cx} ${cy} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`;
}

export function DailyQuestCard({
  userId,
  questState,
  onStateChange,
  onOpenModule,
}: DailyQuestCardProps) {
  const [wheelOpen, setWheelOpen] = useState(false);
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [wonReward, setWonReward] = useState<SpinWheelReward | null>(null);
  const [wonSticker, setWonSticker] = useState<EarnedDailySticker | undefined>(undefined);
  const [confettiTrigger, setConfettiTrigger] = useState(0);

  const doneCount = questState.completedMissions.length;
  const allDone = doneCount === DAILY_MISSIONS.length;
  const pct = Math.round((doneCount / DAILY_MISSIONS.length) * 100);
  const sliceCount = SPIN_WHEEL_REWARDS.length;
  const sliceAngle = 360 / sliceCount;

  const handleSpin = () => {
    if (spinning || questState.wheelSpun || !allDone) return;
    setSpinning(true);
    setWonReward(null);
    setWonSticker(undefined);
    playSwap();

    const targetIndex = Math.floor(Math.random() * sliceCount);
    // Align target slice center directly under the top 12-o'clock pointer
    const sliceCenterDeg = targetIndex * sliceAngle + sliceAngle / 2;
    const targetRotation = rotation + 360 * 5 + (360 - sliceCenterDeg);
    setRotation(targetRotation);

    window.setTimeout(() => {
      const { nextState, reward, sticker } = claimDailyWheelReward(userId, targetIndex);
      onStateChange(nextState);
      setWonReward(reward);
      setWonSticker(sticker);
      setSpinning(false);
      setConfettiTrigger((c) => c + 1);
      if (reward.id === 'coins-100') {
        playFanfare();
      } else {
        playGiftOpen();
      }
    }, 3600);
  };

  return (
    <>
      <section
        aria-label="Daily 3-Mission Quest Board"
        className="mt-5 overflow-hidden rounded-[28px] border-2 border-[#E5DCFF] bg-white p-4 shadow-[0_8px_24px_rgba(92,66,214,0.09)] sm:p-5"
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FFE45E] to-[#F59E0B] text-lg shadow-xs">
              🎯
            </span>
            <div>
              <h3 className="font-display text-[15px] font-extrabold leading-tight text-[#1F2242] sm:text-base">
                Daily 3-Mission Quest
              </h3>
              <p className="text-[11px] font-semibold text-[#6E7391]">
                Finish all 3 to unlock your Spin Wheel!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] font-extrabold">
            <span className="rounded-full bg-[#EDE6FF] px-2.5 py-1 text-[#5D3FE0]">
              {doneCount}/3 Done
            </span>
            <span className="rounded-full bg-[#FFFBEB] px-2.5 py-1 text-[#92400E] ring-1 ring-[#FDE68A]">
              🪙 {questState.totalCoins}
            </span>
          </div>
        </div>

        {/* Mini Inventory Strip when items earned */}
        {(questState.streakShields > 0 ||
          questState.buddyTreats > 0 ||
          questState.stickers.length > 0) && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-[10.5px] font-extrabold">
            {questState.streakShields > 0 && (
              <span className="rounded-full bg-[#E0F2FE] px-2.5 py-0.5 text-[#0369A1]">
                🛡️ {questState.streakShields} Shield{questState.streakShields > 1 ? 's' : ''}
              </span>
            )}
            {questState.buddyTreats > 0 && (
              <span className="rounded-full bg-[#FFEDD5] px-2.5 py-0.5 text-[#9A3412]">
                🍪 {questState.buddyTreats} Treat{questState.buddyTreats > 1 ? 's' : ''}
              </span>
            )}
            {questState.stickers.length > 0 && (
              <span className="rounded-full bg-[#F3E8FF] px-2.5 py-0.5 text-[#6B21A8]">
                ⭐ {questState.stickers.length} Sticker{questState.stickers.length > 1 ? 's' : ''}
              </span>
            )}
          </div>
        )}

        {/* Progress Bar */}
        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[#F1EDFF]">
          <div
            style={{ width: `${pct}%` }}
            className="h-full rounded-full bg-gradient-to-r from-[#7C5CFC] via-[#F59E0B] to-[#34D399] transition-all duration-500"
          />
        </div>

        {/* 3 Mission Rows */}
        <div className="mt-3 space-y-2">
          {DAILY_MISSIONS.map((m) => {
            const done = questState.completedMissions.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onOpenModule(m.targetModule)}
                className={`group flex w-full items-center gap-3 rounded-2xl border-2 px-3 py-2.5 text-left transition active:scale-[0.99] ${
                  done
                    ? 'border-[#86EFAC] bg-[#F0FDF4]'
                    : 'border-[#F1F5F9] bg-[#FAFBFD] hover:border-[#C4B5FD] hover:bg-[#F5F3FF]'
                }`}
              >
                <div
                  style={{ backgroundColor: done ? '#22C55E' : m.bgColor }}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-lg shadow-inner"
                >
                  {done ? <CheckCircle2 className="h-5 w-5 text-white" /> : m.emoji}
                </div>
                <div className="min-w-0 flex-1">
                  <p
                    className={`font-display text-[13px] font-extrabold leading-tight ${
                      done ? 'text-[#166534] line-through' : 'text-[#1F2242]'
                    }`}
                  >
                    {m.title}
                  </p>
                  <p className="text-[11px] font-semibold text-[#64748B]">
                    {done ? `Completed! +${m.coins} coins earned` : m.subtitle}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                      done
                        ? 'bg-[#DCFCE7] text-[#166534]'
                        : 'bg-[#FEF3C7] text-[#92400E]'
                    }`}
                  >
                    {done ? '✓' : `+${m.coins} 🪙`}
                  </span>
                  {!done && (
                    <ChevronRight className="h-4 w-4 text-[#94A3B8] transition-transform group-hover:translate-x-0.5 group-hover:text-[#7C5CFC]" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Bonus Spin Wheel Unlock CTA */}
        <div className="mt-3.5">
          {questState.wheelSpun && questState.lastReward ? (
            <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#ECFDF5] px-4 py-2.5 text-xs font-extrabold text-[#166534] ring-1 ring-[#86EFAC]">
              <span>
                🎉 Today&apos;s Spin Prize: {questState.lastReward.emoji}{' '}
                {questState.lastReward.label}
              </span>
              <span className="shrink-0 text-[10px] font-bold text-[#15803D]">
                New quests tomorrow!
              </span>
            </div>
          ) : allDone ? (
            <button
              type="button"
              onClick={() => setWheelOpen(true)}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F59E0B] via-[#FB923C] to-[#EC4899] px-5 py-3 font-display text-sm font-extrabold text-white shadow-[0_10px_22px_rgba(245,158,11,0.35)] transition hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <Sparkles className="h-4 w-4 text-[#FEF08A]" />
              Spin Daily Reward Wheel!
              <Gift className="h-4 w-4" />
            </button>
          ) : (
            <div className="flex items-center justify-center gap-1.5 rounded-2xl bg-[#F8FAFC] px-4 py-2.5 text-[11.5px] font-bold text-[#64748B] ring-1 ring-dashed ring-[#CBD5E1]">
              <Lock className="h-3.5 w-3.5" />
              Complete {3 - doneCount} more mission{3 - doneCount === 1 ? '' : 's'} to unlock the Bonus Spin Wheel!
            </div>
          )}
        </div>
      </section>

      {/* Bonus Spin Wheel Modal */}
      {wheelOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Daily Reward Spin Wheel"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2242]/55 p-4 backdrop-blur-xs"
        >
          <div className="relative w-full max-w-sm rounded-[32px] border-4 border-[#FDE68A] bg-white p-5 text-center shadow-2xl animate-fade-up">
            <button
              type="button"
              disabled={spinning}
              onClick={() => setWheelOpen(false)}
              aria-label="Close spin wheel"
              className="absolute top-3.5 right-3.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0] disabled:opacity-40"
            >
              <X className="h-4 w-4" />
            </button>

            <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF3C7] px-3 py-1 text-[10.5px] font-black uppercase tracking-wide text-[#92400E]">
              <Sparkles className="h-3 w-3 text-[#F59E0B]" />
              Daily Bonus Spin
            </span>
            <h3 className="mt-1.5 font-display text-xl font-extrabold text-[#1F2242]">
              Spin to Win a Surprise!
            </h3>

            {/* Wheel Container */}
            <div className="relative mx-auto mt-4 flex h-[250px] w-[250px] items-center justify-center">
              {/* Top Pointer */}
              <div
                aria-hidden="true"
                className="absolute -top-2 left-1/2 z-10 -translate-x-1/2"
              >
                <div className="h-0 w-0 border-x-[13px] border-t-[24px] border-x-transparent border-t-[#E11D48] drop-shadow-md" />
              </div>

              <svg
                viewBox="0 0 240 240"
                className="h-full w-full drop-shadow-lg"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transition: spinning
                    ? 'transform 3.5s cubic-bezier(0.16, 0.9, 0.2, 1)'
                    : 'none',
                }}
              >
                {SPIN_WHEEL_REWARDS.map((r, i) => {
                  const start = i * sliceAngle;
                  const end = (i + 1) * sliceAngle;
                  const mid = start + sliceAngle / 2;
                  const labelPos = polarToCartesian(120, 120, 74, mid);
                  return (
                    <g key={r.id}>
                      <path
                        d={slicePath(120, 120, 112, start, end)}
                        fill={r.sliceColor}
                        stroke="#FFFFFF"
                        strokeWidth="3"
                      />
                      <g
                        transform={`translate(${labelPos.x.toFixed(1)}, ${labelPos.y.toFixed(1)}) rotate(${mid})`}
                      >
                        <text
                          y="-4"
                          textAnchor="middle"
                          fontSize="18"
                        >
                          {r.emoji}
                        </text>
                        <text
                          y="12"
                          textAnchor="middle"
                          fontSize="9.5"
                          fontWeight="900"
                          fill="#1E293B"
                        >
                          {r.shortLabel}
                        </text>
                      </g>
                    </g>
                  );
                })}
                <circle cx="120" cy="120" r="22" fill="#FFFFFF" stroke="#7C5CFC" strokeWidth="5" />
                <text x="120" y="125" textAnchor="middle" fontSize="14">
                  🎁
                </text>
              </svg>
            </div>

            {wonReward ? (
              <div className="mt-4 rounded-2xl bg-[#ECFDF5] p-3.5 ring-2 ring-[#86EFAC]">
                <p className="font-display text-base font-extrabold text-[#166534]">
                  🎉 You Won: {wonReward.emoji} {wonReward.label}!
                </p>
                {wonSticker && (
                  <p className="mt-1 text-xs font-bold text-[#15803D]">
                    Added to your sticker bag: {wonSticker.emoji} {wonSticker.title}
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setWheelOpen(false)}
                  className="mt-3 rounded-full bg-[#16A34A] px-6 py-2 text-xs font-extrabold text-white shadow-sm hover:bg-[#15803D]"
                >
                  Yay! Collect Prize
                </button>
              </div>
            ) : (
              <button
                type="button"
                disabled={spinning || questState.wheelSpun}
                onClick={handleSpin}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7C5CFC] to-[#EC4899] px-7 py-3 font-display text-sm font-extrabold text-white shadow-md transition hover:-translate-y-0.5 active:scale-95 disabled:opacity-60"
              >
                <Sparkles className="h-4 w-4 text-[#FFE45E]" />
                {spinning ? 'Spinning...' : 'TAP TO SPIN!'}
              </button>
            )}
          </div>
        </div>
      )}

      <ConfettiBurst trigger={confettiTrigger} />
    </>
  );
}
