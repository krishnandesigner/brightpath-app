import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Compass,
  Gift,
  Lock,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { RIBBON_TERMS, type TermLabel } from '../data/chapter1Activities';
import {
  TREASURE_HUNT_CHAPTERS,
  type TreasureHuntChapter,
  type TreasureSubject,
} from '../data/treasureHuntData';
import type { ModuleKey, StudentState } from '../types/domain';
import {
  evaluateAndSyncChapterTreasure,
  type ChapterTreasureStatus,
} from '../utils/treasureHuntStore';

interface TreasureHuntViewProps {
  student: StudentState;
  userId: string;
  onOpenModule: (moduleKey: ModuleKey, chapterId?: string) => void;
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
    id: 'computer',
    label: 'Computer',
    emoji: '💻',
    activeClass:
      'bg-gradient-to-r from-[#38BDF8] to-[#0284C7] text-white shadow-[0_6px_14px_rgba(2,132,199,0.3)]',
    inactiveClass: 'border border-[#BFE6FF] bg-white text-[#53587A] hover:bg-[#EFF8FF]',
  },
];

export function TreasureHuntView({
  student,
  userId,
  onOpenModule,
  onBack,
}: TreasureHuntViewProps) {
  const classChapters = useMemo(
    () => TREASURE_HUNT_CHAPTERS.filter((c) => c.classLevel === student.classLevel),
    [student.classLevel]
  );

  const [selectedSubject, setSelectedSubject] = useState<TreasureSubject>(
    () => classChapters[0]?.subject ?? 'computer'
  );
  const [selectedTerm, setSelectedTerm] = useState<TermLabel>('Ribbon Term 1');
  const [selectedChapter, setSelectedChapter] = useState<TreasureHuntChapter | null>(null);
  const [rewardBanner, setRewardBanner] = useState<string | null>(null);

  // Evaluate & sync one-time automatic awards whenever real completion state updates
  const statusesByChapter = useMemo(() => {
    const map: Record<string, ChapterTreasureStatus> = {};
    for (const ch of classChapters) {
      const result = evaluateAndSyncChapterTreasure(userId, ch, student);
      map[ch.id] = result.status;
    }
    return map;
  }, [classChapters, student, userId]);

  useEffect(() => {
    if (!selectedChapter) return;
    const result = evaluateAndSyncChapterTreasure(userId, selectedChapter, student);
    if (result.newlyAwardedPoints > 0) {
      const parts = [
        result.newlyCompletedTitles.length > 0
          ? `Completed: ${result.newlyCompletedTitles.join(', ')}`
          : '',
        result.bonusJustUnlocked ? 'Final Treasure Chest Unlocked!' : '',
      ]
        .filter(Boolean)
        .join(' · ');
      setRewardBanner(`🎉 +${result.newlyAwardedPoints} Treasure Points earned! ${parts}`);
    }
  }, [selectedChapter, student, userId]);

  const totalEarnedPoints = Object.values(statusesByChapter).reduce(
    (sum, s) => sum + s.earnedPoints,
    0
  );

  const availableEnglishTerms = RIBBON_TERMS.filter((t) =>
    classChapters.some((ch) => ch.subject === 'english' && ch.term === t)
  );
  const effectiveTerm: TermLabel =
    availableEnglishTerms.length > 0 && !availableEnglishTerms.includes(selectedTerm)
      ? availableEnglishTerms[0]
      : selectedTerm;

  const visibleChapters = classChapters.filter((ch) => {
    if (selectedSubject === 'english') {
      return ch.subject === 'english' && (!ch.term || ch.term === effectiveTerm);
    }
    return ch.subject === selectedSubject;
  });

  // ── Step 2: Chapter Treasure Hunt 5-Stage Map ──────────────────────────────
  if (selectedChapter) {
    const status = statusesByChapter[selectedChapter.id];
    const pct = status
      ? Math.round((status.completedStageCount / Math.max(1, status.totalStageCount)) * 100)
      : 0;

    return (
      <div className="mx-auto w-full max-w-3xl px-5 pt-4 pb-32 sm:px-6 animate-fade-up">
        {/* Top Bar */}
        <div className="mb-4 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              setSelectedChapter(null);
              setRewardBanner(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-extrabold text-[#1F2242] shadow-sm ring-1 ring-[#EAE4FF] transition hover:bg-[#F4F0FF]"
          >
            <ArrowLeft className="h-4 w-4 text-[#7C5CFC]" />
            Chapters
          </button>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFFBEB] px-3.5 py-1.5 text-xs font-extrabold text-[#92400E] shadow-xs ring-1 ring-[#FDE68A]">
            <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
            {status?.earnedPoints ?? 0} / {status?.totalPoints ?? 0} pts
          </span>
        </div>

        {/* Hero Banner */}
        <div className="relative overflow-hidden rounded-[30px] bg-gradient-to-br from-[#14B8A6] via-[#0D9488] to-[#2DD4BF] p-5 text-white shadow-[0_12px_28px_rgba(15,118,110,0.28)] sm:p-6">
          <span className="pointer-events-none absolute -top-8 -right-8 h-32 w-32 rounded-full bg-white/15" />
          <div className="relative flex items-center justify-between gap-4">
            <div className="min-w-0 flex-1">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/25 px-2.5 py-0.5 text-[10.5px] font-extrabold uppercase tracking-wide">
                <Compass className="h-3 w-3 text-[#FFE45E]" />
                {selectedChapter.subjectLabel} · Ch {selectedChapter.chapterNumber}
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-extrabold leading-tight">
                {selectedChapter.title}
              </h2>
              <p className="mt-0.5 text-[12.5px] font-semibold text-white/90">
                {status?.allCompleted
                  ? '🏆 Treasure Completed! Every stage unlocked!'
                  : `${status?.completedStageCount ?? 0} of ${
                      status?.totalStageCount ?? 5
                    } stages done · ${
                      (status?.totalStageCount ?? 5) - (status?.completedStageCount ?? 0)
                    } remaining`}
              </p>

              {/* Progress bar */}
              <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-white/25">
                <div
                  style={{ width: `${pct}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-[#FFE45E] to-[#FACC15] transition-all duration-500"
                />
              </div>
            </div>

            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-[22px] bg-white/95 p-1.5 shadow-md sm:h-24 sm:w-24">
              <img
                src="/images/tile3d-treasure-hunt.jpg"
                alt="Treasure chest"
                className="h-full w-full object-contain"
              />
            </div>
          </div>
        </div>

        {/* Newly Awarded One-Time Points Toast */}
        {rewardBanner && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border-2 border-[#FACC15] bg-[#FEFCE8] px-4 py-3 text-xs font-extrabold text-[#854D0E] shadow-sm">
            <span>{rewardBanner}</span>
            <button
              type="button"
              onClick={() => setRewardBanner(null)}
              className="rounded-full bg-[#FEF08A] px-2.5 py-0.5 text-[10px] font-black text-[#713F12]"
            >
              OK
            </button>
          </div>
        )}

        {/* 5 Sequential Stage Map */}
        <div className="mt-5 space-y-3">
          {selectedChapter.stages
            .slice()
            .sort((a, b) => a.order - b.order)
            .map((stage, idx) => {
              const evalInfo = status?.stages.find((s) => s.stageId === stage.id);
              const isDone = Boolean(evalInfo?.completed);
              const isUnlocked = Boolean(evalInfo?.unlocked);
              const stagePct =
                evalInfo && evalInfo.totalCount > 0
                  ? Math.round((evalInfo.doneCount / evalInfo.totalCount) * 100)
                  : 0;

              return (
                <div key={stage.id} className="relative">
                  {/* Dashed connector line between stages */}
                  {idx > 0 && (
                    <div
                      aria-hidden="true"
                      className={`mx-auto -mt-3 mb-0 h-3 w-0 border-l-[3px] border-dashed ${
                        isUnlocked || isDone ? 'border-[#14B8A6]' : 'border-[#CBD5E1]'
                      }`}
                    />
                  )}

                  <div
                    className={`rounded-[26px] border-2 p-4 shadow-sm transition ${
                      isDone
                        ? 'border-[#86EFAC] bg-[#F0FDF4]'
                        : isUnlocked
                          ? 'border-[#14B8A6] bg-white shadow-[0_8px_22px_rgba(20,184,166,0.16)]'
                          : 'border-[#E2E8F0] bg-[#F8FAFC] opacity-75'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      {/* Stage Number / Icon Bubble */}
                      <div
                        style={{
                          backgroundColor: isDone
                            ? '#22C55E'
                            : isUnlocked
                              ? stage.bgColor
                              : '#E2E8F0',
                        }}
                        className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-2xl shadow-inner"
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-7 w-7 text-white" strokeWidth={2.6} />
                        ) : isUnlocked ? (
                          <span>{stage.emoji}</span>
                        ) : (
                          <Lock className="h-6 w-6 text-[#64748B]" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-black uppercase tracking-wide ${
                                isDone
                                  ? 'bg-[#DCFCE7] text-[#166534]'
                                  : isUnlocked
                                    ? 'bg-[#CCFBF1] text-[#0F766E]'
                                    : 'bg-[#E2E8F0] text-[#475569]'
                              }`}
                            >
                              Stage {stage.order}
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                                isDone
                                  ? 'bg-[#FEF9C3] text-[#854D0E]'
                                  : 'bg-[#F1F5F9] text-[#475569]'
                              }`}
                            >
                              {isDone ? `✓ +${stage.points} pts earned` : `+${stage.points} pts`}
                            </span>
                          </div>

                          <span className="text-[10.5px] font-extrabold text-[#64748B]">
                            {isDone ? 'Completed' : isUnlocked ? 'Unlocked' : 'Locked'}
                          </span>
                        </div>

                        <h3 className="mt-1 font-display text-base font-extrabold text-[#1F2242]">
                          {stage.title}
                        </h3>
                        <p className="mt-0.5 text-xs font-semibold text-[#475569]">
                          {evalInfo?.detailLabel ?? stage.subtitle}
                        </p>

                        {/* Sub-progress bar for multi-activity stages (Practice / Puzzle) */}
                        {evalInfo && evalInfo.totalCount > 1 && (
                          <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                            <div
                              style={{ width: `${stagePct}%` }}
                              className={`h-full rounded-full transition-all duration-300 ${
                                isDone ? 'bg-[#22C55E]' : 'bg-[#14B8A6]'
                              }`}
                            />
                          </div>
                        )}

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                          {isUnlocked ? (
                            <button
                              type="button"
                              onClick={() =>
                                onOpenModule(
                                  stage.targetModule,
                                  stage.openChapterInTarget ? selectedChapter.id : undefined
                                )
                              }
                              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-extrabold shadow-xs transition active:scale-95 ${
                                isDone
                                  ? 'bg-white text-[#166534] ring-1 ring-[#86EFAC] hover:bg-[#DCFCE7]'
                                  : 'bg-[#0D9488] text-white hover:bg-[#0F766E]'
                              }`}
                            >
                              {isDone ? `Revisit ${stage.title}` : stage.actionLabel}
                              <ChevronRight className="h-3.5 w-3.5" />
                            </button>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#64748B]">
                              <Lock className="h-3.5 w-3.5" />
                              Complete Stage {stage.order - 1} to unlock
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}

          {/* Final Treasure Chest Reward */}
          <div className="relative">
            <div
              aria-hidden="true"
              className={`mx-auto -mt-3 mb-0 h-3 w-0 border-l-[3px] border-dashed ${
                status?.allCompleted ? 'border-[#F59E0B]' : 'border-[#CBD5E1]'
              }`}
            />
            <div
              className={`rounded-[28px] border-2 p-5 text-center transition ${
                status?.allCompleted
                  ? 'border-[#FACC15] bg-gradient-to-br from-[#FEF9C3] via-[#FEF08A] to-[#FDE68A] shadow-[0_12px_28px_rgba(234,179,8,0.28)]'
                  : 'border-dashed border-[#CBD5E1] bg-[#F8FAFC]'
              }`}
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/90 shadow-sm">
                {status?.allCompleted ? (
                  <Trophy className="h-9 w-9 text-[#D97706]" />
                ) : (
                  <Gift className="h-8 w-8 text-[#94A3B8]" />
                )}
              </div>
              <h3 className="mt-3 font-display text-lg font-extrabold text-[#1F2242]">
                {status?.allCompleted
                  ? '🎉 Treasure Completed!'
                  : 'Final Treasure Chest'}
              </h3>
              <p className="mt-1 text-xs font-semibold text-[#475569]">
                {status?.allCompleted
                  ? `You unlocked the chest and earned +${selectedChapter.completionBonusPoints} bonus points! Total: ${status.earnedPoints} pts.`
                  : `Complete all ${selectedChapter.stages.length} stages to claim +${selectedChapter.completionBonusPoints} bonus points!`}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Step 1: Subject Pills + Ribbon Term Tabs → Chapters (matches PracticeView!) ──
  const activeSubjectMeta = SUBJECT_META.find((s) => s.id === selectedSubject);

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
              Complete Reading, Practice, Challenge, Exam & Puzzle to unlock treasure!
            </p>
          </div>
        </div>

        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FFFBEB] px-3 py-1.5 text-xs font-extrabold text-[#92400E] shadow-xs ring-1 ring-[#FDE68A]">
          <Sparkles className="h-3.5 w-3.5 text-[#F59E0B]" />
          {totalEarnedPoints} pts
        </span>
      </div>

      {/* Subject Pills */}
      <div className="mt-2 flex gap-2 overflow-x-auto pb-1.5 no-scrollbar">
        {SUBJECT_META.map((subj) => (
          <button
            key={subj.id}
            type="button"
            onClick={() => setSelectedSubject(subj.id)}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition active:scale-95 ${
              selectedSubject === subj.id ? subj.activeClass : subj.inactiveClass
            }`}
          >
            <span>{subj.emoji}</span> {subj.label}
          </button>
        ))}
      </div>

      {/* Ribbon Term Tabs (English only — matches PracticeView!) */}
      {selectedSubject === 'english' && (
        <div className="mt-1.5 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {RIBBON_TERMS.map((term) => (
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

      {/* Chapters List */}
      <div className="mt-3 space-y-3">
        {visibleChapters.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-[#99F6E4] bg-[#F0FDFA] px-5 py-8 text-center">
            <p className="text-3xl" aria-hidden="true">
              🗺️
            </p>
            <p className="mt-2 font-display text-sm font-bold text-[#0A3B38]">
              {selectedSubject === 'english'
                ? `${effectiveTerm} Treasure Hunts coming soon`
                : `${activeSubjectMeta?.label ?? 'Subject'} Treasure Hunts coming soon`}
            </p>
            <p className="mt-1 text-xs font-medium text-[#475569]">
              Try our live sample chapter in Computer · Chapter 1!
            </p>
            {classChapters[0] && (
              <button
                type="button"
                onClick={() => setSelectedSubject(classChapters[0].subject)}
                className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[#0D9488] px-4 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#0F766E]"
              >
                Open Sample Hunt
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        ) : (
          visibleChapters.map((chapter) => {
            const st = statusesByChapter[chapter.id];
            const pct = st
              ? Math.round((st.completedStageCount / Math.max(1, st.totalStageCount)) * 100)
              : 0;

            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => setSelectedChapter(chapter)}
                style={{ borderColor: st?.allCompleted ? '#FACC15' : `${chapter.accentColor}30` }}
                className="group flex w-full items-center gap-4 rounded-[26px] border-2 bg-white p-4 text-left shadow-[0_6px_20px_rgba(15,118,110,0.08)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(15,118,110,0.14)] active:scale-[0.99] sm:p-5"
              >
                <div
                  style={{ backgroundColor: chapter.bgColor }}
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl shadow-inner transition-transform group-hover:scale-110 group-hover:-rotate-3"
                >
                  {st?.allCompleted ? '🏆' : chapter.emoji}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      style={{ backgroundColor: chapter.bgColor, color: chapter.accentColor }}
                      className="rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide"
                    >
                      {chapter.subjectLabel} · Ch {chapter.chapterNumber}
                    </span>
                    <span className="rounded-full bg-[#FEF9C3] px-2.5 py-0.5 text-[10px] font-extrabold text-[#854D0E]">
                      {st?.earnedPoints ?? 0} / {st?.totalPoints ?? 0} pts
                    </span>
                  </div>
                  <h3 className="mt-1 font-display text-base font-extrabold text-[#1F2242]">
                    {chapter.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-[#64748B]">
                    {st?.allCompleted
                      ? 'Treasure Completed!'
                      : `${st?.completedStageCount ?? 0} / ${st?.totalStageCount ?? 5} stages completed`}
                  </p>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                    <div
                      style={{ width: `${pct}%` }}
                      className={`h-full rounded-full transition-all duration-300 ${
                        st?.allCompleted ? 'bg-[#F59E0B]' : 'bg-[#14B8A6]'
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
    </div>
  );
}
