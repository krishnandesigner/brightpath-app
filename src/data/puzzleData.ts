import type { ClassLevel } from '../config/appConfig';
import type { TermLabel } from './chapter1Activities';

export type PuzzleSubject = 'english' | 'hindi' | 'malayalam' | 'evs' | 'computer' | 'gk';

export interface PuzzleChapter {
  id: string;
  subject: PuzzleSubject;
  term?: TermLabel;
  classLevel: ClassLevel;
  chapterNumber: number;
  subjectLabel: string;
  title: string;
  subtitle: string;
  emoji: string;
  bgColor: string;
  accentColor: string;
}

export interface ImagePuzzleItem {
  id: string;
  chapterId: string;
  subject: PuzzleSubject;
  term?: TermLabel;
  classLevel: ClassLevel;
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
  sourceLabel?: string;
}

export interface LetterPuzzleItem {
  id: string;
  chapterId: string;
  subject: PuzzleSubject;
  term?: TermLabel;
  classLevel: ClassLevel;
  subjectLabel: string;
  chapterLabel: string;
  title: string;
  subtitle: string;
  grid: string[];
  /** Optional pre-segmented grapheme matrix for Indic scripts (Hindi/Malayalam). */
  gridCells?: string[][];
  words: LetterPuzzleWord[];
  accentColor: string;
  bgColor: string;
}

/**
 * Chapter list for the Puzzle Zone (same Subject + Ribbon Term structure as Practice).
 * Each chapter can hold 1 Image Puzzle and 3–4 Letter Puzzles.
 */
export const PUZZLE_CHAPTERS: PuzzleChapter[] = [
  {
    id: 'comp-c4-ch1-memory-storage',
    subject: 'computer',
    classLevel: 4,
    chapterNumber: 1,
    subjectLabel: 'Computer',
    title: 'Memory and Storage Devices',
    subtitle: 'Jigsaw scene + chapter question word search',
    emoji: '💾',
    bgColor: '#E6F4FF',
    accentColor: '#0F6EA8',
  },
];

/**
 * Extensible Image Puzzles registry (1 per suitable chapter).
 */
export const IMAGE_PUZZLES: ImagePuzzleItem[] = [
  {
    id: 'img-comp-ch1-storage',
    chapterId: 'comp-c4-ch1-memory-storage',
    subject: 'computer',
    classLevel: 4,
    subjectLabel: 'Computer · Ch 1',
    title: 'Memory & Storage Lab',
    subtitle: 'Put together the friendly computer memory & storage scene!',
    imageUrl: '/images/puzzle-comp-ch1-storage.jpg',
    defaultSize: 3,
    accentColor: '#0F6EA8',
    bgColor: '#E6F4FF',
  },
  {
    id: 'img-comp-ch2-desktop',
    chapterId: 'comp-c4-ch2-customizing-windows',
    subject: 'computer',
    classLevel: 4,
    subjectLabel: 'Computer · Ch 2',
    title: 'Colorful Desktop Studio',
    subtitle: 'Put together the sunny monitor, icons & taskbar scene!',
    imageUrl: '/images/puzzle-comp-ch2.jpg',
    defaultSize: 3,
    accentColor: '#0F6EA8',
    bgColor: '#E6F4FF',
  },
  {
    id: 'img-comp-ch8-files',
    chapterId: 'comp-c4-ch8-file-management',
    subject: 'computer',
    classLevel: 4,
    subjectLabel: 'Computer · Ch 8',
    title: 'File Folder Treehouse',
    subtitle: 'Rebuild the smiling files, folders & recycle bin scene!',
    imageUrl: '/images/puzzle-comp-ch8.jpg',
    defaultSize: 3,
    accentColor: '#0F6EA8',
    bgColor: '#E6F4FF',
  },
  {
    id: 'img-comp-extras-maze',
    chapterId: 'comp-c4-extras',
    subject: 'computer',
    classLevel: 4,
    subjectLabel: 'Computer · Bonus',
    title: 'Bonus Maze Adventure',
    subtitle: 'Piece together the garden maze & golden star scene!',
    imageUrl: '/images/puzzle-comp-extras.jpg',
    defaultSize: 3,
    accentColor: '#0F6EA8',
    bgColor: '#E6F4FF',
  },
  {
    id: 'img-comp-test-papers-trophy',
    chapterId: 'comp-c4-test-papers',
    subject: 'computer',
    classLevel: 4,
    subjectLabel: 'Computer · Test Papers',
    title: 'Champion Trophy Scene',
    subtitle: 'Rebuild the golden trophy, chips & rainbow disc scene!',
    imageUrl: '/images/puzzle-comp-test-papers.jpg',
    defaultSize: 3,
    accentColor: '#0F6EA8',
    bgColor: '#E6F4FF',
  },
];

/**
 * Extensible Chapter-Based Letter Puzzles registry (aim for 3–4 per chapter).
 * Every word & clue is sourced directly from the chapter's activities and questions.
 */
export const LETTER_PUZZLES: LetterPuzzleItem[] = [
  {
    id: 'let-comp-ch1-memory',
    chapterId: 'comp-c4-ch1-memory-storage',
    subject: 'computer',
    classLevel: 4,
    subjectLabel: 'Computer',
    chapterLabel: 'Ch 1 · Memory & Storage Devices',
    title: 'Memory Word Search',
    subtitle: 'Solve 8 Chapter 1 activity questions & find the answers in the grid!',
    grid: [
      'CERAMVAXXA',
      'AMRSNSXXEE',
      'CNRSHXTSLC',
      'HLKFLOPPYL',
      'EEPPFPETWO',
      'EBINARYQRU',
      'RAQBRHIPND',
      'VHYREDTTTW',
      'TTGOLUAKZG',
      'ESEMLAWXSU',
    ],
    words: [
      {
        word: 'ROM',
        sourceLabel: 'Exercises A · 1',
        clue: 'Which memory contains programs and instructions that a computer needs to operate?',
        color: '#38BDF8',
      },
      {
        word: 'RAM',
        sourceLabel: 'Exercises B · 1',
        clue: '______ and ROM are the two types of primary memory.',
        color: '#34D399',
      },
      {
        word: 'BINARY',
        sourceLabel: 'Exercises A · 2',
        clue: 'Before processing, the instructions given to the computer are converted into ______ digits.',
        color: '#FACC15',
      },
      {
        word: 'FRITZ',
        sourceLabel: 'Timeline Match',
        clue: 'Match Magnetic tape (1920s) to its inventor: ______ Pfleumer (1928).',
        color: '#F472B6',
      },
      {
        word: 'FLOPPY',
        sourceLabel: 'Identify · 1',
        clue: 'Storage device invented by IBM engineers led by Alan Shugart (1.44 MB): ______ disk.',
        color: '#60A5FA',
      },
      {
        word: 'CACHE',
        sourceLabel: 'Test Paper 1 · C.2',
        clue: 'A type of memory that can be accessed very quickly is ______ memory.',
        color: '#FB923C',
      },
      {
        word: 'CLOUD',
        sourceLabel: 'Identify · 6',
        clue: 'Online storage space on the Internet (e.g., Google Drive, Dropbox): ______ storage.',
        color: '#A78BFA',
      },
      {
        word: 'BYTE',
        sourceLabel: "Let's Review · 5",
        clue: 'A ______ is the memory needed to store a single letter or number (equal to 8 bits).',
        color: '#4ADE80',
      },
    ],
    accentColor: '#059669',
    bgColor: '#ECFDF5',
  },
];
