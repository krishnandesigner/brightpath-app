import {
  ACTIVITY_QUESTIONS,
  PRACTICE_CHAPTERS,
  type ActivityQuestion,
  type TermLabel,
} from './chapter1Activities';
import { CHAPTER_2_QUESTIONS } from './chapter2Activities';
import { CHAPTER_3_QUESTIONS } from './chapter3Activities';
import { C1T1C1_QUESTIONS } from './class1Term1Chapter1Activities';
import { C1T1C2_QUESTIONS } from './class1Term1Chapter2Activities';
import { C1T1C3_QUESTIONS } from './class1Term1Chapter3Activities';
import { C1T1_LITTLE_RABBIT_QUESTIONS } from './class1Term1LittleRabbitActivities';
import { C1T1_ON_THE_BUS_QUESTIONS } from './class1Term1OnTheBusActivities';
import { C1T2C1_QUESTIONS } from './class1Term2Chapter1Activities';
import { C1T2C2_QUESTIONS } from './class1Term2Chapter2Activities';
import { C1T2C3_QUESTIONS } from './class1Term2Chapter3Activities';
import { C1T2_MICE_QUESTIONS } from './class1Term2MiceActivities';
import { C1T3_BIRD_SONG_QUESTIONS } from './class1Term3BirdSongActivities';
import { C1T3C1_QUESTIONS } from './class1Term3Chapter1Activities';
import { C1T3C2_QUESTIONS } from './class1Term3Chapter2Activities';
import { C1T3C3_QUESTIONS } from './class1Term3Chapter3Activities';
import { GRANNY_LAPTOP_QUESTIONS } from './grannyLaptopActivities';
import { GK_CH1_QUESTIONS } from './gkChapter1Activities';
import { GK_CH2_QUESTIONS } from './gkChapter2Activities';
import { GK_CH3_QUESTIONS } from './gkChapter3Activities';
import { GK_CH4_QUESTIONS } from './gkChapter4Activities';
import { GK_CH5_QUESTIONS } from './gkChapter5Activities';
import { GK_CH6_QUESTIONS } from './gkChapter6Activities';
import { GK_CH7_QUESTIONS } from './gkChapter7Activities';
import { GK_CH8_QUESTIONS } from './gkChapter8Activities';
import { GK_CH9_QUESTIONS } from './gkChapter9Activities';
import { GK_CH10_QUESTIONS } from './gkChapter10Activities';
import { GK_CH11_QUESTIONS } from './gkChapter11Activities';
import { GK_CH12_QUESTIONS } from './gkChapter12Activities';
import { GK_CH13_QUESTIONS } from './gkChapter13Activities';
import { GK_CH14_QUESTIONS } from './gkChapter14Activities';
import { GK_CH15_QUESTIONS } from './gkChapter15Activities';
import { GK_CH16_QUESTIONS } from './gkChapter16Activities';
import { GK_CH17_QUESTIONS } from './gkChapter17Activities';
import { GK_CH18_QUESTIONS } from './gkChapter18Activities';
import { GK_CH19_QUESTIONS } from './gkChapter19Activities';
import { GK_CH20_QUESTIONS } from './gkChapter20Activities';
import { GK_CH21_QUESTIONS } from './gkChapter21Activities';
import { GK_CH22_QUESTIONS } from './gkChapter22Activities';
import { GK_CH23_QUESTIONS } from './gkChapter23Activities';
import { GK_CH24_QUESTIONS } from './gkChapter24Activities';
import { GK_CH25_QUESTIONS } from './gkChapter25Activities';
import { GK_CH26_QUESTIONS } from './gkChapter26Activities';
import { GK_CH27_QUESTIONS } from './gkChapter27Activities';
import { GK_CH28_QUESTIONS } from './gkChapter28Activities';
import { GK_CH29_QUESTIONS } from './gkChapter29Activities';
import { GK_CH30_QUESTIONS } from './gkChapter30Activities';
import { GK_CH31_QUESTIONS } from './gkChapter31Activities';
import { GK_CH32_QUESTIONS } from './gkChapter32Activities';
import { GK_CH33_QUESTIONS } from './gkChapter33Activities';
import { GK_CH34_QUESTIONS } from './gkChapter34Activities';
import { GK_CH35_QUESTIONS } from './gkChapter35Activities';
import { GK_CH36_QUESTIONS } from './gkChapter36Activities';
import { GK_CH37_QUESTIONS } from './gkChapter37Activities';
import { SCI_CH1_QUESTIONS } from './scienceChapter1Activities';
import { SCI_CH2_QUESTIONS } from './scienceChapter2Activities';
import { SCI_CH3_QUESTIONS } from './scienceChapter3Activities';
import { SCI_CH4_QUESTIONS } from './scienceChapter4Activities';
import { SCI_CH5_QUESTIONS } from './scienceChapter5Activities';
import { SCI_T2_CH1_QUESTIONS } from './scienceTerm2Chapter1Activities';
import { SCI_T2_CH2_QUESTIONS } from './scienceTerm2Chapter2Activities';
import { SCI_T2_CH3_QUESTIONS } from './scienceTerm2Chapter3Activities';
import { SCI_T2_CH4_QUESTIONS } from './scienceTerm2Chapter4Activities';
import { SCI_T3_CH1_QUESTIONS } from './scienceTerm3Chapter1Activities';
import { SCI_T3_CH2_QUESTIONS } from './scienceTerm3Chapter2Activities';
import { SCI_T3_CH3_QUESTIONS } from './scienceTerm3Chapter3Activities';
import { SCI_T3_CH4_QUESTIONS } from './scienceTerm3Chapter4Activities';
import { HINDI_CH1_QUESTIONS } from './hindiChapter1Activities';
import { HINDI_CH2_QUESTIONS } from './hindiChapter2Activities';
import { HINDI_CH3_QUESTIONS } from './hindiChapter3Activities';
import { HINDI_CH4_QUESTIONS } from './hindiChapter4Activities';
import { HINDI_CH5_QUESTIONS } from './hindiChapter5Activities';
import { HINDI_CH6_QUESTIONS } from './hindiChapter6Activities';
import { HINDI_CH7_QUESTIONS } from './hindiChapter7Activities';
import { HINDI_CH8_QUESTIONS } from './hindiChapter8Activities';
import { HINDI_CH9_QUESTIONS } from './hindiChapter9Activities';
import { HINDI_CH10_QUESTIONS } from './hindiChapter10Activities';
import { HINDI_CH11_QUESTIONS } from './hindiChapter11Activities';
import { HINDI_CH12_QUESTIONS } from './hindiChapter12Activities';
import { HINDI_CH13_QUESTIONS } from './hindiChapter13Activities';
import { HINDI_CH14_QUESTIONS } from './hindiChapter14Activities';
import { HINDI_CH15_QUESTIONS } from './hindiChapter15Activities';
import { HINDI_CH16_QUESTIONS } from './hindiChapter16Activities';
import { SILENT_SNAKE_QUESTIONS } from './silentSnakeActivities';
import { STORY_BOAT_QUESTIONS } from './storyBoatActivities';
import { TERM1_CH1_QUESTIONS } from './term1Chapter1Activities';
import { TERM1_CH2_QUESTIONS } from './term1Chapter2Activities';
import { TERM1_CH3_QUESTIONS } from './term1Chapter3Activities';
import { TERM1_CH4_QUESTIONS } from './term1Chapter4Activities';
import { TERM2_CH1_QUESTIONS } from './term2Chapter1Activities';
import { TERM2_CH2_QUESTIONS } from './term2Chapter2Activities';
import { TERM2_CH3_QUESTIONS } from './term2Chapter3Activities';
import { VEGGY_LION_QUESTIONS } from './veggyLionActivities';

