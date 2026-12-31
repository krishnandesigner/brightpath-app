import type { ClassLevel } from '../config/appConfig';

export interface ImagePuzzleItem {
  id: string;
  chapterId?: string;
  classLevel?: ClassLevel;
  subjectLabel: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  defaultSize: 3 | 4;
  accentColor: string;
  bgColor: string;
}

export interface LetterPuzzleWord {
  word: string;
  clue: string;
  color: string;
}

export interface LetterPuzzleItem {
  id: string;
  chapterId: string;
  classLevel: ClassLevel;
  subjectLabel: string;
  chapterLabel: string;
  title: string;
  subtitle: string;
  grid: string[];
  words: LetterPuzzleWord[];
  accentColor: string;
  bgColor: string;
}

/**
 * Extensible Image Puzzles registry.
 * Not every chapter needs an Image Puzzle — add suitable illustrated scenes here.
 */
export const IMAGE_PUZZLES: ImagePuzzleItem[] = [
  {
    id: 'img-comp-ch1-storage',
    chapterId: 'comp-c4-ch1-memory-storage',
    classLevel: 4,
    subjectLabel: 'Computer · Ch 1',
    title: 'Memory & Storage Lab',
    subtitle: 'Put together the friendly computer memory & storage scene!',
    imageUrl: '/images/puzzle-comp-ch1-storage.jpg',
    defaultSize: 3,
    accentColor: '#0F6EA8',
    bgColor: '#E6F4FF',
  },
];

/**
 * Extensible Chapter-Based Letter Puzzles registry.
 * Every word & clue is sourced directly from the chapter's activities and questions.
 */
export const LETTER_PUZZLES: LetterPuzzleItem[] = [
  {
    id: 'let-comp-ch1-memory',
    chapterId: 'comp-c4-ch1-memory-storage',
    classLevel: 4,
    subjectLabel: 'Computer',
    chapterLabel: 'Ch 1 · Memory & Storage Devices',
    title: 'Memory Word Search',
    subtitle: 'Find 8 key words from Chapter 1 activities & questions!',
    grid: [
      'HMKFRUKWXT',
      'FLOPPYAYUK',
      'YCLOUDDEJD',
      'CDUEDJKWGY',
      'LAGBYAXJRT',
      'SBCJIBTOCX',
      'PYJHBNMAAL',
      'ETXJEEAFRU',
      'PEUAMDCREU',
      'BMVDRIVEYU',
    ],
    words: [
      { word: 'MEMORY', clue: 'Primary (RAM/ROM) and Secondary storage', color: '#38BDF8' },
      { word: 'BINARY', clue: 'Two digits (0 and 1) a computer understands', color: '#34D399' },
      { word: 'FLOPPY', clue: 'Old disk with 1.44 MB capacity', color: '#FACC15' },
      { word: 'CACHE', clue: 'Fast memory accessed very quickly', color: '#F472B6' },
      { word: 'CLOUD', clue: 'Online storage like Google Drive & Dropbox', color: '#60A5FA' },
      { word: 'DRIVE', clue: 'Hard disk or USB pen ______', color: '#FB923C' },
      { word: 'DATA', clue: 'Raw facts and figures entered as input', color: '#A78BFA' },
      { word: 'BYTE', clue: 'Equal to 8 bits', color: '#4ADE80' },
    ],
    accentColor: '#059669',
    bgColor: '#ECFDF5',
  },
];
