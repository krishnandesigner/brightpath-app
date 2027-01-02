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
import { C1T1C2_HOUSE_MATCH_PAIRS, C1T1C2_QUESTIONS } from './class1Term1Chapter2Activities';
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
import { C1T1_BUS_MATCH_PAIRS, C1T1_ON_THE_BUS_QUESTIONS } from './class1Term1OnTheBusActivities';
import { C1T2C1_QUESTIONS } from './class1Term2Chapter1Activities';
import {
  C1T2C2_HAS_HAVE_MATCH,
  C1T2C2_PAIR_MATCH,
  C1T2C2_QUESTIONS,
} from './class1Term2Chapter2Activities';
import { C1T2C3_ACTION_MATCH_PAIRS, C1T2C3_QUESTIONS } from './class1Term2Chapter3Activities';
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
import { splitGraphemes } from './puzzleGenerator';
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
import {
  TREASURE_HUNT_MAPS,
  type TreasureHuntMapChapter,
  type TreasureMatchPair,
  type TreasureMcqStep,
  type TreasureStopDef,
  type TreasureSubject,
} from './treasureHuntData';
import { VEGGY_LION_QUESTIONS } from './veggyLionActivities';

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

const MATCH_PAIRS_BY_ACTIVITY: Record<string, MatchPair[]> = {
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

function toTreasureSubject(subjectLabel: string): TreasureSubject {
  if (subjectLabel === 'Hindi') return 'hindi';
  if (subjectLabel === 'Malayalam') return 'malayalam';
  if (subjectLabel === 'EVS') return 'evs';
  if (subjectLabel === 'Science') return 'science';
  if (subjectLabel === 'GK') return 'gk';
  if (subjectLabel.startsWith('Computer')) return 'computer';
  return 'english';
}

const REWARD_IMAGE_BY_SUBJECT: Record<TreasureSubject, string> = {
  english: '/images/treasure-reward-english.jpg',
  hindi: '/images/treasure-reward-hindi.jpg',
  malayalam: '/images/treasure-reward-malayalam.jpg',
  evs: '/images/treasure-reward-english.jpg',
  science: '/images/puzzle-sci-ch1-plants.jpg',
  computer: '/images/treasure-reward-ch1.jpg',
  gk: '/images/treasure-reward-english.jpg',
};

const STOP_COORDS = [
  { x: 78, y: 368 },
  { x: 266, y: 312 },
  { x: 102, y: 236 },
  { x: 264, y: 162 },
  { x: 178, y: 78 },
];

const STICKER_SETS: Record<TreasureSubject, { emoji: string; title: string; color: string }[]> = {
  english: [
    { emoji: '📚', title: 'Story Star', color: '#7C5CFC' },
    { emoji: '🪶', title: 'Golden Quill', color: '#6366F1' },
    { emoji: '🗺️', title: 'Word Explorer', color: '#0F766E' },
    { emoji: '👑', title: 'Spelling Crown', color: '#A855F7' },
    { emoji: '🌟', title: 'Champion Reader', color: '#EAB308' },
  ],
  hindi: [
    { emoji: '🪔', title: 'ज्ञान दीप', color: '#F97316' },
    { emoji: '🪷', title: 'स्वर्ण कमल', color: '#EA580C' },
    { emoji: '📜', title: 'शब्द रत्न', color: '#0D9488' },
    { emoji: '👑', title: 'भाषा मुकुट', color: '#D97706' },
    { emoji: '🌟', title: 'श्रेष्ठ विजेता', color: '#EAB308' },
  ],
  malayalam: [
    { emoji: '🌺', title: 'പൂവിളി മുദ്ര', color: '#EC4899' },
    { emoji: '✨', title: 'അറിവിൻ തിളക്കം', color: '#DB2777' },
    { emoji: '🗺️', title: 'വാക്കുരത്നം', color: '#0F766E' },
    { emoji: '👑', title: 'മലയാള മുകുടം', color: '#9333EA' },
    { emoji: '🌟', title: 'മിടുക്കൻ സ്റ്റാർ', color: '#EAB308' },
  ],
  evs: [
    { emoji: '🌱', title: 'Green Leaf', color: '#16A34A' },
    { emoji: '🦋', title: 'Nature Badge', color: '#059669' },
    { emoji: '🌍', title: 'Earth Guard', color: '#0F766E' },
    { emoji: '👑', title: 'Eco Crown', color: '#10B981' },
    { emoji: '🌟', title: 'Planet Hero', color: '#EAB308' },
  ],
  science: [
    { emoji: '🔬', title: 'Lab Spark', color: '#059669' },
    { emoji: '🌿', title: 'Leaf Badge', color: '#16A34A' },
    { emoji: '☀️', title: 'Sun Energy', color: '#D97706' },
    { emoji: '👑', title: 'Science Crown', color: '#0F766E' },
    { emoji: '🌟', title: 'Bio Champion', color: '#EAB308' },
  ],
  computer: [
    { emoji: '🧠', title: 'Tech Spark', color: '#0284C7' },
    { emoji: '⚡', title: 'Logic Gem', color: '#4F46E5' },
    { emoji: '💾', title: 'Memory Badge', color: '#0F766E' },
    { emoji: '👑', title: 'Code Crown', color: '#9333EA' },
    { emoji: '🌟', title: 'Cyber Star', color: '#EAB308' },
  ],
  gk: [
    { emoji: '🌸', title: 'Nature Spark', color: '#D97706' },
    { emoji: '🦅', title: 'Sky Watcher', color: '#0284C7' },
    { emoji: '🌾', title: 'Green Explorer', color: '#16A34A' },
    { emoji: '👑', title: 'Fact Crown', color: '#B45309' },
    { emoji: '🌟', title: 'GK Champion', color: '#EAB308' },
  ],
};

function shortIslandName(title: string): string {
  const clean = title.replace(/['’‘“”"?]/g, '').trim();
  const words = clean.split(/\s+/).slice(0, 3).join(' ');
  return `${words} Island`;
}

function toMcqStep(q: ActivityQuestion, fallbackEmoji: string): TreasureMcqStep {
  return {
    prompt: q.prompt,
    options: q.options,
    correctIndex: q.correctIndex,
    hint: q.explanation || q.ruleHint || 'Check the chapter lesson for a clue!',
    emoji: q.visualEmoji || fallbackEmoji,
  };
}

function isTrueFalseQ(q: ActivityQuestion): boolean {
  return (
    q.options.length === 2 &&
    /^(true|false|yes|no|सही|गलत|हाँ|नहीं|ശരി|തെറ്റ്)/i.test(q.options[0].trim())
  );
}

function deterministicScramble(graphemes: string[], seedStr: string): string[] {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i += 1) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  const arr = [...graphemes];
  for (let tries = 0; tries < 5; tries += 1) {
    for (let i = arr.length - 1; i > 0; i -= 1) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const j = seed % (i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    if (arr.join('') !== graphemes.join('')) break;
  }
  return arr;
}

function pickWordLock(mcqs: ActivityQuestion[], chapterId: string) {
  for (const q of mcqs) {
    const raw = q.options?.[q.correctIndex] ?? '';
    const cleaned = raw
      .replace(/^[\p{Extended_Pictographic}\p{Emoji_Presentation}✓✗•\-–—\s]+/gu, '')
      .replace(/\([^)]*\)/g, '')
      .replace(/[.,!?;:"'’“”`।|/\\]+$/g, '')
      .trim();
    if (!cleaned || /\s/.test(cleaned)) continue;
    if (/^(true|false|yes|no|all|none|both|सही|गलत|ശരി|തെറ്റ്)/i.test(cleaned)) continue;
    if (/[\d_→↔/+*]/.test(cleaned)) continue;

    const isIndic = /[\u0900-\u097F\u0D00-\u0D7F]/.test(cleaned);
    const answer = isIndic ? cleaned : cleaned.toUpperCase();
    const g = splitGraphemes(answer);
    if (g.length < 3 || g.length > 7) continue;
    if (!isIndic && !/^[A-Z]+$/.test(answer)) continue;

    // Avoid answer appearing verbatim inside prompt
    const safePrompt = isIndic
      ? q.prompt.split(answer).join('______')
      : q.prompt.replace(new RegExp(`\\b${answer}\\b`, 'gi'), '______');

    return {
      prompt: `${safePrompt} (spell the ${g.length}-letter word!)`,
      answer,
      scrambled: deterministicScramble(g, `${chapterId}-${answer}`),
      hint: q.explanation || q.ruleHint || 'Check the chapter lesson to spell this word!',
      emoji: '🔐',
    };
  }
  return null;
}

function shortText(s: string, maxLen: number): string {
  const clean = s.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 1).trim()}…`;
}

function buildAutoMap(ch: PracticeChapter): TreasureHuntMapChapter | null {
  const subject = toTreasureSubject(ch.subjectLabel);
  const allMcqs: ActivityQuestion[] = [];
  const tfQs: ActivityQuestion[] = [];
  const multiQs: ActivityQuestion[] = [];
  const rawPairs: MatchPair[] = [];

  for (const act of ch.activities) {
    if (act.type === 'match') {
      rawPairs.push(...getPairsForActivity(act.id));
    } else if (act.type === 'mcq') {
      const qs = getQuestionsForActivity(act.id).filter(
        (q) => Array.isArray(q.options) && q.options.length >= 2 && q.options[q.correctIndex]
      );
      allMcqs.push(...qs);
      for (const q of qs) {
        if (isTrueFalseQ(q)) tfQs.push(q);
        else multiQs.push(q);
      }
    }
  }

  if (allMcqs.length < 2 && rawPairs.length < 2) return null;

  // Deterministic picker that avoids reusing questions when possible
  const usedIds = new Set<string>();
  const pickMcq = (pool: ActivityQuestion[], fallbackPool: ActivityQuestion[]) => {
    const first = pool.find((q) => !usedIds.has(q.id));
    if (first) {
      usedIds.add(first.id);
      return first;
    }
    const second = fallbackPool.find((q) => !usedIds.has(q.id));
    if (second) {
      usedIds.add(second.id);
      return second;
    }
    return pool[0] ?? fallbackPool[0];
  };

  // Stop 1: Riddle MCQ
  const q1 = pickMcq(multiQs, allMcqs);
  // Stop 2: Locked Gate (2 True/False or 2 quick MCQs)
  const g1 = pickMcq(tfQs, allMcqs);
  const g2 = pickMcq(tfQs, allMcqs);
  // Stop 3: 3 Match Pairs (real match pairs first, else synthesized from distinct MCQs)
  let matchPairs: TreasureMatchPair[] = rawPairs.slice(0, 3).map((p, i) => ({
    id: p.id || `${ch.id}-mp-${i}`,
    left: shortText(p.left, 44),
    right: shortText(p.right, 44),
  }));
  if (matchPairs.length < 2) {
    const synthSource = (multiQs.length >= 3 ? multiQs : allMcqs).slice(0, 3);
    matchPairs = synthSource.map((q, i) => ({
      id: `${ch.id}-syn-${i}`,
      left: shortText(q.prompt.replace(/_{2,}/g, '___'), 42),
      right: shortText(q.options[q.correctIndex], 30),
    }));
  }
  // Stop 4: Word Lock (grapheme-safe!) OR MCQ fallback
  const wordLock = pickWordLock(
    multiQs.filter((q) => !usedIds.has(q.id)).concat(multiQs),
    ch.id
  );
  const q4Fallback = pickMcq(multiQs, allMcqs);
  // Stop 5: Boss Final Clue
  const q5 = pickMcq(multiQs, allMcqs);

  const stickers = STICKER_SETS[subject];
  const factOf = (q?: ActivityQuestion, fallback?: string) =>
    shortText(
      q?.explanation ||
        q?.ruleHint ||
        fallback ||
        `Great job exploring ${ch.title}!`,
      125
    );

  const stops: TreasureStopDef[] = [
    {
      id: 'stop-1-riddle',
      order: 1,
      type: 'riddle',
      title: 'Riddle Signpost',
      shortLabel: 'Riddle',
      lootLabel: 'Bronze Key',
      lootEmoji: '🗝️',
      coins: 25,
      ...STOP_COORDS[0],
      accentColor: '#B45309',
      bgColor: '#FEF3C7',
      surprise: { ...stickers[0], fact: factOf(q1) },
      mcq: toMcqStep(q1, '🪧'),
    },
    {
      id: 'stop-2-gate',
      order: 2,
      type: 'gate',
      title: 'Locked Gate',
      shortLabel: 'Gate',
      lootLabel: 'Silver Key',
      lootEmoji: '🔑',
      coins: 25,
      ...STOP_COORDS[1],
      accentColor: '#4338CA',
      bgColor: '#E0E7FF',
      surprise: { ...stickers[1], fact: factOf(g1) },
      gateQuestions: g2 && g2.id !== g1.id
        ? [toMcqStep(g1, '🚪'), toMcqStep(g2, '🚪')]
        : [toMcqStep(g1, '🚪')],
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
      ...STOP_COORDS[2],
      accentColor: '#0F766E',
      bgColor: '#CCFBF1',
      surprise: {
        ...stickers[2],
        fact: `You pieced together ${matchPairs.length} key facts from ${ch.title}!`,
      },
      matchPairs,
    },
    wordLock
      ? {
          id: 'stop-4-lock',
          order: 4,
          type: 'wordlock',
          title: 'Secret Word Lock',
          shortLabel: 'Word Lock',
          lootLabel: 'Chest Code',
          lootEmoji: '🔓',
          coins: 30,
          ...STOP_COORDS[3],
          accentColor: '#7E22CE',
          bgColor: '#F3E8FF',
          surprise: { ...stickers[3], fact: factOf(undefined, wordLock.hint) },
          wordLock,
        }
      : {
          id: 'stop-4-lock',
          order: 4,
          type: 'riddle',
          title: 'Secret Clue Lock',
          shortLabel: 'Clue Lock',
          lootLabel: 'Chest Code',
          lootEmoji: '🔓',
          coins: 30,
          ...STOP_COORDS[3],
          accentColor: '#7E22CE',
          bgColor: '#F3E8FF',
          surprise: { ...stickers[3], fact: factOf(q4Fallback) },
          mcq: toMcqStep(q4Fallback, '🔐'),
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
      ...STOP_COORDS[4],
      accentColor: '#B45309',
      bgColor: '#FEF08A',
      surprise: { ...stickers[4], fact: factOf(q5) },
      mcq: toMcqStep(q5, '💎'),
    },
  ];

  const islandName = shortIslandName(ch.title);

  return {
    id: ch.id,
    subject,
    term: ch.term,
    classLevel: Number(ch.classLevel ?? 4) as ClassLevel,
    chapterNumber: ch.chapterNumber,
    subjectLabel: ch.subjectLabel,
    title: ch.title,
    islandName,
    emoji: ch.emoji,
    trophyTitle: `${shortText(ch.title, 26)} Trophy`,
    trophyEmoji: '🏆',
    grandSurpriseTitle: `${ch.subjectLabel} Master Secret!`,
    grandSurpriseEmoji: ch.emoji || '🎁',
    grandSurpriseFact: factOf(q5, `You mastered every clue in ${ch.title}!`),
    grandRewardImageUrl: REWARD_IMAGE_BY_SUBJECT[subject],
    chestBonusCoins: 40,
    bgColor: ch.bgColor,
    accentColor: ch.accentColor,
    stops,
  };
}

const mapCache = new Map<number, TreasureHuntMapChapter[]>();

/**
 * Returns ALL Treasure Hunt Island maps for a given class level.
 * Preserves hand-crafted custom maps (like Computer Ch 1) first.
 */
export function getAllTreasureMaps(classLevel: ClassLevel): TreasureHuntMapChapter[] {
  const key = Number(classLevel);
  const cached = mapCache.get(key);
  if (cached) return cached;

  const customById = new Map<string, TreasureHuntMapChapter>();
  for (const m of TREASURE_HUNT_MAPS) {
    if (Number(m.classLevel) === key) {
      customById.set(m.id, m);
    }
  }

  const out: TreasureHuntMapChapter[] = [];
  const chapters = PRACTICE_CHAPTERS.filter((c) => Number(c.classLevel ?? 4) === key);

  for (const ch of chapters) {
    if (customById.has(ch.id)) {
      out.push(customById.get(ch.id)!);
      continue;
    }
    const built = buildAutoMap(ch);
    if (built) out.push(built);
  }

  mapCache.set(key, out);
  return out;
}
