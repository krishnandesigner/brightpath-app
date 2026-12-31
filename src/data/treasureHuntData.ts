import type { ClassLevel } from '../config/appConfig';
import type { ModuleKey, SubjectId, TermLabel } from '../types/domain';

export type TreasureStageId = 'reading' | 'practice' | 'challenge' | 'exam' | 'puzzle';

export type TreasureSubject = 'english' | 'hindi' | 'malayalam' | 'evs' | 'computer';

export interface TreasureStageDef {
  id: TreasureStageId;
  order: number;
  title: string;
  subtitle: string;
  actionLabel: string;
  emoji: string;
  points: number;
  targetModule: ModuleKey;
  /** Opens Learn directly on this chapter when supported */
  openChapterInTarget?: boolean;
  bgColor: string;
  accentColor: string;
}

export interface TreasureHuntChapter {
  id: string;
  subject: TreasureSubject;
  subjectId: SubjectId;
  term?: TermLabel;
  classLevel: ClassLevel;
  chapterNumber: number;
  subjectLabel: string;
  title: string;
  subtitle: string;
  emoji: string;
  bgColor: string;
  accentColor: string;
  /** Bonus points awarded once when all stages are completed */
  completionBonusPoints: number;
  /** Actual activity IDs from the chapter's Practice module */
  practiceActivityIds: string[];
  /** Keywords to link real completed Exam papers for this chapter/subject */
  examKeywords: string[];
  /** Puzzle IDs that count toward completing the chapter's Puzzle stage */
  requiredPuzzleIds: string[];
  /** Flexible stage list — more stages/rewards can be added in the future */
  stages: TreasureStageDef[];
}

export const DEFAULT_TREASURE_STAGES: TreasureStageDef[] = [
  {
    id: 'reading',
    order: 1,
    title: 'Chapter Reading',
    subtitle: 'Finish reading all pages of the chapter in Learn',
    actionLabel: 'Read Chapter',
    emoji: '📖',
    points: 25,
    targetModule: 'learn',
    openChapterInTarget: true,
    bgColor: '#EDE9FE',
    accentColor: '#5B21B6',
  },
  {
    id: 'practice',
    order: 2,
    title: 'Practice',
    subtitle: 'Complete the chapter practice activities',
    actionLabel: 'Open Practice',
    emoji: '✅',
    points: 30,
    targetModule: 'practice',
    bgColor: '#DCFCE7',
    accentColor: '#166534',
  },
  {
    id: 'challenge',
    order: 3,
    title: 'Challenge',
    subtitle: 'Complete a fun duel in Challenge',
    actionLabel: 'Play Challenge',
    emoji: '⚔️',
    points: 35,
    targetModule: 'challenge',
    bgColor: '#FFE4E6',
    accentColor: '#9F1239',
  },
  {
    id: 'exam',
    order: 4,
    title: 'Exam',
    subtitle: 'Complete the matching exam paper',
    actionLabel: 'Open Exam',
    emoji: '🏆',
    points: 40,
    targetModule: 'competition',
    bgColor: '#FEF3C7',
    accentColor: '#92400E',
  },
  {
    id: 'puzzle',
    order: 5,
    title: 'Puzzle',
    subtitle: 'Solve the chapter Image Puzzle & Letter Puzzle',
    actionLabel: 'Play Puzzle',
    emoji: '🧩',
    points: 30,
    targetModule: 'puzzle',
    bgColor: '#DBEAFE',
    accentColor: '#1E40AF',
  },
];

/**
 * Extensible Treasure Hunt chapters registry.
 * Sample launch: Computer · Chapter 1 (Memory and Storage Devices),
 * linked to all 5 real app modules using only existing chapter data.
 */
export const TREASURE_HUNT_CHAPTERS: TreasureHuntChapter[] = [
  {
    id: 'comp-c4-ch1-memory-storage',
    subject: 'computer',
    subjectId: 'computer',
    classLevel: 4,
    chapterNumber: 1,
    subjectLabel: 'Computer',
    title: 'Memory and Storage Devices',
    subtitle: 'Complete all 5 stages to unlock the golden chest!',
    emoji: '💾',
    bgColor: '#E6F4FF',
    accentColor: '#0F6EA8',
    completionBonusPoints: 50,
    practiceActivityIds: [
      'comp1-a-mcq',
      'comp1-b-blanks',
      'comp1-c-tf',
      'comp1-d-review',
      'comp1-e-units',
      'comp1-f-identify',
      'comp1-g-timeline',
      'comp1-h-qa',
    ],
    examKeywords: ['computer', 'memory', 'storage', 'test paper 1'],
    requiredPuzzleIds: ['img-comp-ch1-storage', 'let-comp-ch1-memory'],
    stages: DEFAULT_TREASURE_STAGES,
  },
];

export function getTreasureTotalPoints(chapter: TreasureHuntChapter): number {
  return (
    chapter.stages.reduce((sum, st) => sum + st.points, 0) +
    chapter.completionBonusPoints
  );
}
