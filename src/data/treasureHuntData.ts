import type { ClassLevel } from '../config/appConfig';
import type { TermLabel } from '../types/domain';
import { COMP_CH1_MATCH_PAIRS, COMP_CH1_QUESTIONS } from './computerChapter1Activities';

export type TreasureSubject = 'english' | 'hindi' | 'malayalam' | 'evs' | 'science' | 'computer' | 'gk';

export type TreasureStopType = 'riddle' | 'gate' | 'match' | 'wordlock' | 'boss';

export interface TreasureMcqStep {
  prompt: string;
  options: string[];
  correctIndex: number;
  hint: string;
  emoji: string;
}

export interface TreasureMatchPair {
  id: string;
  left: string;
  right: string;
}

export interface TreasureStopDef {
  id: string;
  order: number;
  type: TreasureStopType;
  title: string;
  shortLabel: string;
  lootLabel: string;
  lootEmoji: string;
  coins: number;
  /** Position on SVG island map (viewBox 0 0 360 440) */
  x: number;
  y: number;
  accentColor: string;
  bgColor: string;
  /** Fun surprise sticker/fact revealed inside a tappable gift box on completion */
  surprise?: {
    title: string;
    emoji: string;
    fact: string;
    color: string;
  };
  /** For 'riddle' and 'boss' */
  mcq?: TreasureMcqStep;
  /** For 'gate' (2 quick True/False locks) */
  gateQuestions?: TreasureMcqStep[];
  /** For 'match' (3 quick pairs) */
  matchPairs?: TreasureMatchPair[];
  /** For 'wordlock' (tap-to-spell scrambled word) */
  wordLock?: {
    prompt: string;
    answer: string;
    scrambled: string[];
    hint: string;
    emoji: string;
  };
}

export interface TreasureHuntMapChapter {
  id: string;
  subject: TreasureSubject;
  term?: TermLabel | (string & {});
  classLevel: ClassLevel;
  chapterNumber: number;
  subjectLabel: string;
  title: string;
  islandName: string;
  emoji: string;
  trophyTitle: string;
  trophyEmoji: string;
  /** Secret bonus surprise unlocked when opening the final treasure chest */
  grandSurpriseFact: string;
  grandSurpriseTitle: string;
  grandSurpriseEmoji: string;
  /** Full-size collectible gift poster image shown once all 5 stops are completed */
  grandRewardImageUrl?: string;
  chestBonusCoins: number;
  bgColor: string;
  accentColor: string;
  stops: TreasureStopDef[];
}

/* Pull verbatim Chapter 1 questions & pairs (read-only — zero outside data!) */
const qA1 = COMP_CH1_QUESTIONS['comp1-a-mcq'][0]; // ROM
const qA2 = COMP_CH1_QUESTIONS['comp1-a-mcq'][1]; // binary digits
const qA5 = COMP_CH1_QUESTIONS['comp1-a-mcq'][4]; // Blu-ray disc
const qC1 = COMP_CH1_QUESTIONS['comp1-c-tf'][0]; // Secondary temporary = False
const qC2 = COMP_CH1_QUESTIONS['comp1-c-tf'][1]; // 0 and 1 = True

const samplePairs: TreasureMatchPair[] = [
  COMP_CH1_MATCH_PAIRS[0], // Magnetic tape (1920s) -> Fritz Pfleumer (1928)
  COMP_CH1_MATCH_PAIRS[1], // Hard disk drive (1950s) -> IBM (1956)
  COMP_CH1_MATCH_PAIRS[3], // Floppy disk (1970s) -> Alan Shugart (IBM)
];

/**
 * Playable 5-stop interactive Treasure Hunt Map prototype.
 * Sample: Computer · Chapter 1 (Memory and Storage Devices)
 */
