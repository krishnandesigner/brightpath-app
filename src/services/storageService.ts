import { APP_CONFIG, type ClassLevel } from '../config/appConfig';
import type { StudentNote, StudentState, SubjectId } from '../types/domain';

const ACTIVE_USER_KEY = 'brightpath_active_user_id_v1';

function storageKeyForUser(userId: string): string {
  return `brightpath_icse_student_state_v4_${userId}`;
}

function getUserMeta(userId: string) {
  return {
    id: userId,
    name: APP_CONFIG.defaultStudent.name,
    shortName: 'Student',
    avatar: '🦄',
    classLevel: 4 as ClassLevel,
  };
}

export function createInitialStudentState(
  name = 'Student',
  classLevel: ClassLevel = 4
): StudentState {
  return {
    name,
    classLevel,
    streak: 0,
    points: 0,
    completedChapterIds: [],
    quizHistory: [],
    joinedCompetitionIds: [],
    challengesWon: 0,
    notes: [],
    weeklyMinutes: [0, 0, 0, 0, 0, 0, 0],
    subjectMastery: {
      english: 0,
      hindi: 0,
      malayalam: 0,
      evs: 0,
      maths: 0,
      science: 0,
      social: 0,
      computer: 0,
      gk: 0,
    },
  };
}

function createDefaultState(userId: string, fallbackName?: string, fallbackClass?: ClassLevel): StudentState {
  const meta = getUserMeta(userId);
  return createInitialStudentState(fallbackName ?? meta.name, fallbackClass ?? meta.classLevel);
}

export function loadActiveUserId(): string {
  try {
    return localStorage.getItem(ACTIVE_USER_KEY) || '';
  } catch {
    return '';
  }
}

export function setActiveUserId(userId: string): void {
  try {
    localStorage.setItem(ACTIVE_USER_KEY, userId);
  } catch {
    // Ignore storage errors
  }
}

export function loadStudentStateForUser(
  userId: string,
  fallbackName?: string,
  fallbackClass?: ClassLevel
): StudentState {
  const fallback = createDefaultState(userId, fallbackName, fallbackClass);
  try {
    const key = storageKeyForUser(userId);
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<StudentState>;
    return {
      ...fallback,
      ...parsed,
      name: parsed.name ?? fallback.name,
      subjectMastery: {
        ...fallback.subjectMastery,
        ...(parsed.subjectMastery ?? {}),
      },
    };
  } catch {
    return fallback;
  }
}

export function saveStudentStateForUser(userId: string, state: StudentState): void {
  try {
    localStorage.setItem(storageKeyForUser(userId), JSON.stringify(state));
  } catch {
    // Ignore storage quota errors in private browsing mode
  }
}

export function updateClassLevel(
  state: StudentState,
  classLevel: ClassLevel,
  userId: string
): StudentState {
  const next = { ...state, classLevel };
  saveStudentStateForUser(userId, next);
  return next;
}

export function markChapterCompleted(
  state: StudentState,
  chapterId: string,
  subjectId: SubjectId,
  xpReward: number,
  userId: string
): StudentState {
  if (state.completedChapterIds.includes(chapterId)) return state;
  const next: StudentState = {
    ...state,
    points: state.points + xpReward,
    completedChapterIds: [...state.completedChapterIds, chapterId],
    subjectMastery: {
      ...state.subjectMastery,
      [subjectId]: Math.min(100, (state.subjectMastery[subjectId] ?? 0) + 6),
    },
  };
  saveStudentStateForUser(userId, next);
  return next;
}

export function recordQuizResult(
  state: StudentState,
  subjectId: SubjectId,
  score: number,
  total: number,
  xpEarned: number,
  userId: string
): StudentState {
  const next: StudentState = {
    ...state,
    points: state.points + xpEarned,
    quizHistory: [
      {
        id: `qh-${Date.now()}`,
        subjectId,
        score,
        total,
        date: 'Just now',
      },
      ...state.quizHistory.slice(0, 14),
    ],
    subjectMastery: {
      ...state.subjectMastery,
      [subjectId]: Math.min(100, (state.subjectMastery[subjectId] ?? 0) + Math.round((score / total) * 8)),
    },
  };
  saveStudentStateForUser(userId, next);
  return next;
}

export function toggleCompetitionJoin(
  state: StudentState,
  competitionId: string,
  userId: string
): StudentState {
  const exists = state.joinedCompetitionIds.includes(competitionId);
  const next: StudentState = {
    ...state,
    points: exists ? state.points : state.points + 15,
    joinedCompetitionIds: exists
      ? state.joinedCompetitionIds.filter((id) => id !== competitionId)
      : [...state.joinedCompetitionIds, competitionId],
  };
  saveStudentStateForUser(userId, next);
  return next;
}

export function addStudentNote(
  state: StudentState,
  chapterId: string,
  chapterTitle: string,
  content: string,
  userId: string
): StudentState {
  const note: StudentNote = {
    id: `note-${Date.now()}`,
    chapterId,
    chapterTitle,
    content: content.trim(),
    updatedAt: 'Just now',
  };
  const next: StudentState = {
    ...state,
    notes: [note, ...state.notes],
  };
  saveStudentStateForUser(userId, next);
  return next;
}

export function deleteStudentNote(
  state: StudentState,
  noteId: string,
  userId: string
): StudentState {
  const next: StudentState = {
    ...state,
    notes: state.notes.filter((n) => n.id !== noteId),
  };
  saveStudentStateForUser(userId, next);
  return next;
}

export function recordChallengeWinForUser(userId: string): StudentState {
  const current = loadStudentStateForUser(userId);
  const next: StudentState = {
    ...current,
    challengesWon: current.challengesWon + 1,
    points: current.points + 45,
  };
  saveStudentStateForUser(userId, next);
  return next;
}