export interface ChallengeQuestionItem {
  id: string;
  classLevel: number;
  subject: string;
  term?: TermLabel | (string & {});
  termShort: string;
  chapterId: string;
  chapterTag: string;
  chapterTitle: string;
  prompt: string;
  visualEmoji: string;
  imageUrl?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const ALL_ACTIVITY_QUESTION_MAPS: Record<string, ActivityQuestion[]> = {
  ...ACTIVITY_QUESTIONS,
  ...CHAPTER_2_QUESTIONS,
  ...CHAPTER_3_QUESTIONS,
  ...C1T1C1_QUESTIONS,
  ...C1T1C2_QUESTIONS,
  ...C1T1C3_QUESTIONS,
  ...C1T1_LITTLE_RABBIT_QUESTIONS,
  ...C1T1_ON_THE_BUS_QUESTIONS,
  ...C1T2C1_QUESTIONS,
  ...C1T2C2_QUESTIONS,
  ...C1T2C3_QUESTIONS,
  ...C1T2_MICE_QUESTIONS,
  ...C1T3_BIRD_SONG_QUESTIONS,
  ...C1T3C1_QUESTIONS,
  ...C1T3C2_QUESTIONS,
  ...C1T3C3_QUESTIONS,
  ...GRANNY_LAPTOP_QUESTIONS,
  ...GK_CH1_QUESTIONS,
  ...GK_CH2_QUESTIONS,
  ...GK_CH3_QUESTIONS,
  ...GK_CH4_QUESTIONS,
  ...GK_CH5_QUESTIONS,
  ...GK_CH6_QUESTIONS,
  ...GK_CH7_QUESTIONS,
  ...GK_CH8_QUESTIONS,
  ...GK_CH9_QUESTIONS,
  ...GK_CH10_QUESTIONS,
  ...GK_CH11_QUESTIONS,
  ...GK_CH12_QUESTIONS,
  ...GK_CH13_QUESTIONS,
  ...GK_CH14_QUESTIONS,
  ...GK_CH15_QUESTIONS,
  ...GK_CH16_QUESTIONS,
  ...GK_CH17_QUESTIONS,
  ...GK_CH18_QUESTIONS,
  ...GK_CH19_QUESTIONS,
  ...GK_CH20_QUESTIONS,
  ...GK_CH21_QUESTIONS,
  ...GK_CH22_QUESTIONS,
  ...GK_CH23_QUESTIONS,
  ...GK_CH24_QUESTIONS,
  ...GK_CH25_QUESTIONS,
  ...GK_CH26_QUESTIONS,
  ...GK_CH27_QUESTIONS,
  ...GK_CH28_QUESTIONS,
  ...GK_CH29_QUESTIONS,
  ...GK_CH30_QUESTIONS,
  ...GK_CH31_QUESTIONS,
  ...GK_CH32_QUESTIONS,
  ...GK_CH33_QUESTIONS,
  ...GK_CH34_QUESTIONS,
  ...GK_CH35_QUESTIONS,
  ...GK_CH36_QUESTIONS,
  ...GK_CH37_QUESTIONS,
  ...SCI_CH1_QUESTIONS,
  ...SCI_CH2_QUESTIONS,
  ...SCI_CH3_QUESTIONS,
  ...SCI_CH4_QUESTIONS,
  ...SCI_CH5_QUESTIONS,
  ...SCI_T2_CH1_QUESTIONS,
  ...SCI_T2_CH2_QUESTIONS,
  ...SCI_T2_CH3_QUESTIONS,
  ...SCI_T2_CH4_QUESTIONS,
  ...SCI_T3_CH1_QUESTIONS,
  ...SCI_T3_CH2_QUESTIONS,
  ...SCI_T3_CH3_QUESTIONS,
  ...SCI_T3_CH4_QUESTIONS,
  ...HINDI_CH1_QUESTIONS,
  ...HINDI_CH2_QUESTIONS,
  ...HINDI_CH3_QUESTIONS,
  ...HINDI_CH4_QUESTIONS,
  ...HINDI_CH5_QUESTIONS,
  ...HINDI_CH6_QUESTIONS,
  ...HINDI_CH7_QUESTIONS,
  ...HINDI_CH8_QUESTIONS,
  ...HINDI_CH9_QUESTIONS,
  ...HINDI_CH10_QUESTIONS,
  ...HINDI_CH11_QUESTIONS,
  ...HINDI_CH12_QUESTIONS,
  ...HINDI_CH13_QUESTIONS,
  ...HINDI_CH14_QUESTIONS,
  ...HINDI_CH15_QUESTIONS,
  ...HINDI_CH16_QUESTIONS,
  ...SILENT_SNAKE_QUESTIONS,
  ...STORY_BOAT_QUESTIONS,
  ...TERM1_CH1_QUESTIONS,
  ...TERM1_CH2_QUESTIONS,
  ...TERM1_CH3_QUESTIONS,
  ...TERM1_CH4_QUESTIONS,
  ...TERM2_CH1_QUESTIONS,
  ...TERM2_CH2_QUESTIONS,
  ...TERM2_CH3_QUESTIONS,
  ...VEGGY_LION_QUESTIONS,
};

export interface ChallengeChapterMeta {
  id: string;
  classLevel: number;
  subject: string;
  term?: TermLabel | (string & {});
  termShort: string;
  chapterTag: string;
  title: string;
  emoji: string;
  questionCount: number;
}

export const CHALLENGE_QUESTION_POOL: ChallengeQuestionItem[] = [];
export const CHALLENGE_CHAPTERS: ChallengeChapterMeta[] = [];

for (const ch of PRACTICE_CHAPTERS) {
  const subject =
    ch.subjectLabel === 'Hindi'
      ? 'Hindi'
      : ch.subjectLabel === 'GK'
        ? 'GK'
        : ch.subjectLabel === 'Science'
          ? 'Science'
          : 'English';
  const termShort = ch.term ? ch.term.replace('Ribbon Term ', 'Ribbon ') : subject;
  const chapterTag = ch.chapterNumber > 0 ? `Ch ${ch.chapterNumber}` : 'Poem';
  let count = 0;

  for (const act of ch.activities) {
    if (act.type !== 'mcq') continue;
    const qs = ALL_ACTIVITY_QUESTION_MAPS[act.id] ?? [];
    for (const q of qs) {
      CHALLENGE_QUESTION_POOL.push({
        id: `${ch.id}-${q.id}`,
        classLevel: ch.classLevel ?? 4,
        subject,
        term: ch.term,
        termShort,
        chapterId: ch.id,
        chapterTag,
        chapterTitle: ch.title,
        prompt: q.prompt,
        visualEmoji: q.visualEmoji ?? ch.emoji,
        imageUrl: q.imageUrl,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
      });
      count += 1;
    }
  }

  if (count > 0) {
    CHALLENGE_CHAPTERS.push({
      id: ch.id,
      classLevel: ch.classLevel ?? 4,
      subject,
      term: ch.term,
      termShort,
      chapterTag,
      title: ch.title,
      emoji: ch.emoji,
      questionCount: count,
    });
  }
}

export const CHALLENGE_TERMS: TermLabel[] = [
  'Ribbon Term 1',
  'Ribbon Term 2',
  'Ribbon Term 3',
];

export const CHALLENGE_SUBJECTS: string[] = ['English', 'Malayalam', 'Hindi', 'Science', 'GK'];