export const TREASURE_HUNT_MAPS: TreasureHuntMapChapter[] = [
  {
    id: 'comp-c4-ch1-memory-storage',
    subject: 'computer',
    classLevel: 4,
    chapterNumber: 1,
    subjectLabel: 'Computer',
    title: 'Memory and Storage Devices',
    islandName: 'Digital Memory Island',
    emoji: '💾',
    trophyTitle: 'Digital Explorer Trophy',
    trophyEmoji: '🏆',
    grandSurpriseTitle: 'Golden 1 TB Secret!',
    grandSurpriseEmoji: '🦄',
    grandSurpriseFact:
      'Secret Fact Unlocked: Kingston Technology Corporation launched a tiny 1 TB USB flash drive in 2013!',
    grandRewardImageUrl: '/images/treasure-reward-ch1.jpg',
    chestBonusCoins: 40,
    bgColor: '#E6F4FF',
    accentColor: '#0F6EA8',
    stops: [
      {
        id: 'stop-1-riddle',
        order: 1,
        type: 'riddle',
        title: 'Riddle Signpost',
        shortLabel: 'Riddle',
        lootLabel: 'Bronze Key',
        lootEmoji: '🗝️',
        coins: 25,
        x: 78,
        y: 368,
        accentColor: '#B45309',
        bgColor: '#FEF3C7',
        surprise: {
          title: 'Memory Spark Sticker',
          emoji: '🧠',
          fact: 'ROM remembers startup instructions even when the power is turned OFF!',
          color: '#F59E0B',
        },
        mcq: {
          prompt: qA1.prompt,
          options: qA1.options,
          correctIndex: qA1.correctIndex,
          hint: qA1.explanation,
          emoji: '🪧',
        },
      },
      {
        id: 'stop-2-gate',
        order: 2,
        type: 'gate',
        title: 'Locked Memory Gate',
        shortLabel: 'Gate',
        lootLabel: 'Silver Key',
        lootEmoji: '🔑',
        coins: 25,
        x: 266,
        y: 312,
        accentColor: '#4338CA',
        bgColor: '#E0E7FF',
        surprise: {
          title: 'Zero-One Power Gem',
          emoji: '⚡',
          fact: 'Computers speak using only two digits — 0 and 1 (called binary digits)!',
          color: '#6366F1',
        },
        gateQuestions: [
          {
            prompt: qC1.prompt,
            options: qC1.options,
            correctIndex: qC1.correctIndex,
            hint: qC1.explanation,
            emoji: '🚪',
          },
          {
            prompt: qC2.prompt,
            options: qC2.options,
            correctIndex: qC2.correctIndex,
            hint: qC2.explanation,
            emoji: '🔢',
          },
        ],
      },
      {
        id: 'stop-3-match',
        order: 3,
        type: 'match',
        title: 'Torn Map Match',
        shortLabel: 'Map Match',
        lootLabel: 'Map Piece',
        lootEmoji: '🗺️',
        coins: 30,
        x: 102,
        y: 236,
        accentColor: '#0F766E',
        bgColor: '#CCFBF1',
        surprise: {
          title: 'Time-Travel Floppy Sticker',
          emoji: '💾',
          fact: 'A floppy disk could hold just 1.44 MB — a modern hard disk holds up to 3 TB!',
          color: '#14B8A6',
        },
        matchPairs: samplePairs,
      },
      {
        id: 'stop-4-lock',
        order: 4,
        type: 'wordlock',
        title: 'Secret Word Lock',
        shortLabel: 'Word Lock',
        lootLabel: 'Chest Code',
        lootEmoji: '🔓',
        coins: 30,
        x: 264,
        y: 162,
        accentColor: '#7E22CE',
        bgColor: '#F3E8FF',
        surprise: {
          title: 'Code Breaker Crown',
          emoji: '👑',
          fact: '8 bits make 1 byte — enough to store a single letter or number!',
          color: '#9333EA',
        },
        wordLock: {
          prompt: `${qA2.prompt} (spell the 6-letter word!)`,
          answer: 'BINARY',
          scrambled: ['N', 'B', 'R', 'A', 'I', 'Y'],
          hint: qA2.explanation,
          emoji: '🔐',
        },
      },
      {
        id: 'stop-5-boss',
        order: 5,
        type: 'boss',
        title: 'X Marks the Spot',
        shortLabel: 'Chest!',
        lootLabel: 'Treasure Chest',
        lootEmoji: '💎',
        coins: 40,
        x: 178,
        y: 78,
        accentColor: '#B45309',
        bgColor: '#FEF08A',
        surprise: {
          title: 'Laser Star Disc',
          emoji: '🌟',
          fact: 'A Blu-ray disc uses a blue-violet laser to hold up to 25 GB of data!',
          color: '#EAB308',
        },
        mcq: {
          prompt: qA5.prompt,
          options: qA5.options,
          correctIndex: qA5.correctIndex,
          hint: qA5.explanation,
          emoji: '💎',
        },
      },
    ],
  },
];

export function getMapTotalCoins(chapter: TreasureHuntMapChapter): number {
  return chapter.stops.reduce((sum, s) => sum + s.coins, 0) + chapter.chestBonusCoins;
}
