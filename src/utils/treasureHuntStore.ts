import type { StudentState } from '../types/domain';
import type { TreasureHuntChapter, TreasureStageId } from '../data/treasureHuntData';

interface TreasurePersistState {
  /** chapterId -> unique completed puzzle IDs */
  completedPuzzlesByChapter: Record<string, string[]>;
  /** One-time reward ledger keys: `${chapterId}:${stageId}` or `${chapterId}:bonus` */
  awardedKeys: string[];
}

export interface StageEvaluation {
  stageId: TreasureStageId;
  completed: boolean;
  unlocked: boolean;
  detailLabel: string;
  doneCount: number;
  totalCount: number;
  points: number;
  awarded: boolean;
}

export interface ChapterTreasureStatus {
  chapterId: string;
  stages: StageEvaluation[];
  completedStageCount: number;
  totalStageCount: number;
  allCompleted: boolean;
  earnedPoints: number;
  totalPoints: number;
  bonusAwarded: boolean;
}

function storageKey(userId: string): string {
  return `brightpath_treasure_v1_${userId || 'guest'}`;
}

export function loadTreasureState(userId: string): TreasurePersistState {
  try {
    const raw = window.localStorage.getItem(storageKey(userId));
    if (!raw) return { completedPuzzlesByChapter: {}, awardedKeys: [] };
    const parsed = JSON.parse(raw) as Partial<TreasurePersistState>;
    return {
      completedPuzzlesByChapter:
        parsed.completedPuzzlesByChapter && typeof parsed.completedPuzzlesByChapter === 'object'
          ? parsed.completedPuzzlesByChapter
          : {},
      awardedKeys: Array.isArray(parsed.awardedKeys) ? parsed.awardedKeys : [],
    };
  } catch {
    return { completedPuzzlesByChapter: {}, awardedKeys: [] };
  }
}

