import type { ClassLevel } from '../config/appConfig';
import {
  ACTIVITY_QUESTIONS,
  HAND_MATCH_PAIRS,
  PRACTICE_CHAPTERS,
  type ActivityQuestion,
  type MatchPair,
  type PracticeChapter,
} from './chapter1Activities';
import { CHAPTER_2_QUESTIONS } from './chapter2Activities';
import { CHAPTER_3_QUESTIONS } from './chapter3Activities';
import {
  C1T1C1_ACTION_MATCH_PAIRS,
  C1T1C1_PARTY_MATCH_PAIRS,
  C1T1C1_QUESTIONS,
  C1T1C1_SENTENCE_MATCH_PAIRS,
} from './class1Term1Chapter1Activities';
import {
  C1T1C2_HOUSE_MATCH_PAIRS,
  C1T1C2_QUESTIONS,
} from './class1Term1Chapter2Activities';
import {
  C1T1C3_BABY_MATCH_PAIRS,
  C1T1C3_CHILDREN_MATCH_PAIRS,
  C1T1C3_GENDER_MATCH_PAIRS,
  C1T1C3_OBJECT_MATCH_PAIRS,
  C1T1C3_OPPOSITES_MATCH_PAIRS,
  C1T1C3_QUESTIONS,
} from './class1Term1Chapter3Activities';
import {
  C1T1_LITTLE_RABBIT_QUESTIONS,
  C1T1_RABBIT_ACTION_MATCH_PAIRS,
} from './class1Term1LittleRabbitActivities';
import {
  C1T1_BUS_MATCH_PAIRS,
  C1T1_ON_THE_BUS_QUESTIONS,
} from './class1Term1OnTheBusActivities';
import { C1T2C1_QUESTIONS } from './class1Term2Chapter1Activities';
import {
  C1T2C2_HAS_HAVE_MATCH,
  C1T2C2_PAIR_MATCH,
  C1T2C2_QUESTIONS,
} from './class1Term2Chapter2Activities';
import {
  C1T2C3_ACTION_MATCH_PAIRS,
  C1T2C3_QUESTIONS,
} from './class1Term2Chapter3Activities';
import { C1T2_MICE_QUESTIONS } from './class1Term2MiceActivities';
import {
  C1T3_BIRD_ACTION_MATCH_PAIRS,
  C1T3_BIRD_SONG_QUESTIONS,
} from './class1Term3BirdSongActivities';
import {
  C1T3C1_FOOD_MATCH_PAIRS,
  C1T3C1_OPPOSITES_MATCH_PAIRS,
  C1T3C1_QUESTIONS,
  C1T3C1_RHYME_MATCH_PAIRS,
} from './class1Term3Chapter1Activities';
import {
  C1T3C2_JUMBLE_MATCH_PAIRS,
  C1T3C2_QUESTIONS,
  C1T3C2_WORKPLACE_MATCH_PAIRS,
} from './class1Term3Chapter2Activities';
import {
  C1T3C3_COMPOUND_MATCH_PAIRS,
  C1T3C3_DESCRIBE_MATCH_PAIRS,
  C1T3C3_QUESTIONS,
} from './class1Term3Chapter3Activities';
import { COMP_CH1_MATCH_PAIRS, COMP_CH1_QUESTIONS } from './computerChapter1Activities';
import { COMP_CH2_QUESTIONS, COMP_CH2_SHORTCUT_PAIRS } from './computerChapter2Activities';
import { COMP_CH3_QUESTIONS } from './computerChapter3Activities';
import { COMP_CH4_QUESTIONS } from './computerChapter4Activities';
import { COMP_CH5_QUESTIONS } from './computerChapter5Activities';
import { COMP_CH6_QUESTIONS } from './computerChapter6Activities';
import { COMP_CH7_QUESTIONS } from './computerChapter7Activities';
import { COMP_CH8_QUESTIONS } from './computerChapter8Activities';
import { COMP_EXTRAS_QUESTIONS } from './computerExtrasActivities';
import { COMP_TEST_PAPERS_QUESTIONS } from './computerTestPapersActivities';
import { GRANNY_LAPTOP_QUESTIONS } from './grannyLaptopActivities';
import { GK_CH1_MATCH_PAIRS, GK_CH1_QUESTIONS } from './gkChapter1Activities';
import { GK_CH2_MATCH_PAIRS, GK_CH2_QUESTIONS } from './gkChapter2Activities';
import { GK_CH3_MATCH_PAIRS, GK_CH3_QUESTIONS } from './gkChapter3Activities';
import { GK_CH4_MATCH_PAIRS, GK_CH4_QUESTIONS } from './gkChapter4Activities';
import { GK_CH5_MATCH_PAIRS, GK_CH5_QUESTIONS } from './gkChapter5Activities';
import { GK_CH6_MATCH_PAIRS, GK_CH6_QUESTIONS } from './gkChapter6Activities';
import { GK_CH7_MATCH_PAIRS, GK_CH7_QUESTIONS } from './gkChapter7Activities';
import { GK_CH8_MATCH_PAIRS, GK_CH8_QUESTIONS } from './gkChapter8Activities';
import { GK_CH9_MATCH_PAIRS, GK_CH9_QUESTIONS } from './gkChapter9Activities';
import { GK_CH10_MATCH_PAIRS, GK_CH10_QUESTIONS } from './gkChapter10Activities';
import { GK_CH11_MATCH_PAIRS, GK_CH11_QUESTIONS } from './gkChapter11Activities';
import { GK_CH12_MATCH_PAIRS, GK_CH12_QUESTIONS } from './gkChapter12Activities';
import { GK_CH13_MATCH_PAIRS, GK_CH13_QUESTIONS } from './gkChapter13Activities';
import { GK_CH14_MATCH_PAIRS, GK_CH14_QUESTIONS } from './gkChapter14Activities';
import { GK_CH15_MATCH_PAIRS, GK_CH15_QUESTIONS } from './gkChapter15Activities';
import { GK_CH16_MATCH_PAIRS, GK_CH16_QUESTIONS } from './gkChapter16Activities';
import { GK_CH17_MATCH_PAIRS, GK_CH17_QUESTIONS } from './gkChapter17Activities';
import { GK_CH18_MATCH_PAIRS, GK_CH18_QUESTIONS } from './gkChapter18Activities';
import { GK_CH19_MATCH_PAIRS, GK_CH19_QUESTIONS } from './gkChapter19Activities';
import { GK_CH20_MATCH_PAIRS, GK_CH20_QUESTIONS } from './gkChapter20Activities';
import { GK_CH21_MATCH_PAIRS, GK_CH21_QUESTIONS } from './gkChapter21Activities';
import { GK_CH22_MATCH_PAIRS, GK_CH22_QUESTIONS } from './gkChapter22Activities';
import { GK_CH23_MATCH_PAIRS, GK_CH23_QUESTIONS } from './gkChapter23Activities';
import { GK_CH24_MATCH_PAIRS, GK_CH24_QUESTIONS } from './gkChapter24Activities';
import { GK_CH25_MATCH_PAIRS, GK_CH25_QUESTIONS } from './gkChapter25Activities';
import { GK_CH26_MATCH_PAIRS, GK_CH26_QUESTIONS } from './gkChapter26Activities';
import { GK_CH27_MATCH_PAIRS, GK_CH27_QUESTIONS } from './gkChapter27Activities';
import { GK_CH28_MATCH_PAIRS, GK_CH28_QUESTIONS } from './gkChapter28Activities';
import { GK_CH29_MATCH_PAIRS, GK_CH29_QUESTIONS } from './gkChapter29Activities';
import { GK_CH30_MATCH_PAIRS, GK_CH30_QUESTIONS } from './gkChapter30Activities';
import { GK_CH31_MATCH_PAIRS, GK_CH31_QUESTIONS } from './gkChapter31Activities';
import { GK_CH32_MATCH_PAIRS, GK_CH32_QUESTIONS } from './gkChapter32Activities';
import { GK_CH33_MATCH_PAIRS, GK_CH33_QUESTIONS } from './gkChapter33Activities';
import { GK_CH34_QUESTIONS } from './gkChapter34Activities';
import { GK_CH35_QUESTIONS } from './gkChapter35Activities';
import { GK_CH36_MATCH_PAIRS, GK_CH36_QUESTIONS } from './gkChapter36Activities';
import { GK_CH37_QUESTIONS } from './gkChapter37Activities';
import { SCI_CH1_MATCH_PAIRS, SCI_CH1_QUESTIONS } from './scienceChapter1Activities';
import { SCI_CH2_MATCH_PAIRS, SCI_CH2_QUESTIONS } from './scienceChapter2Activities';
import { SCI_CH3_MATCH_PAIRS, SCI_CH3_QUESTIONS } from './scienceChapter3Activities';
import { SCI_CH4_MATCH_PAIRS, SCI_CH4_QUESTIONS } from './scienceChapter4Activities';
import { SCI_CH5_MATCH_PAIRS, SCI_CH5_QUESTIONS } from './scienceChapter5Activities';
import { SCI_T2_CH1_MATCH_PAIRS, SCI_T2_CH1_QUESTIONS } from './scienceTerm2Chapter1Activities';
import { SCI_T2_CH2_MATCH_PAIRS, SCI_T2_CH2_QUESTIONS } from './scienceTerm2Chapter2Activities';
import { SCI_T2_CH3_MATCH_PAIRS, SCI_T2_CH3_QUESTIONS } from './scienceTerm2Chapter3Activities';
import { SCI_T2_CH4_MATCH_PAIRS, SCI_T2_CH4_QUESTIONS } from './scienceTerm2Chapter4Activities';
import {
  SCI_T3_CH1_GET_SET_MATCH_PAIRS,
  SCI_T3_CH1_MATCH_PAIRS,
  SCI_T3_CH1_QUESTIONS,
} from './scienceTerm3Chapter1Activities';
import { SCI_T3_CH2_MATCH_PAIRS, SCI_T3_CH2_QUESTIONS } from './scienceTerm3Chapter2Activities';
import { SCI_T3_CH3_MATCH_PAIRS, SCI_T3_CH3_QUESTIONS } from './scienceTerm3Chapter3Activities';
import { SCI_T3_CH4_MATCH_PAIRS, SCI_T3_CH4_QUESTIONS } from './scienceTerm3Chapter4Activities';
import { HINDI_CH1_QUESTIONS } from './hindiChapter1Activities';
import { HINDI_CH2_QUESTIONS } from './hindiChapter2Activities';
import { HINDI_CH3_QUESTIONS } from './hindiChapter3Activities';
import { DIWALI_MATCH_PAIRS, HINDI_CH4_QUESTIONS } from './hindiChapter4Activities';
import { HINDI_CH5_QUESTIONS } from './hindiChapter5Activities';
import { HINDI_CH6_QUESTIONS } from './hindiChapter6Activities';
import { DEEPAK_MATCH_PAIRS, HINDI_CH7_QUESTIONS } from './hindiChapter7Activities';
import { HINDI_CH8_QUESTIONS } from './hindiChapter8Activities';
import { HINDI_CH9_QUESTIONS } from './hindiChapter9Activities';
import { HINDI_CH10_QUESTIONS } from './hindiChapter10Activities';
import { HINDI_CH11_QUESTIONS } from './hindiChapter11Activities';
import { HINDI_CH12_QUESTIONS, SWASTH_MATCH_PAIRS } from './hindiChapter12Activities';
import { HINDI_CH13_QUESTIONS } from './hindiChapter13Activities';
import { HINDI_CH14_QUESTIONS } from './hindiChapter14Activities';
import { HINDI_CH15_QUESTIONS } from './hindiChapter15Activities';
import { HINDI_CH16_QUESTIONS } from './hindiChapter16Activities';
import { ML_CH1_MATCH_PAIRS, ML_CH1_QUESTIONS } from './malayalamChapter1Activities';
import { ML_CH2_MATCH_PAIRS, ML_CH2_QUESTIONS } from './malayalamChapter2Activities';
import { ML_CH3_MATCH_PAIRS, ML_CH3_QUESTIONS } from './malayalamChapter3Activities';
import { ML_CH4_MATCH_PAIRS, ML_CH4_QUESTIONS } from './malayalamChapter4Activities';
import { ML_CH5_QUESTIONS } from './malayalamChapter5Activities';
import { ML_CH6_QUESTIONS } from './malayalamChapter6Activities';
import { ML_CH7_MATCH_PAIRS, ML_CH7_QUESTIONS } from './malayalamChapter7Activities';
import { ML_CH8_QUESTIONS } from './malayalamChapter8Activities';
import { ML_CH9_QUESTIONS } from './malayalamChapter9Activities';
import { ML_CH10_QUESTIONS } from './malayalamChapter10Activities';
import { ML_CH11_QUESTIONS } from './malayalamChapter11Activities';
import { ML_CH12_MATCH_PAIRS, ML_CH12_QUESTIONS } from './malayalamChapter12Activities';
import { ML_CH13_QUESTIONS } from './malayalamChapter13Activities';
import { ML_CH14_QUESTIONS } from './malayalamChapter14Activities';
import { ML_CH15_MATCH_PAIRS, ML_CH15_QUESTIONS } from './malayalamChapter15Activities';
import {
  IMAGE_PUZZLES,
  LETTER_PUZZLES,
  type ImagePuzzleItem,
  type LetterPuzzleItem,
  type LetterPuzzleWord,
  type PuzzleChapter,
  type PuzzleSubject,
} from './puzzleData';
import { LESSON_CHAPTERS } from './syllabusData';
import {
  SILENT_SNAKE_QUESTIONS,
  SNAKE_MOVEMENT_PAIRS,
  SNAKE_SOUND_PAIRS,
} from './silentSnakeActivities';
import { STORY_BOAT_QUESTIONS } from './storyBoatActivities';
import { TERM1_CH1_QUESTIONS } from './term1Chapter1Activities';
import { TERM1_CH2_QUESTIONS } from './term1Chapter2Activities';
import { TERM1_CH3_QUESTIONS } from './term1Chapter3Activities';
import { TERM1_CH4_QUESTIONS } from './term1Chapter4Activities';
import { BIRD_MATCH_PAIRS, TERM2_CH1_QUESTIONS } from './term2Chapter1Activities';
import { TERM2_CH2_QUESTIONS } from './term2Chapter2Activities';
import { SPORTSWOMEN_MATCH_PAIRS, TERM2_CH3_QUESTIONS } from './term2Chapter3Activities';
import { VEGGY_LION_QUESTIONS } from './veggyLionActivities';

