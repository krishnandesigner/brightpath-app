import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  SlidersHorizontal,
  Swords,
  Timer,
  Trophy,
  X,
  Zap,
} from 'lucide-react';
import type { AuthUser, PublishedChapterRecord } from '../services/apiClient';
import {
  CHALLENGE_CHAPTERS,
  CHALLENGE_QUESTION_POOL,
  type ChallengeQuestionItem,
} from '../data/challengeQuestionPool';
import type { TermLabel } from '../data/chapter1Activities';

interface ChallengeViewProps {
  activeUserId: string;
  studentName: string;
  studentClassLevel?: number;
  challengesWon: number;
  accounts: AuthUser[];
  extraDbChapters?: PublishedChapterRecord[];
  excludedBuiltInIds?: string[];
  onRefreshUsers: () => void;
  onBack: () => void;
  onWin: (winnerUserId?: string) => void;
}

function pickDuelQuestions(pool: ChallengeQuestionItem[], count: number): ChallengeQuestionItem[] {
  const copy = [...pool];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

function getDuelQuestionCount(poolLength: number): number {
  return Math.max(0, poolLength);
}

export function ChallengeView({
  activeUserId,
  studentName,
  studentClassLevel = 4,
  challengesWon,
  accounts,
  extraDbChapters = [],
  excludedBuiltInIds = [],
  onRefreshUsers,
  onBack,
  onWin,
}: ChallengeViewProps) {
  const normalizeSubjectTag = (name: string, slug?: string) => {
    if (slug === 'evs' || name.toLowerCase().includes('evs')) return 'EVS';
    return name;
  };

  const fullQuestionPool = useMemo<ChallengeQuestionItem[]>(() => {
    const ribbonMap: Record<string, TermLabel> = {
      'Ribbon 1': 'Ribbon Term 1',
      'Ribbon 2': 'Ribbon Term 2',
      'Ribbon 3': 'Ribbon Term 3',
    };
    const dbItems: ChallengeQuestionItem[] = [];
    for (const ch of extraDbChapters) {
      const subjTag = normalizeSubjectTag(ch.subjectName, ch.subjectSlug);
      for (const act of ch.activities ?? []) {
        for (const q of act.questions ?? []) {
          dbItems.push({
            id: q.id || `db-chq-${ch.id}-${dbItems.length}`,
            classLevel: Number(ch.classLevel),
            subject: subjTag,
            term: ch.ribbon
              ? (ribbonMap[ch.ribbon] ?? ch.ribbon)
              : ch.term?.trim() || undefined,
            termShort: ch.ribbon || ch.term,
            chapterId: ch.id,
            chapterTag: `Ch ${ch.chapterNumber}`,
            chapterTitle: ch.title,
            prompt: q.prompt,
            visualEmoji: ch.emoji || '📘',
            imageUrl: q.imageUrl,
            options: q.options,
            correctIndex: q.correctIndex,
            explanation: q.explanation || '',
          });
        }
      }
    }
    return [
      ...CHALLENGE_QUESTION_POOL.filter(
        (q) =>
          Number(q.classLevel) === Number(studentClassLevel) &&
          !excludedBuiltInIds.includes(q.chapterId)
      ),
      ...dbItems,
    ];
  }, [extraDbChapters, studentClassLevel, excludedBuiltInIds]);

  const allChallengeChapters = useMemo(() => {
    const ribbonMap: Record<string, TermLabel> = {
      'Ribbon 1': 'Ribbon Term 1',
      'Ribbon 2': 'Ribbon Term 2',
      'Ribbon 3': 'Ribbon Term 3',
    };
    const dbChaps = extraDbChapters
      .map((ch) => {
        const questionCount = (ch.activities ?? []).reduce(
          (sum, a) => sum + (a.questions?.length ?? 0),
          0
        );
        if (questionCount === 0) return null;
        return {
          id: ch.id,
          classLevel: Number(ch.classLevel),
          subject: normalizeSubjectTag(ch.subjectName, ch.subjectSlug),
          term: ch.ribbon
            ? (ribbonMap[ch.ribbon] ?? ch.ribbon)
            : ch.term?.trim() || undefined,
          termShort: ch.ribbon || ch.term,
          chapterTag: ch.kind === 'poem' ? 'Poem' : `Ch ${ch.chapterNumber}`,
          title: ch.title,
          emoji: ch.emoji || '🌱',
          questionCount,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    return [
      ...CHALLENGE_CHAPTERS.filter(
        (c) =>
          Number(c.classLevel) === Number(studentClassLevel) &&
          !excludedBuiltInIds.includes(c.id)
      ),
      ...dbChaps,
    ];
  }, [extraDbChapters, studentClassLevel, excludedBuiltInIds]);

  const allChallengeSubjects = useMemo(() => {
    const set = new Set<string>();
    for (const c of allChallengeChapters) {
      set.add(c.subject);
    }
    return Array.from(set);
  }, [allChallengeChapters]);
  useEffect(() => {
    onRefreshUsers();
  }, [onRefreshUsers]);

  const activeAccount = accounts.find((a) => a.id === activeUserId);
  const otherAccounts = accounts.filter((a) => a.id !== activeUserId);

  const player1Meta = {
    id: activeUserId,
    name: studentName,
    shortName: studentName.split(' ')[0] || studentName,
    avatar: activeAccount?.avatarEmoji ?? '🦄',
  };

  const [selectedOpponent, setSelectedOpponent] = useState<AuthUser | null>(
    () => otherAccounts[0] ?? null
  );

  const activeOpponent =
    selectedOpponent && otherAccounts.some((a) => a.id === selectedOpponent.id)
      ? selectedOpponent
      : otherAccounts[0] ?? null;

  const player2Meta = activeOpponent
    ? {
        id: activeOpponent.id,
        name: activeOpponent.fullName,
        shortName: activeOpponent.fullName.split(' ')[0] || activeOpponent.fullName,
        avatar: activeOpponent.avatarEmoji,
      }
    : null;

  const [stage, setStage] = useState<'lobby' | 'battle' | 'result'>('lobby');
  const [qIndex, setQIndex] = useState(0);
  const [myScore, setMyScore] = useState(0);
  const [oppScore, setOppScore] = useState(0);
  // 2-player turn state
  const [activeTurn, setActiveTurn] = useState<1 | 2>(1);
  const [p1Pick, setP1Pick] = useState<number | null>(null);
  const [p2Pick, setP2Pick] = useState<number | null>(null);
  const [pvpReveal, setPvpReveal] = useState(false);

  // Applied filter state — default to first subject (English) & first Ribbon (Ribbon Term 1)
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(['English']);
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>([]);

  // Slide-out right drawer state (draft selections + active Ribbon tab)
  const [filterOpen, setFilterOpen] = useState(false);
  const [draftSubjects, setDraftSubjects] = useState<string[]>(['English']);
  const [activeRibbonTab, setActiveRibbonTab] = useState<string>('');
  const [draftChapterIds, setDraftChapterIds] = useState<string[]>([]);

  const effectiveSelectedSubjects = useMemo(() => {
    const valid = selectedSubjects.filter((s) => allChallengeSubjects.includes(s));
    if (valid.length > 0) return valid;
    return allChallengeSubjects.length > 0 ? [allChallengeSubjects[0]] : [];
  }, [selectedSubjects, allChallengeSubjects]);

  const effectiveDraftSubjects = useMemo(
    () => draftSubjects.filter((s) => allChallengeSubjects.includes(s)),
    [draftSubjects, allChallengeSubjects]
  );

  const availableChallengeTerms = useMemo(() => {
    const matching = allChallengeChapters.filter(
      (c) =>
        effectiveDraftSubjects.length === 0 ||
        effectiveDraftSubjects.includes(c.subject)
    );
    return Array.from(
      new Set(
        matching
          .map((c) => c.term?.trim())
          .filter((t): t is string => Boolean(t))
      )
    ).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  }, [allChallengeChapters, effectiveDraftSubjects]);

  const effectiveRibbonTab =
    availableChallengeTerms.length > 0 &&
    availableChallengeTerms.includes(activeRibbonTab)
      ? activeRibbonTab
      : (availableChallengeTerms[0] ?? '');

  const filteredPool = useMemo(() => {
    return fullQuestionPool.filter((q) => {
      const subjectOk =
        effectiveSelectedSubjects.length === 0 ||
        effectiveSelectedSubjects.includes(q.subject);
      if (selectedChapterIds.length === 0) {
        if (
          effectiveSelectedSubjects.length === 1 &&
          effectiveSelectedSubjects[0] === 'English' &&
          allChallengeChapters.some(
            (c) => c.subject === 'English' && c.term === 'Ribbon Term 1'
          )
        ) {
          return subjectOk && q.term === 'Ribbon Term 1';
        }
        return subjectOk;
      }
      return subjectOk && selectedChapterIds.includes(q.chapterId);
    });
  }, [fullQuestionPool, effectiveSelectedSubjects, selectedChapterIds, allChallengeChapters]);

  const draftPoolCount = useMemo(() => {
    if (draftChapterIds.length === 0) return 0;
    return fullQuestionPool.filter((q) => {
      const subjectOk =
        draftSubjects.length === 0 || draftSubjects.includes(q.subject);
      return subjectOk && draftChapterIds.includes(q.chapterId);
    }).length;
  }, [fullQuestionPool, draftSubjects, draftChapterIds]);

  const duelCount = useMemo(
    () => getDuelQuestionCount(filteredPool.length),
    [filteredPool.length]
  );

  const draftDuelCount = useMemo(
    () => getDuelQuestionCount(draftPoolCount),
    [draftPoolCount]
  );

  const [duelQuestions, setDuelQuestions] = useState<ChallengeQuestionItem[]>(() => {
    const initialPool = fullQuestionPool.filter(
      (q) => q.subject === 'English' && q.term === 'Ribbon Term 1'
    );
    return pickDuelQuestions(initialPool, initialPool.length);
  });

  const currentQ = duelQuestions[qIndex];

  const activeFilterCount = selectedChapterIds.length;

  const filterSummaryText = useMemo(() => {
    if (selectedChapterIds.length === 0) {
      if (effectiveSelectedSubjects.length === 0) return 'No chapters available';
      if (
        effectiveSelectedSubjects.length === 1 &&
        effectiveSelectedSubjects[0] === 'English' &&
        allChallengeChapters.some(
          (c) => c.subject === 'English' && c.term === 'Ribbon Term 1'
        )
      ) {
        return 'Ribbon 1 · All chapters';
      }
      return `${effectiveSelectedSubjects.join(', ')} · All chapters`;
    }
    const chosenTerms = Array.from(
      new Set(
        allChallengeChapters.filter((c) => selectedChapterIds.includes(c.id)).map(
          (c) => c.termShort
        )
      )
    );
    return `${chosenTerms.join(', ')} · ${selectedChapterIds.length} ch. selected`;
  }, [allChallengeChapters, selectedChapterIds, effectiveSelectedSubjects]);

  const openFilterDrawer = () => {
    setDraftSubjects(effectiveSelectedSubjects);
    setDraftChapterIds(selectedChapterIds);
    if (selectedChapterIds.length > 0) {
      const firstSelected = allChallengeChapters.find((c) =>
        selectedChapterIds.includes(c.id)
      );
      setActiveRibbonTab(firstSelected?.term ?? '');
    } else {
      setActiveRibbonTab('');
    }
    setFilterOpen(true);
  };

  const toggleDraftSubject = (subj: string) => {
    setDraftSubjects((prev) =>
      prev.includes(subj) ? prev.filter((s) => s !== subj) : [...prev, subj]
    );
  };

  const toggleDraftChapter = (chapterId: string) => {
    setDraftChapterIds((prev) =>
      prev.includes(chapterId)
        ? prev.filter((id) => id !== chapterId)
        : [...prev, chapterId]
    );
  };

  const clearDraftFilters = () => {
    setDraftSubjects(allChallengeSubjects[0] ? [allChallengeSubjects[0]] : []);
    setActiveRibbonTab('');
    setDraftChapterIds([]);
  };

  const applyFilters = () => {
    setSelectedSubjects(draftSubjects);
    setSelectedChapterIds(draftChapterIds);

    const nextPool = fullQuestionPool.filter((q) => {
      const subjectOk =
        draftSubjects.length === 0 || draftSubjects.includes(q.subject);
      return subjectOk && draftChapterIds.includes(q.chapterId);
    });

    if (nextPool.length > 0) {
      const nextCount = getDuelQuestionCount(nextPool.length);
      setDuelQuestions(pickDuelQuestions(nextPool, nextCount));
      setQIndex(0);
      setMyScore(0);
      setOppScore(0);
      setActiveTurn(1);
      setP1Pick(null);
      setP2Pick(null);
      setPvpReveal(false);
    }
    setFilterOpen(false);
  };

  const visibleDraftChapters = allChallengeChapters.filter((c) => {
    const subjectOk =
      effectiveDraftSubjects.length === 0 || effectiveDraftSubjects.includes(c.subject);
    if (!subjectOk) return false;
    if (availableChallengeTerms.length > 0 && c.term?.trim()) {
      return c.term.trim() === effectiveRibbonTab;
    }
    return true;
  });

  const startPvpDuel = (opp: AuthUser) => {
    const pool = filteredPool.length > 0 ? filteredPool : fullQuestionPool;
    const count = getDuelQuestionCount(pool.length);
    setDuelQuestions(pickDuelQuestions(pool, count));
    setSelectedOpponent(opp);
    setQIndex(0);
    setMyScore(0);
    setOppScore(0);
    setActiveTurn(1);
    setP1Pick(null);
    setP2Pick(null);
    setPvpReveal(false);
    setStage('battle');
  };

  const handleAnswer = (idx: number) => {
    if (!currentQ || !player2Meta || pvpReveal) return;

    if (activeTurn === 1) {
      if (p1Pick !== null) return;
      setP1Pick(idx);
      window.setTimeout(() => {
        setActiveTurn(2);
      }, 350);
      return;
    }

    if (p2Pick !== null || p1Pick === null) return;
    setP2Pick(idx);
    setPvpReveal(true);

    const nextMy = p1Pick === currentQ.correctIndex ? myScore + 1 : myScore;
    const nextOpp = idx === currentQ.correctIndex ? oppScore + 1 : oppScore;
    setMyScore(nextMy);
    setOppScore(nextOpp);

    window.setTimeout(() => {
      if (qIndex + 1 >= duelQuestions.length) {
        if (nextMy > nextOpp) {
          onWin(player1Meta.id);
        } else if (nextOpp > nextMy) {
          onWin(player2Meta.id);
        } else {
          onWin(player1Meta.id);
          onWin(player2Meta.id);
        }
        setStage('result');
      } else {
        setQIndex((i) => i + 1);
        setActiveTurn(1);
        setP1Pick(null);
        setP2Pick(null);
        setPvpReveal(false);
      }
    }, 1150);
  };

  const filterDrawer = filterOpen ? (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close filter drawer"
        onClick={() => setFilterOpen(false)}
        className="absolute inset-0 bg-[#1F2937]/30 backdrop-blur-[1px]"
      />

      {/* Right Slide-Out Drawer */}
      <aside className="relative z-10 flex h-full w-full max-w-[340px] flex-col bg-white shadow-2xl animate-slide-in-right">
        <div className="flex items-center justify-between border-b border-[#EEF2F6] px-5 pt-safe pb-3.5 sm:pt-5">
          <div>
            <h2 className="font-display text-base font-extrabold text-[#1F2937]">
              Filter Challenge
            </h2>
            <p className="text-[11px] font-medium text-[#6B7280]">
              Pick subjects, Ribbon terms & chapters
            </p>
          </div>
          <button
            type="button"
            onClick={() => setFilterOpen(false)}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5F7FA] text-[#4B5563] hover:bg-[#E8EEF5]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {/* Subject Tags */}
          <div>
            <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
              Subject
            </p>
            <div className="flex flex-wrap gap-2">
              {allChallengeSubjects.map((subj) => {
                const active = draftSubjects.includes(subj);
                const hasQuestions = fullQuestionPool.some(
                  (q) => q.subject === subj
                );
                return (
                  <button
                    key={subj}
                    type="button"
                    onClick={() => toggleDraftSubject(subj)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      active
                        ? 'bg-[#3B7FA6] text-white shadow-sm'
                        : 'bg-[#F5F7FA] text-[#4B5563] hover:bg-[#E8EEF5]'
                    }`}
                  >
                    {active && <Check className="h-3.5 w-3.5" />}
                    {subj}
                    {!hasQuestions && (
                      <span
                        className={`text-[9px] font-semibold ${
                          active ? 'text-white/80' : 'text-[#8B98A9]'
                        }`}
                      >
                        (Soon)
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            {draftPoolCount === 0 && (
              <p className="mt-2 rounded-xl bg-[#FEF9E6] px-3 py-2 text-[11px] font-semibold text-[#9A884A]">
                Questions for this subject selection will appear once uploaded.
              </p>
            )}
          </div>

          {/* Term / Ribbon Tabs (only terms/ribbons present for this class & subject) */}
          {availableChallengeTerms.length > 0 && (
          <div>
            <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
              Term / Ribbon
            </p>
            <div className="flex flex-wrap gap-2">
              {availableChallengeTerms.map((term) => {
                const isTabActive = effectiveRibbonTab === term;
                const short = term.replace('Ribbon Term ', 'Ribbon ');
                const countInTerm = allChallengeChapters.filter(
                  (c) => c.term?.trim() === term && draftChapterIds.includes(c.id)
                ).length;
                return (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setActiveRibbonTab(term)}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      isTabActive
                        ? 'bg-[#4E8A6E] text-white shadow-sm'
                        : 'bg-[#EEF6F1] text-[#4E8A6E] hover:bg-[#DFEEE5]'
                    }`}
                  >
                    {short}
                    {countInTerm > 0 && (
                      <span
                        className={`flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[10px] font-extrabold ${
                          isTabActive
                            ? 'bg-white text-[#4E8A6E]'
                            : 'bg-[#4E8A6E] text-white'
                        }`}
                      >
                        {countInTerm}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <p className="mt-1.5 text-[11px] text-[#8B98A9]">
              Tap a tab to view its chapters. Selections stay saved across all tabs.
            </p>
          </div>
          )}

          {/* Chapter Tags */}
          <div>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                Chapters & Poems
              </p>
              {visibleDraftChapters.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    const visibleIds = visibleDraftChapters.map((c) => c.id);
                    const allSelected = visibleIds.every((id) =>
                      draftChapterIds.includes(id)
                    );
                    if (allSelected) {
                      setDraftChapterIds((prev) =>
                        prev.filter((id) => !visibleIds.includes(id))
                      );
                    } else {
                      setDraftChapterIds((prev) =>
                        Array.from(new Set([...prev, ...visibleIds]))
                      );
                    }
                  }}
                  className="text-[11px] font-bold text-[#3B7FA6]"
                >
                  {visibleDraftChapters.every((c) =>
                    draftChapterIds.includes(c.id)
                  )
                    ? 'Clear All'
                    : 'Select All'}
                </button>
              )}
            </div>

            <div className="space-y-2">
              {visibleDraftChapters.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#DCE3EC] bg-[#FAFBFD] px-4 py-5 text-center text-xs font-medium text-[#8B98A9]">
                  No chapters added for this subject yet.
                </div>
              ) : (
                visibleDraftChapters.map((ch) => {
                const active = draftChapterIds.includes(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => toggleDraftChapter(ch.id)}
                    className={`flex w-full items-center justify-between gap-2 rounded-2xl border px-3 py-2.5 text-left transition ${
                      active
                        ? 'border-[#3B7FA6] bg-[#E9F3FA] text-[#1F2937]'
                        : 'border-[#EEF2F6] bg-[#FAFBFD] text-[#374151] hover:bg-[#F3F6FA]'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="text-lg">{ch.emoji}</span>
                      <div className="min-w-0">
                        <p className="truncate font-display text-xs font-extrabold">
                          {ch.title}
                        </p>
                        <p className="text-[10px] font-bold text-[#6B7280]">
                          {ch.termShort} · {ch.chapterTag} · {ch.questionCount} Qs
                        </p>
                      </div>
                    </div>
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
                        active
                          ? 'border-[#3B7FA6] bg-[#3B7FA6] text-white'
                          : 'border-[#CBD5E1] bg-white'
                      }`}
                    >
                      {active && <Check className="h-3 w-3" />}
                    </span>
                  </button>
                );
              }))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#EEF2F6] bg-white px-5 pt-3 pb-safe">
          {draftChapterIds.length > 0 && (
            <div className="mb-2 flex gap-1.5 overflow-x-auto pb-1 no-scrollbar">
              {draftChapterIds.map((id) => {
                const meta = allChallengeChapters.find((c) => c.id === id);
                if (!meta) return null;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => toggleDraftChapter(id)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#E9F3FA] px-2.5 py-1 text-[10px] font-bold text-[#3B7FA6] hover:bg-[#D8EBF7]"
                  >
                    {meta.termShort.replace('Ribbon ', 'R')} · {meta.chapterTag}
                    <X className="h-3 w-3" />
                  </button>
                );
              })}
            </div>
          )}

          {draftChapterIds.length === 0 ? (
            <p className="mb-2.5 text-center text-xs font-bold text-[#D44F47]">
              Please select at least one chapter
            </p>
          ) : (
            <p className="mb-2.5 text-center text-xs font-bold text-[#4B5563]">
              {draftDuelCount} Q duel · {draftPoolCount} available in selected chapters
            </p>
          )}
          <div className="flex gap-2">
            <button
              type="button"
              onClick={clearDraftFilters}
              className="rounded-xl bg-[#F5F7FA] px-4 py-3 text-xs font-bold text-[#4B5563] hover:bg-[#E8EEF5]"
            >
              Clear
            </button>
            <button
              type="button"
              disabled={draftPoolCount === 0 || draftChapterIds.length === 0}
              onClick={applyFilters}
              className="flex-1 rounded-xl bg-[#3B8A84] py-3 font-display text-xs font-extrabold text-white transition hover:bg-[#30746F] disabled:opacity-40"
            >
              {stage === 'battle' ? 'Apply & Restart Duel' : 'Apply Filter'}
            </button>
          </div>
        </div>
      </aside>
    </div>
  ) : null;

  if (stage === 'lobby') {
    return (
      <>
        <div className="mx-auto w-full max-w-2xl px-5 pt-safe pb-28 sm:px-6 md:pt-8 animate-fade-up">
          <div className="flex items-center justify-between gap-2 py-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onBack}
                aria-label="Back to dashboard"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FA] text-[#374151] hover:bg-[#E8EEF5]"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div>
                <h1 className="font-display text-xl font-extrabold text-[#1F2937]">
                  Subject Challenge
                </h1>
                <p className="text-xs font-medium text-[#6B7280]">
                  Friendly {duelCount}-question duels · {challengesWon} won so far
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={openFilterDrawer}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#EEF6F1] px-3.5 py-2 text-xs font-extrabold text-[#4E8A6E] transition hover:bg-[#DFEEE5]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filter
              {activeFilterCount > 0 && (
                <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#4E8A6E] px-1 text-[10px] text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          {/* Active Filter Tags Preview */}
          <div className="mt-1 flex flex-wrap items-center gap-1.5">
            {(selectedSubjects.length > 0 ? selectedSubjects : ['All Subjects']).map(
              (subj) => (
                <span
                  key={subj}
                  className="rounded-full bg-[#E9F3FA] px-3 py-1 text-[11px] font-bold text-[#3B7FA6]"
                >
                  {subj}
                </span>
              )
            )}
            <button
              type="button"
              onClick={openFilterDrawer}
              className="rounded-full bg-[#F5F7FA] px-3 py-1 text-[11px] font-bold text-[#4B5563] hover:bg-[#E8EEF5]"
            >
              {filterSummaryText} ({filteredPool.length} Qs)
            </button>
          </div>

          <div className="mt-3 rounded-[26px] border border-[#D2EBE8] bg-[#E9F5F4] p-5 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#3B8A84] shadow-sm">
              <Swords className="h-7 w-7" />
            </div>
            <h2 className="mt-3 font-display text-lg font-extrabold text-[#1F2937]">
              Challenge Created Users
            </h2>
            <p className="mt-1 text-xs font-medium text-[#526B69]">
              Only registered users can challenge each other. Answers stay hidden until both players pick!
            </p>
          </div>

          <p className="mt-5 mb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
            Registered Users ({accounts.length})
          </p>

          {accounts.length === 0 ? (
            <div className="rounded-[22px] border border-dashed border-[#DCE3EC] bg-[#FAFBFD] p-6 text-center">
              <p className="font-display text-sm font-bold text-[#374151]">
                No approved students found yet
              </p>
              <p className="mt-1 text-xs text-[#6B7280]">
                Approved and active students created or approved by the Admin appear here
                automatically from the central database.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {accounts.map((usr) => {
                const isMe = usr.id === activeUserId;
                return (
                  <div
                    key={usr.id}
                    className={`flex items-center justify-between rounded-2xl border p-4 shadow-[0_2px_12px_rgba(31,41,55,0.03)] ${
                      isMe
                        ? 'border-[#D1E6F3] bg-[#F4F9FD]'
                        : 'border-[#EEF2F6] bg-white'
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F5F7FA] text-2xl">
                        {usr.avatarEmoji}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-extrabold text-[#1F2937]">
                          {usr.fullName}
                        </p>
                        <p className="text-xs font-medium text-[#6B7280]">
                          Class {usr.classLevel} ICSE · {isMe ? challengesWon : usr.challengesWon} won
                        </p>
                      </div>
                    </div>
                    {isMe ? (
                      <span className="shrink-0 rounded-full bg-[#E9F3FA] px-3 py-1 text-[11px] font-extrabold text-[#3B7FA6]">
                        You
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => startPvpDuel(usr)}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#3B8A84] px-4 py-2 text-xs font-extrabold text-white transition hover:bg-[#30746F] active:scale-95"
                      >
                        <Zap className="h-3.5 w-3.5" />
                        Challenge
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          <div className="mt-4 rounded-2xl border border-dashed border-[#CBD5E1] bg-[#FAFBFD] p-3.5 text-[11.5px] leading-relaxed text-[#4B5563]">
            Showing only <strong>approved &amp; active students</strong> loaded directly from
            the central BrightPath database. Pending or rejected accounts cannot appear here.
          </div>
        </div>
        {filterDrawer}
      </>
    );
  }

  if (stage === 'result') {
    const p2Name = player2Meta?.name ?? 'Opponent';
    const p2Short = player2Meta?.shortName ?? 'Opponent';
    const resultHeading =
      myScore > oppScore
        ? `${player1Meta.shortName} Wins! +45 XP`
        : oppScore > myScore
          ? `${p2Short} Wins! +45 XP`
          : 'Awesome Tie! Both +45 XP';
    return (
      <>
        <div className="mx-auto flex w-full max-w-md flex-col items-center px-6 pt-safe pb-28 text-center md:pt-12 animate-pop-in">
          <div className="mt-10 flex h-24 w-24 items-center justify-center rounded-full bg-[#FDF7E3] text-[#C59227]">
            <Trophy className="h-12 w-12" />
          </div>
          <h1 className="mt-5 font-display text-2xl font-extrabold text-[#1F2937]">
            {resultHeading}
          </h1>
          <p className="mt-1 text-xs font-bold text-[#6B7280]">
            {filterSummaryText}
          </p>

          <div className="mt-6 grid w-full grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#EEF5EC] p-4">
              <p className="text-xs font-bold text-[#5B8E44]">
                {player1Meta.avatar} {studentName}
              </p>
              <p className="mt-1 font-display text-3xl font-extrabold text-[#2F4F20]">
                {myScore}
              </p>
            </div>
            <div className="rounded-2xl bg-[#F1EFFA] p-4">
              <p className="text-xs font-bold text-[#695FB8]">
                {player2Meta?.avatar} {p2Name}
              </p>
              <p className="mt-1 font-display text-3xl font-extrabold text-[#3D3578]">
                {oppScore}
              </p>
            </div>
          </div>

          {activeOpponent && (
            <button
              type="button"
              onClick={() => startPvpDuel(activeOpponent)}
              className="mt-6 w-full rounded-2xl bg-[#3B8A84] py-3.5 text-sm font-extrabold text-white transition hover:bg-[#30746F]"
            >
              Rematch {p2Short}
            </button>
          )}
          <button
            type="button"
            onClick={openFilterDrawer}
            className="mt-2.5 w-full rounded-2xl bg-[#EEF6F1] py-3 text-sm font-bold text-[#4E8A6E]"
          >
            Change Chapters / Filter
          </button>
          <button
            type="button"
            onClick={onBack}
            className="mt-2.5 w-full rounded-2xl bg-[#F5F7FA] py-3.5 text-sm font-bold text-[#4B5563]"
          >
            Back to Dashboard
          </button>
        </div>
        {filterDrawer}
      </>
    );
  }

  return (
    <>
      <div className="mx-auto w-full max-w-xl px-5 pt-safe pb-28 sm:px-6 md:pt-8 animate-fade-up">
        {/* Top Bar: Back + Question Chapter Tag + Right Slide Filter */}
        <div className="flex items-center justify-between gap-2 py-2.5">
          <button
            type="button"
            onClick={() => setStage('lobby')}
            aria-label="Back to challenge lobby"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F7FA] text-[#374151] transition hover:bg-[#E8EEF5]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          {currentQ && (
            <span className="truncate rounded-full bg-[#EEF6F1] px-3 py-1 text-[11px] font-extrabold text-[#4E8A6E]">
              {currentQ.subject} · {currentQ.termShort} · {currentQ.chapterTag}
            </span>
          )}

          <button
            type="button"
            onClick={openFilterDrawer}
            aria-label="Filter Ribbon and chapters"
            className="inline-flex h-9 shrink-0 items-center gap-1 rounded-full bg-[#F5F7FA] px-3 text-xs font-extrabold text-[#374151] transition hover:bg-[#E8EEF5]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            {activeFilterCount > 0 ? activeFilterCount : 'Filter'}
          </button>
        </div>

        {/* Live Scoreboard */}
        <div className="mt-1 flex items-center justify-between rounded-2xl bg-[#F5F7FA] p-3.5">
          <div
            className={`rounded-xl px-2.5 py-1 text-left transition ${
              activeTurn === 1 && !pvpReveal
                ? 'bg-[#EEF5EC] ring-2 ring-[#4E8A6E]'
                : ''
            }`}
          >
            <p className="text-[11px] font-bold text-[#6B7280]">
              {player1Meta.avatar} {player1Meta.shortName}
            </p>
            <p className="font-display text-2xl font-extrabold text-[#3B8A84]">
              {myScore}
            </p>
          </div>

          <div className="flex flex-col items-center">
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#4B5563] shadow-sm">
              <Timer className="h-3.5 w-3.5 text-[#E88B5A]" /> Q{qIndex + 1}/
              {duelQuestions.length}
            </span>
          </div>

          <div
            className={`rounded-xl px-2.5 py-1 text-right transition ${
              activeTurn === 2 && !pvpReveal
                ? 'bg-[#F1EFFA] ring-2 ring-[#695FB8]'
                : ''
            }`}
          >
            <p className="text-[11px] font-bold text-[#6B7280]">
              {player2Meta?.shortName} {player2Meta?.avatar}
            </p>
            <p className="font-display text-2xl font-extrabold text-[#695FB8]">
              {oppScore}
            </p>
          </div>
        </div>

        {/* 2-Player Turn Banner */}
        {!pvpReveal && player2Meta && (
          <div
            className={`mt-2.5 rounded-xl px-3 py-2 text-center text-xs font-extrabold ${
              activeTurn === 1
                ? 'bg-[#EEF5EC] text-[#2E6B47]'
                : 'bg-[#F1EFFA] text-[#4C4296]'
            }`}
          >
            {activeTurn === 1
              ? `${player1Meta.avatar} ${player1Meta.name}’s Turn — pick your answer!`
              : `${player2Meta.avatar} ${player2Meta.name}’s Turn — pick your answer! (${player1Meta.shortName} locked in)`}
          </div>
        )}

        {currentQ && (
          <>
            <div className="mt-6 text-center">
              <p className="mb-2 text-[11px] font-extrabold uppercase tracking-wide text-[#3B7FA6]">
                {currentQ.chapterTitle}
              </p>
              {currentQ.imageUrl ? (
                <div className="mx-auto mb-3 flex max-w-[240px] justify-center overflow-hidden rounded-2xl bg-[#FAF6F0] p-1.5 shadow-sm">
                  <img
                    src={currentQ.imageUrl}
                    alt={currentQ.prompt}
                    className="h-auto max-h-[200px] w-auto max-w-full rounded-xl object-contain"
                  />
                </div>
              ) : (
                <div className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-3xl bg-[#E9F5F4] text-4xl">
                  {currentQ.visualEmoji}
                </div>
              )}
              <h2 className="font-display text-xl font-extrabold text-[#1F2937]">
                {currentQ.prompt}
              </h2>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {currentQ.options.map((opt, idx) => {
                let cls = 'bg-[#3B7FA6] text-white hover:bg-[#316B8C]';
                const isDisabled = pvpReveal || (activeTurn === 1 && p1Pick !== null);

                if (pvpReveal) {
                  if (idx === currentQ.correctIndex) {
                    cls = 'bg-[#73A557] text-white';
                  } else if (idx === p1Pick || idx === p2Pick) {
                    cls = 'bg-[#D44F47] text-white';
                  } else {
                    cls = 'bg-[#E5EBF1] text-[#8B98A9]';
                  }
                }

                const pickedBadges =
                  pvpReveal && player2Meta
                    ? [
                        idx === p1Pick ? player1Meta.avatar : '',
                        idx === p2Pick ? player2Meta.avatar : '',
                      ].filter(Boolean)
                    : [];

                return (
                  <button
                    key={`${currentQ.id}-${idx}`}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => handleAnswer(idx)}
                    className={`min-h-[58px] rounded-2xl px-4 py-3 font-display text-[15px] font-extrabold transition active:scale-95 ${cls}`}
                  >
                    <span>{opt}</span>
                    {pickedBadges.length > 0 && (
                      <span className="ml-2 text-sm">{pickedBadges.join(' ')}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>
      {filterDrawer}
    </>
  );
}