function saveTreasureState(userId: string, state: TreasurePersistState): void {
  try {
    window.localStorage.setItem(storageKey(userId), JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

/** Records a completed puzzle for a chapter (idempotent — never duplicates). */
export function recordPuzzleCompletion(
  userId: string,
  chapterId: string,
  puzzleId: string
): void {
  if (!chapterId || !puzzleId) return;
  const state = loadTreasureState(userId);
  const existing = state.completedPuzzlesByChapter[chapterId] ?? [];
  if (existing.includes(puzzleId)) return;
  state.completedPuzzlesByChapter[chapterId] = [...existing, puzzleId];
  saveTreasureState(userId, state);
}

function checkStageLiveCompletion(
  stageId: TreasureStageId,
  chapter: TreasureHuntChapter,
  student: StudentState,
  persisted: TreasurePersistState
): { completed: boolean; doneCount: number; totalCount: number; detailLabel: string } {
  if (stageId === 'reading') {
    const done = student.completedChapterIds.includes(chapter.id);
    return {
      completed: done,
      doneCount: done ? 1 : 0,
      totalCount: 1,
      detailLabel: done ? 'Chapter read!' : 'Finish reading & tap Mark Complete',
    };
  }

  if (stageId === 'practice') {
    const doneSet = new Set<string>();
    for (const q of student.quizHistory) {
      if (q.resultType && q.resultType !== 'quiz') continue;
      const actId = q.details?.activityId || q.sourceId || '';
      if (chapter.practiceActivityIds.includes(actId)) {
        doneSet.add(actId);
      }
    }
    const total = Math.max(1, chapter.practiceActivityIds.length);
    const count = doneSet.size;
    return {
      completed: count >= total,
      doneCount: count,
      totalCount: total,
      detailLabel:
        count >= total
          ? `All ${total} practice activities done!`
          : `${count} / ${total} practice activities completed`,
    };
  }

  if (stageId === 'challenge') {
    const matched = student.quizHistory.some(
      (q) =>
        q.resultType === 'challenge' &&
        (q.details?.chapterId === chapter.id ||
          q.sourceId === chapter.id ||
          q.subjectId === chapter.subjectId ||
          q.sourceId === 'subject-challenge-duel')
    );
    return {
      completed: matched || student.challengesWon > 0,
      doneCount: matched || student.challengesWon > 0 ? 1 : 0,
      totalCount: 1,
      detailLabel:
        matched || student.challengesWon > 0
          ? 'Challenge duel completed!'
          : 'Win or finish a Challenge duel',
    };
  }

  if (stageId === 'exam') {
    const matched = student.quizHistory.some((q) => {
      if (q.resultType !== 'exam') return false;
      if (q.details?.chapterId === chapter.id || q.sourceId === chapter.id) return true;
      if (q.subjectId === chapter.subjectId) return true;
      const haystack = `${q.details?.chapterTitle ?? ''} ${q.details?.chapterContext ?? ''}`.toLowerCase();
      return chapter.examKeywords.some((kw) => haystack.includes(kw.toLowerCase()));
    });
    return {
      completed: matched,
      doneCount: matched ? 1 : 0,
      totalCount: 1,
      detailLabel: matched ? 'Exam completed!' : 'Finish a matching Exam paper',
    };
  }

  // stageId === 'puzzle'
  const completedPuzzles = persisted.completedPuzzlesByChapter[chapter.id] ?? [];
  const required = chapter.requiredPuzzleIds;
  const matchedCount = required.filter((id) => completedPuzzles.includes(id)).length;
  const total = Math.max(1, required.length);
  return {
    completed: matchedCount >= total,
    doneCount: matchedCount,
    totalCount: total,
    detailLabel:
      matchedCount >= total
        ? 'Image & Letter puzzles solved!'
        : `${matchedCount} / ${total} chapter puzzles solved`,
  };
}

/**
 * Evaluates live completion for a chapter and automatically awards one-time points
 * for any newly completed stage (or final chest bonus). Never awards twice.
 */
export function evaluateAndSyncChapterTreasure(
  userId: string,
  chapter: TreasureHuntChapter,
  student: StudentState
): {
  status: ChapterTreasureStatus;
  newlyAwardedPoints: number;
  newlyCompletedTitles: string[];
  bonusJustUnlocked: boolean;
} {
  const persisted = loadTreasureState(userId);
  const awardedSet = new Set(persisted.awardedKeys);
  let newlyAwardedPoints = 0;
  const newlyCompletedTitles: string[] = [];
  let bonusJustUnlocked = false;
  let dirty = false;

  const sortedStages = [...chapter.stages].sort((a, b) => a.order - b.order);
  const stageEvals: StageEvaluation[] = [];

  for (let i = 0; i < sortedStages.length; i += 1) {
    const st = sortedStages[i];
    const live = checkStageLiveCompletion(st.id, chapter, student, persisted);
    const prevAllDone = stageEvals.every((prev) => prev.completed);
    const unlocked = i === 0 || prevAllDone || live.completed;

    const rewardKey = `${chapter.id}:${st.id}`;
    if (live.completed && !awardedSet.has(rewardKey)) {
      awardedSet.add(rewardKey);
      newlyAwardedPoints += st.points;
      newlyCompletedTitles.push(st.title);
      dirty = true;
    }

    stageEvals.push({
      stageId: st.id,
      completed: live.completed,
      unlocked,
      detailLabel: live.detailLabel,
      doneCount: live.doneCount,
      totalCount: live.totalCount,
      points: st.points,
      awarded: awardedSet.has(rewardKey),
    });
  }

  const completedStageCount = stageEvals.filter((s) => s.completed).length;
  const allCompleted = completedStageCount === sortedStages.length;
  const bonusKey = `${chapter.id}:bonus`;

  if (allCompleted && !awardedSet.has(bonusKey)) {
    awardedSet.add(bonusKey);
    newlyAwardedPoints += chapter.completionBonusPoints;
    bonusJustUnlocked = true;
    dirty = true;
  }

  if (dirty) {
    saveTreasureState(userId, {
      completedPuzzlesByChapter: persisted.completedPuzzlesByChapter,
      awardedKeys: Array.from(awardedSet),
    });
  }

  const earnedPoints =
    stageEvals.reduce((sum, s) => sum + (s.awarded ? s.points : 0), 0) +
    (awardedSet.has(bonusKey) ? chapter.completionBonusPoints : 0);

  const totalPoints =
    sortedStages.reduce((sum, s) => sum + s.points, 0) + chapter.completionBonusPoints;

  return {
    status: {
      chapterId: chapter.id,
      stages: stageEvals,
      completedStageCount,
      totalStageCount: sortedStages.length,
      allCompleted,
      earnedPoints,
      totalPoints,
      bonusAwarded: awardedSet.has(bonusKey),
    },
    newlyAwardedPoints,
    newlyCompletedTitles,
    bonusJustUnlocked,
  };
}