/* ─── Unicode-safe grapheme splitter (preserves Hindi & Malayalam akshars) ─── */
const graphemeSegmenter =
  typeof Intl !== 'undefined' && 'Segmenter' in Intl
    ? new Intl.Segmenter(undefined, { granularity: 'grapheme' })
    : null;

export function splitGraphemes(text: string): string[] {
  if (!text) return [];
  if (graphemeSegmenter) {
    return Array.from(graphemeSegmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

/* ─── Read-only lookup maps mirroring PracticeView (zero edits to source data) ─── */
const ALL_QUESTION_SOURCES: Record<string, ActivityQuestion[]>[] = [
  ACTIVITY_QUESTIONS,
  CHAPTER_2_QUESTIONS,
  CHAPTER_3_QUESTIONS,
  C1T1C1_QUESTIONS,
  C1T1C2_QUESTIONS,
  C1T1C3_QUESTIONS,
  C1T1_LITTLE_RABBIT_QUESTIONS,
  C1T1_ON_THE_BUS_QUESTIONS,
  C1T2C1_QUESTIONS,
  C1T2C2_QUESTIONS,
  C1T2C3_QUESTIONS,
  C1T2_MICE_QUESTIONS,
  C1T3_BIRD_SONG_QUESTIONS,
  C1T3C1_QUESTIONS,
  C1T3C2_QUESTIONS,
  C1T3C3_QUESTIONS,
  COMP_CH1_QUESTIONS,
  COMP_CH2_QUESTIONS,
  COMP_CH3_QUESTIONS,
  COMP_CH4_QUESTIONS,
  COMP_CH5_QUESTIONS,
  COMP_CH6_QUESTIONS,
  COMP_CH7_QUESTIONS,
  COMP_CH8_QUESTIONS,
  COMP_EXTRAS_QUESTIONS,
  COMP_TEST_PAPERS_QUESTIONS,
  GRANNY_LAPTOP_QUESTIONS,
  GK_CH1_QUESTIONS,
  GK_CH2_QUESTIONS,
  GK_CH3_QUESTIONS,
  GK_CH4_QUESTIONS,
  GK_CH5_QUESTIONS,
  GK_CH6_QUESTIONS,
  GK_CH7_QUESTIONS,
  GK_CH8_QUESTIONS,
  GK_CH9_QUESTIONS,
  GK_CH10_QUESTIONS,
  GK_CH11_QUESTIONS,
  GK_CH12_QUESTIONS,
  GK_CH13_QUESTIONS,
  GK_CH14_QUESTIONS,
  GK_CH15_QUESTIONS,
  GK_CH16_QUESTIONS,
  GK_CH17_QUESTIONS,
  GK_CH18_QUESTIONS,
  GK_CH19_QUESTIONS,
  GK_CH20_QUESTIONS,
  GK_CH21_QUESTIONS,
  GK_CH22_QUESTIONS,
  GK_CH23_QUESTIONS,
  GK_CH24_QUESTIONS,
  GK_CH25_QUESTIONS,
  GK_CH26_QUESTIONS,
  GK_CH27_QUESTIONS,
  GK_CH28_QUESTIONS,
  GK_CH29_QUESTIONS,
  GK_CH30_QUESTIONS,
  GK_CH31_QUESTIONS,
  GK_CH32_QUESTIONS,
  GK_CH33_QUESTIONS,
  GK_CH34_QUESTIONS,
  GK_CH35_QUESTIONS,
  GK_CH36_QUESTIONS,
  GK_CH37_QUESTIONS,
  SCI_CH1_QUESTIONS,
  SCI_CH2_QUESTIONS,
  SCI_CH3_QUESTIONS,
  SCI_CH4_QUESTIONS,
  SCI_CH5_QUESTIONS,
  SCI_T2_CH1_QUESTIONS,
  SCI_T2_CH2_QUESTIONS,
  SCI_T2_CH3_QUESTIONS,
  SCI_T2_CH4_QUESTIONS,
  SCI_T3_CH1_QUESTIONS,
  SCI_T3_CH2_QUESTIONS,
  SCI_T3_CH3_QUESTIONS,
  SCI_T3_CH4_QUESTIONS,
  HINDI_CH1_QUESTIONS,
  HINDI_CH2_QUESTIONS,
  HINDI_CH3_QUESTIONS,
  HINDI_CH4_QUESTIONS,
  HINDI_CH5_QUESTIONS,
  HINDI_CH6_QUESTIONS,
  HINDI_CH7_QUESTIONS,
  HINDI_CH8_QUESTIONS,
  HINDI_CH9_QUESTIONS,
  HINDI_CH10_QUESTIONS,
  HINDI_CH11_QUESTIONS,
  HINDI_CH12_QUESTIONS,
  HINDI_CH13_QUESTIONS,
  HINDI_CH14_QUESTIONS,
  HINDI_CH15_QUESTIONS,
  HINDI_CH16_QUESTIONS,
  ML_CH1_QUESTIONS,
  ML_CH2_QUESTIONS,
  ML_CH3_QUESTIONS,
  ML_CH4_QUESTIONS,
  ML_CH5_QUESTIONS,
  ML_CH6_QUESTIONS,
  ML_CH7_QUESTIONS,
  ML_CH8_QUESTIONS,
  ML_CH9_QUESTIONS,
  ML_CH10_QUESTIONS,
  ML_CH11_QUESTIONS,
  ML_CH12_QUESTIONS,
  ML_CH13_QUESTIONS,
  ML_CH14_QUESTIONS,
  ML_CH15_QUESTIONS,
  TERM1_CH1_QUESTIONS,
  TERM1_CH2_QUESTIONS,
  TERM1_CH3_QUESTIONS,
  TERM1_CH4_QUESTIONS,
  TERM2_CH1_QUESTIONS,
  TERM2_CH2_QUESTIONS,
  TERM2_CH3_QUESTIONS,
  SILENT_SNAKE_QUESTIONS,
  STORY_BOAT_QUESTIONS,
  VEGGY_LION_QUESTIONS,
];

export const MATCH_PAIRS_BY_ACTIVITY: Record<string, MatchPair[]> = {
  'c1t1c3-getsetgo-match': C1T1C3_OBJECT_MATCH_PAIRS,
  'c1t1c3-a-match': C1T1C3_CHILDREN_MATCH_PAIRS,
  'c1t1c3-e-opposites': C1T1C3_OPPOSITES_MATCH_PAIRS,
  'c1t1c3-f-gender': C1T1C3_GENDER_MATCH_PAIRS,
  'c1t1c3-m-babies': C1T1C3_BABY_MATCH_PAIRS,
  'c1t1c2-g-nouns': C1T1C2_HOUSE_MATCH_PAIRS,
  'c1t2c2-d-pairs': C1T2C2_PAIR_MATCH,
  'c1t2c2-j-table': C1T2C2_HAS_HAVE_MATCH,
  'c1t2c3-h-actions': C1T2C3_ACTION_MATCH_PAIRS,
  'c1t1-rabbit-match': C1T1_RABBIT_ACTION_MATCH_PAIRS,
  'c1t1-bus-b-match': C1T1_BUS_MATCH_PAIRS,
  'c1t1c1-getsetgo-party': C1T1C1_PARTY_MATCH_PAIRS,
  'c1t1c1-e-match': C1T1C1_ACTION_MATCH_PAIRS,
  'c1t1c1-i-join': C1T1C1_SENTENCE_MATCH_PAIRS,
  'c1t3-bird-c-match': C1T3_BIRD_ACTION_MATCH_PAIRS,
  'c1t3c1-getsetgo-food': C1T3C1_FOOD_MATCH_PAIRS,
  'c1t3c1-e-opposites': C1T3C1_OPPOSITES_MATCH_PAIRS,
  'c1t3c1-f-rhymes': C1T3C1_RHYME_MATCH_PAIRS,
  'c1t3c2-e-places': C1T3C2_WORKPLACE_MATCH_PAIRS,
  'c1t3c2-f-animals': C1T3C2_JUMBLE_MATCH_PAIRS,
  'c1t3c3-f-compounds': C1T3C3_COMPOUND_MATCH_PAIRS,
  'c1t3c3-j-describe': C1T3C3_DESCRIBE_MATCH_PAIRS,
  't2c1-e1-match-birds': BIRD_MATCH_PAIRS,
  't2p-snake-c1-movement': SNAKE_MOVEMENT_PAIRS,
  't2p-snake-c2-sound': SNAKE_SOUND_PAIRS,
  't2c3-getsetgo-sportswomen': SPORTSWOMEN_MATCH_PAIRS,
  'hi4-g-match': DIWALI_MATCH_PAIRS,
  'hi7-g-match': DEEPAK_MATCH_PAIRS,
  'hi12-ng-match': SWASTH_MATCH_PAIRS,
  'ml1-b-match': ML_CH1_MATCH_PAIRS,
  'ml2-b-match': ML_CH2_MATCH_PAIRS,
  'ml3-g-match': ML_CH3_MATCH_PAIRS,
  'ml4-c-match': ML_CH4_MATCH_PAIRS,
  'ml7-b-match': ML_CH7_MATCH_PAIRS,
  'ml12-b-match': ML_CH12_MATCH_PAIRS,
  'ml15-b-match': ML_CH15_MATCH_PAIRS,
  'comp1-g-timeline': COMP_CH1_MATCH_PAIRS,
  'comp2-f-shortcuts': COMP_CH2_SHORTCUT_PAIRS,
  'gk1-b-match': GK_CH1_MATCH_PAIRS,
  'gk2-b-match': GK_CH2_MATCH_PAIRS,
  'gk3-b-match': GK_CH3_MATCH_PAIRS,
  'gk4-b-match': GK_CH4_MATCH_PAIRS,
  'gk5-b-match': GK_CH5_MATCH_PAIRS,
  'gk6-b-match': GK_CH6_MATCH_PAIRS,
  'gk7-b-match': GK_CH7_MATCH_PAIRS,
  'gk8-b-match': GK_CH8_MATCH_PAIRS,
  'gk9-b-match': GK_CH9_MATCH_PAIRS,
  'gk10-b-match': GK_CH10_MATCH_PAIRS,
  'gk11-b-match': GK_CH11_MATCH_PAIRS,
  'gk12-b-match': GK_CH12_MATCH_PAIRS,
  'gk13-b-match': GK_CH13_MATCH_PAIRS,
  'gk14-c-match': GK_CH14_MATCH_PAIRS,
  'gk15-b-match': GK_CH15_MATCH_PAIRS,
  'gk16-c-match': GK_CH16_MATCH_PAIRS,
  'gk17-b-match': GK_CH17_MATCH_PAIRS,
  'gk18-c-match': GK_CH18_MATCH_PAIRS,
  'gk19-b-match': GK_CH19_MATCH_PAIRS,
  'gk20-b-match': GK_CH20_MATCH_PAIRS,
  'gk21-b-match': GK_CH21_MATCH_PAIRS,
  'gk22-b-match': GK_CH22_MATCH_PAIRS,
  'gk23-b-match': GK_CH23_MATCH_PAIRS,
  'gk24-c-match': GK_CH24_MATCH_PAIRS,
  'gk25-b-match': GK_CH25_MATCH_PAIRS,
  'gk26-c-match': GK_CH26_MATCH_PAIRS,
  'gk27-b-match': GK_CH27_MATCH_PAIRS,
  'gk28-b-match': GK_CH28_MATCH_PAIRS,
  'gk29-b-match': GK_CH29_MATCH_PAIRS,
  'gk30-b-match': GK_CH30_MATCH_PAIRS,
  'gk31-b-match': GK_CH31_MATCH_PAIRS,
  'gk32-c-match': GK_CH32_MATCH_PAIRS,
  'gk33-b-match': GK_CH33_MATCH_PAIRS,
  'gk36-b-match': GK_CH36_MATCH_PAIRS,
  'sci1-match-parts': SCI_CH1_MATCH_PAIRS,
  'sci2-b-match': SCI_CH2_MATCH_PAIRS,
  'sci3-match-babies': SCI_CH3_MATCH_PAIRS,
  'sci4-match-groups': SCI_CH4_MATCH_PAIRS,
  'sci5-c-match': SCI_CH5_MATCH_PAIRS,
  'scit2c1-match-microbes': SCI_T2_CH1_MATCH_PAIRS,
  'scit2c2-b-match': SCI_T2_CH2_MATCH_PAIRS,
  'scit2c3-match-fibres': SCI_T2_CH3_MATCH_PAIRS,
  'scit2c4-match-terms': SCI_T2_CH4_MATCH_PAIRS,
  'scit3c1-gs-match': SCI_T3_CH1_GET_SET_MATCH_PAIRS,
  'scit3c1-b-match': SCI_T3_CH1_MATCH_PAIRS,
  'scit3c2-match': SCI_T3_CH2_MATCH_PAIRS,
  'scit3c3-match': SCI_T3_CH3_MATCH_PAIRS,
  'scit3c4-match': SCI_T3_CH4_MATCH_PAIRS,
};

function getQuestionsForActivity(activityId: string): ActivityQuestion[] {
  for (const map of ALL_QUESTION_SOURCES) {
    if (map[activityId]) return map[activityId];
  }
  return [];
}

function getPairsForActivity(activityId: string): MatchPair[] {
  return MATCH_PAIRS_BY_ACTIVITY[activityId] ?? (activityId.endsWith('-match') ? HAND_MATCH_PAIRS : []);
}

function toPuzzleSubject(subjectLabel: string): PuzzleSubject {
  if (subjectLabel === 'Hindi') return 'hindi';
  if (subjectLabel === 'Malayalam') return 'malayalam';
  if (subjectLabel === 'EVS') return 'evs';
  if (subjectLabel === 'Science') return 'science';
  if (subjectLabel === 'GK') return 'gk';
  if (subjectLabel.startsWith('Computer')) return 'computer';
  return 'english';
}

/* ─── Word extraction strictly from each chapter's own activities ─── */
const BLOCKED_ANSWERS = new Set([
  'TRUE', 'FALSE', 'YES', 'NO', 'NONE', 'ALL', 'BOTH', 'SAME',
  'TRUE!', 'FALSE!', 'सही', 'गलत', 'हाँ', 'नहीं', 'ശരി', 'തെറ്റ്', 'അതെ', 'ഇല്ല',
]);

const PILL_COLORS = [
  '#38BDF8', '#34D399', '#FACC15', '#F472B6',
  '#60A5FA', '#FB923C', '#A78BFA', '#4ADE80',
];

const DEVANAGARI_FILL = ['क', 'ख', 'ग', 'घ', 'च', 'ज', 'ट', 'ड', 'त', 'द', 'न', 'प', 'ब', 'भ', 'म', 'य', 'र', 'ल', 'व', 'स', 'ह'];
const MALAYALAM_FILL = ['ക', 'ഗ', 'ച', 'ജ', 'ട', 'ഡ', 'ത', 'ദ', 'ന', 'പ', 'ബ', 'ഭ', 'മ', 'യ', 'ര', 'ല', 'വ', 'ശ', 'സ', 'ഹ', 'അ', 'ഇ', 'ഉ'];
const LATIN_FILL = 'ABCDEFGHJKLMNPQRSTUVWX'.split('');

function normalizeCandidate(raw: string): string | null {
  // Strip leading emoji/symbols and trailing punctuation/parenthetical notes
  let cleaned = raw
    .replace(/^[\p{Extended_Pictographic}\p{Emoji_Presentation}✓✗•\-–—\s]+/gu, '')
    .replace(/\([^)]*\)/g, '')
    .replace(/[.,!?;:"'’“”`।|/\\]+$/g, '')
    .replace(/^[.,!?;:"'’“”`]+/g, '')
    .trim();

  // Skip options with commas/conjunctions or multi-word phrases
  if (!cleaned || /\s/.test(cleaned)) return null;
  if (/^(all|none|both)\b/i.test(cleaned)) return null;
  // Skip pure numbers / symbols / hyphenated fragments
  if (/^[\d.+\-=%×÷<>]+$/.test(cleaned)) return null;
  if (/[_→↔/+*]/.test(cleaned)) return null;

  // Latin words → UPPERCASE letters only
  const isIndic = /[\u0900-\u097F\u0D00-\u0D7F]/.test(cleaned);
  if (isIndic) {
    cleaned = cleaned.replace(/[-–—]/g, '').trim();
    if (BLOCKED_ANSWERS.has(cleaned)) return null;
    const g = splitGraphemes(cleaned);
    if (g.length < 2 || g.length > 8) return null;
    return cleaned;
  }

  if (!/^[A-Za-z]+$/.test(cleaned)) return null;
  const upper = cleaned.toUpperCase();
  if (BLOCKED_ANSWERS.has(upper)) return null;
  if (upper.length < 3 || upper.length > 9) return null;
  return upper;
}

function maskAnswerInPrompt(prompt: string, answer: string): string {
  // Keep fill-in-the-blank prompts as-is; otherwise redact exact answer word if visible
  if (/_{2,}/.test(prompt)) return prompt.trim();
  const isIndic = /[\u0900-\u097F\u0D00-\u0D7F]/.test(answer);
  if (isIndic) {
    return prompt.split(answer).join('______').trim();
  }
  const escaped = answer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return prompt.replace(new RegExp(`\\b${escaped}\\b`, 'gi'), '______').trim();
}

interface ClueEntry {
  word: string;
  clue: string;
  sourceLabel: string;
}

function extractChapterClues(practiceChapter: PracticeChapter): ClueEntry[] {
  const seen = new Set<string>();
  const out: ClueEntry[] = [];

  for (const act of practiceChapter.activities) {
    if (act.type === 'match') {
      const pairs = getPairsForActivity(act.id);
      for (const p of pairs) {
        const rightWord = normalizeCandidate(p.right);
        const leftWord = normalizeCandidate(p.left);
        if (rightWord && !seen.has(rightWord) && p.left.trim().length >= 3) {
          seen.add(rightWord);
          out.push({
            word: rightWord,
            clue: `Match "${p.left.trim()}" → ______`,
            sourceLabel: act.title,
          });
        } else if (leftWord && !seen.has(leftWord) && p.right.trim().length >= 3) {
          seen.add(leftWord);
          out.push({
            word: leftWord,
            clue: `Match: ______ ↔ "${p.right.trim()}"`,
            sourceLabel: act.title,
          });
        }
      }
      continue;
    }

    if (act.type !== 'mcq') continue;
    const qs = getQuestionsForActivity(act.id);
    for (const q of qs) {
      const rawAns = q.options?.[q.correctIndex];
      if (!rawAns) continue;
      // Ignore True/False questions directly
      if (q.options.length === 2 && /^(true|false|yes|no|सही|गलत|ശരി|തെറ്റ്)/i.test(q.options[0].trim())) {
        continue;
      }
      const word = normalizeCandidate(rawAns);
      if (!word || seen.has(word)) continue;
      const clue = maskAnswerInPrompt(q.prompt, word);
      if (!clue || clue.length < 5) continue;
      seen.add(word);
      out.push({
        word,
        clue,
        sourceLabel: q.sectionLabel || act.title,
      });
    }
  }

  return out;
}

/* ─── Deterministic unique-match grapheme word-search grid builder ─── */
const PLACE_DIRS: [number, number][] = [
  [0, 1],
  [1, 0],
  [1, 1],
  [1, -1],
];

const ALL_DIRS: [number, number][] = [
  [0, 1], [0, -1], [1, 0], [-1, 0],
  [1, 1], [1, -1], [-1, 1], [-1, -1],
];

function hashSeed(str: string): number {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h || 12345;
}

function chooseFillerPool(words: string[]): string[] {
  const joined = words.join('');
  if (/[\u0D00-\u0D7F]/.test(joined)) return MALAYALAM_FILL;
  if (/[\u0900-\u097F]/.test(joined)) return DEVANAGARI_FILL;
  return LATIN_FILL;
}

function countGraphemeMatches(grid: string[][], target: string[]): number {
  const rows = grid.length;
  const cols = grid[0].length;
  let hits = 0;
  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      if (grid[r][c] !== target[0]) continue;
      for (const [dr, dc] of ALL_DIRS) {
        let ok = true;
        for (let i = 1; i < target.length; i += 1) {
          const nr = r + dr * i;
          const nc = c + dc * i;
          if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || grid[nr][nc] !== target[i]) {
            ok = false;
            break;
          }
        }
        if (ok) hits += 1;
      }
    }
  }
  return hits;
}

function buildGraphemeGrid(words: string[], seedKey: string): { gridCells: string[][]; placedWords: Set<string> } {
  const tokenized = words.map((w) => ({ word: w, g: splitGraphemes(w) }));
  const maxLen = Math.max(...tokenized.map((t) => t.g.length), 6);
  const size = Math.min(10, Math.max(8, maxLen + (words.length >= 6 ? 2 : 1)));
  const fillers = chooseFillerPool(words);

  let seed = hashSeed(seedKey);
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  for (let attempt = 0; attempt < 25; attempt += 1) {
    const grid: string[][] = Array.from({ length: size }, () => Array(size).fill(''));
    const placed = new Set<string>();
    // Longest words first for highest packing success
    const ordered = [...tokenized].sort((a, b) => b.g.length - a.g.length);

    for (let wi = 0; wi < ordered.length; wi += 1) {
      const { word, g } = ordered[wi];
      for (let tries = 0; tries < 90; tries += 1) {
        const [dr, dc] = tries < 40
          ? PLACE_DIRS[(wi + tries) % PLACE_DIRS.length]
          : PLACE_DIRS[Math.floor(rand() * PLACE_DIRS.length)];
        const r = Math.floor(rand() * size);
        const c = Math.floor(rand() * size);
        let fits = true;
        for (let i = 0; i < g.length; i += 1) {
          const nr = r + dr * i;
          const nc = c + dc * i;
          if (nr < 0 || nr >= size || nc < 0 || nc >= size) {
            fits = false;
            break;
          }
          if (grid[nr][nc] !== '' && grid[nr][nc] !== g[i]) {
            fits = false;
            break;
          }
        }
        if (fits) {
          for (let i = 0; i < g.length; i += 1) {
            grid[r + dr * i][c + dc * i] = g[i];
          }
          placed.add(word);
          break;
        }
      }
    }

    if (placed.size < Math.min(3, words.length)) continue;

    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        if (!grid[r][c]) {
          grid[r][c] = fillers[Math.floor(rand() * fillers.length)];
        }
      }
    }

    // Verify every placed word appears uniquely once
    const uniqueAll = ordered
      .filter((o) => placed.has(o.word))
      .every((o) => countGraphemeMatches(grid, o.g) === 1);

    if (uniqueAll || attempt === 24) {
      // Drop any word that ended up duplicated on final fallback attempt
      const cleanPlaced = new Set<string>();
      for (const o of ordered) {
        if (placed.has(o.word) && countGraphemeMatches(grid, o.g) === 1) {
          cleanPlaced.add(o.word);
        }
      }
      if (cleanPlaced.size >= Math.min(2, words.length)) {
        return { gridCells: grid, placedWords: cleanPlaced };
      }
    }
  }

  return {
    gridCells: Array.from({ length: size }, () => Array.from({ length: size }, (_, i) => fillers[i % fillers.length])),
    placedWords: new Set<string>(),
  };
}

/* ─── Public API (lazy cached) ────────────────────────────────────── */
const chapterPuzzleCache = new Map<string, LetterPuzzleItem[]>();

export function getAllPuzzleChapters(classLevel: ClassLevel): PuzzleChapter[] {
  return PRACTICE_CHAPTERS.filter((ch) => Number(ch.classLevel ?? 4) === Number(classLevel)).map(
    (ch) => ({
      id: ch.id,
      subject: toPuzzleSubject(ch.subjectLabel),
      term: ch.term,
      classLevel: Number(ch.classLevel ?? 4) as ClassLevel,
      chapterNumber: ch.chapterNumber,
      subjectLabel: ch.subjectLabel,
      title: ch.title,
      subtitle: ch.subtitle,
      emoji: ch.emoji,
      bgColor: ch.bgColor,
      accentColor: ch.accentColor,
    })
  );
}

const PUZZLE_SET_TITLES = [
  'Word Quest · Set 1',
  'Activity Search · Set 2',
  'Clue Challenge · Set 3',
  'Speed Revision · Set 4',
];

/* ─── Chapter Image Puzzle Lookup (1 per chapter across all 68 chapters) ─── */
const FALLBACK_COMPUTER_PUZZLE_IMAGES: Record<string, string> = {
  'comp-c4-ch2-customizing-windows': '/images/comp2-desktop.svg',
  'comp-c4-ch3-editing-ms-word': '/images/comp3-copypaste.svg',
  'comp-c4-ch4-formatting-ms-word': '/images/comp4-biu-color.svg',
  'comp-c4-ch5-browsing-internet': '/images/comp5-network.svg',
  'comp-c4-ch6-presentation-software': '/images/comp6-window.svg',
  'comp-c4-ch7-stepwise-thinking': '/images/comp7-dog-origami.svg',
};

function findChapterIllustrationUrl(chapterId: string): string | null {
  if (FALLBACK_COMPUTER_PUZZLE_IMAGES[chapterId]) {
    return FALLBACK_COMPUTER_PUZZLE_IMAGES[chapterId];
  }
  const lesson = LESSON_CHAPTERS.find((l) => l.id === chapterId);
  if (!lesson) return null;

  const candidates: (string | undefined)[] = [
    lesson.storyContent?.imageUrl,
    lesson.poemContent?.imageUrl,
    lesson.storyContent?.panels?.[0]?.imageUrl,
    lesson.extraPages?.find((p) => p.imageUrl)?.imageUrl,
    lesson.getSetGo?.imageUrl,
    lesson.poemContent?.secondaryImageUrl,
  ];
  for (const url of candidates) {
    if (url && url.startsWith('/images/')) return url;
  }
  return null;
}

const imagePuzzleCache = new Map<string, ImagePuzzleItem[]>();

export function getImagePuzzlesForChapter(chapter: PuzzleChapter): ImagePuzzleItem[] {
  const cached = imagePuzzleCache.get(chapter.id);
  if (cached) return cached;

  // Prefer custom dedicated jigsaw art if registered in IMAGE_PUZZLES
  const custom = IMAGE_PUZZLES.filter((p) => p.chapterId === chapter.id);
  if (custom.length > 0) {
    imagePuzzleCache.set(chapter.id, custom);
    return custom;
  }

  const imageUrl = findChapterIllustrationUrl(chapter.id);
  if (!imageUrl) {
    imagePuzzleCache.set(chapter.id, []);
    return [];
  }

  const tag =
    chapter.chapterNumber > 0
      ? `${chapter.subjectLabel} · Ch ${chapter.chapterNumber}`
      : chapter.subjectLabel;

  const generated: ImagePuzzleItem[] = [
    {
      id: `auto-img-${chapter.id}`,
      chapterId: chapter.id,
      subject: chapter.subject,
      term: chapter.term,
      classLevel: chapter.classLevel,
      subjectLabel: tag,
      title: `${chapter.title} Jigsaw`,
      subtitle: 'Piece together the story illustration with curved jigsaw pieces!',
      imageUrl,
      defaultSize: 3,
      accentColor: chapter.accentColor,
      bgColor: chapter.bgColor,
    },
  ];
  imagePuzzleCache.set(chapter.id, generated);
  return generated;
}

export function getLetterPuzzlesForChapter(chapter: PuzzleChapter): LetterPuzzleItem[] {
  const cached = chapterPuzzleCache.get(chapter.id);
  if (cached) return cached;

  const customPuzzles = LETTER_PUZZLES.filter((p) => p.chapterId === chapter.id);
  const customWords = new Set(customPuzzles.flatMap((p) => p.words.map((w) => w.word.toUpperCase())));

  const practiceChapter = PRACTICE_CHAPTERS.find((c) => c.id === chapter.id);
  const result: LetterPuzzleItem[] = [...customPuzzles];

  if (practiceChapter) {
    const allClues = extractChapterClues(practiceChapter).filter(
      (c) => !customWords.has(c.word.toUpperCase())
    );

    // Split into up to 4 puzzles (3–4 total including custom), 5–7 questions per set
    const maxAutoSets = Math.max(0, 4 - customPuzzles.length);
    const totalClues = allClues.length;
    if (totalClues >= 3 && maxAutoSets > 0) {
      let setCount = 1;
      if (totalClues >= 21) setCount = 4;
      else if (totalClues >= 14) setCount = 3;
      else if (totalClues >= 8) setCount = 2;
      setCount = Math.min(setCount, maxAutoSets);

      const perSet = Math.ceil(totalClues / setCount);
      for (let s = 0; s < setCount; s += 1) {
        const chunk = allClues.slice(s * perSet, (s + 1) * perSet).slice(0, 8);
        if (chunk.length < 3 && s > 0) continue;

        const seedKey = `${chapter.id}-set-${s + customPuzzles.length}`;
        const { gridCells, placedWords } = buildGraphemeGrid(
          chunk.map((c) => c.word),
          seedKey
        );
        const finalWords: LetterPuzzleWord[] = chunk
          .filter((c) => placedWords.has(c.word))
          .map((c, idx) => ({
            word: c.word,
            clue: c.clue,
            sourceLabel: c.sourceLabel,
            color: PILL_COLORS[idx % PILL_COLORS.length],
          }));

        if (finalWords.length < 2) continue;

        const setNumber = result.length;
        const chapterTag =
          chapter.chapterNumber > 0
            ? `Ch ${chapter.chapterNumber} · ${chapter.title}`
            : chapter.title;

        result.push({
          id: `auto-${chapter.id}-l${setNumber + 1}`,
          chapterId: chapter.id,
          subject: chapter.subject,
          term: chapter.term,
          classLevel: chapter.classLevel,
          subjectLabel: chapter.subjectLabel,
          chapterLabel: chapterTag,
          title: PUZZLE_SET_TITLES[setNumber] ?? `Word Puzzle · Set ${setNumber + 1}`,
          subtitle: `Solve ${finalWords.length} activity questions & find each answer in the grid!`,
          grid: gridCells.map((r) => r.join('')),
          gridCells,
          words: finalWords,
          accentColor: chapter.accentColor,
          bgColor: chapter.bgColor,
        });
      }
    }
  }

  chapterPuzzleCache.set(chapter.id, result);
  return result;
}
