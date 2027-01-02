import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  Lightbulb,
  RotateCcw,
  Volume2,
  XCircle,
} from 'lucide-react';
import {
  isSpeechSynthesisSupported,
  playNaturalSpeech,
  stopSpeaking,
} from '../utils/speech';
import {
  ACTIVITY_QUESTIONS,
  HAND_MATCH_PAIRS,
  PRACTICE_CHAPTERS,
  STORY_ORDER_ITEMS,
  type ActivityMeta,
  type MatchPair,
  type OrderItem,
  type PracticeChapter,
  type TermLabel,
} from '../data/chapter1Activities';
import { CHAPTER_2_QUESTIONS } from '../data/chapter2Activities';
import { CHAPTER_3_QUESTIONS } from '../data/chapter3Activities';
import {
  C1T1C1_ACTION_MATCH_PAIRS,
  C1T1C1_PARTY_MATCH_PAIRS,
  C1T1C1_QUESTIONS,
  C1T1C1_SENTENCE_MATCH_PAIRS,
} from '../data/class1Term1Chapter1Activities';
import {
  C1T1C2_HOUSE_MATCH_PAIRS,
  C1T1C2_QUESTIONS,
} from '../data/class1Term1Chapter2Activities';
import {
  C1T1C3_BABY_MATCH_PAIRS,
  C1T1C3_CHILDREN_MATCH_PAIRS,
  C1T1C3_GENDER_MATCH_PAIRS,
  C1T1C3_OBJECT_MATCH_PAIRS,
  C1T1C3_OPPOSITES_MATCH_PAIRS,
  C1T1C3_QUESTIONS,
} from '../data/class1Term1Chapter3Activities';
import {
  C1T1_LITTLE_RABBIT_QUESTIONS,
  C1T1_RABBIT_ACTION_MATCH_PAIRS,
} from '../data/class1Term1LittleRabbitActivities';
import {
  C1T1_BUS_MATCH_PAIRS,
  C1T1_ON_THE_BUS_QUESTIONS,
} from '../data/class1Term1OnTheBusActivities';
import { C1T2C1_QUESTIONS } from '../data/class1Term2Chapter1Activities';
import {
  C1T2C2_HAS_HAVE_MATCH,
  C1T2C2_PAIR_MATCH,
  C1T2C2_QUESTIONS,
} from '../data/class1Term2Chapter2Activities';
import {
  C1T2C3_ACTION_MATCH_PAIRS,
  C1T2C3_QUESTIONS,
  C1T2C3_STORY_ORDER_ITEMS,
} from '../data/class1Term2Chapter3Activities';
import { C1T2_MICE_QUESTIONS } from '../data/class1Term2MiceActivities';
import {
  C1T3_BIRD_ACTION_MATCH_PAIRS,
  C1T3_BIRD_SONG_QUESTIONS,
} from '../data/class1Term3BirdSongActivities';
import {
  C1T3C1_FOOD_MATCH_PAIRS,
  C1T3C1_OPPOSITES_MATCH_PAIRS,
  C1T3C1_QUESTIONS,
  C1T3C1_RHYME_MATCH_PAIRS,
} from '../data/class1Term3Chapter1Activities';
import {
  C1T3C2_JUMBLE_MATCH_PAIRS,
  C1T3C2_QUESTIONS,
  C1T3C2_WORKPLACE_MATCH_PAIRS,
} from '../data/class1Term3Chapter2Activities';
import {
  C1T3C3_COMPOUND_MATCH_PAIRS,
  C1T3C3_DESCRIBE_MATCH_PAIRS,
  C1T3C3_QUESTIONS,
} from '../data/class1Term3Chapter3Activities';
import {
  COMP_CH1_MATCH_PAIRS,
  COMP_CH1_QUESTIONS,
} from '../data/computerChapter1Activities';
import {
  COMP_CH2_QUESTIONS,
  COMP_CH2_SHORTCUT_PAIRS,
} from '../data/computerChapter2Activities';
import { COMP_CH3_QUESTIONS } from '../data/computerChapter3Activities';
import { COMP_CH4_QUESTIONS } from '../data/computerChapter4Activities';
import { COMP_CH5_QUESTIONS } from '../data/computerChapter5Activities';
import { COMP_CH6_QUESTIONS } from '../data/computerChapter6Activities';
import { COMP_CH7_QUESTIONS } from '../data/computerChapter7Activities';
import { COMP_CH8_QUESTIONS } from '../data/computerChapter8Activities';
import { COMP_EXTRAS_QUESTIONS } from '../data/computerExtrasActivities';
import { COMP_TEST_PAPERS_QUESTIONS } from '../data/computerTestPapersActivities';
import { GRANNY_LAPTOP_QUESTIONS } from '../data/grannyLaptopActivities';
import { GK_CH1_MATCH_PAIRS, GK_CH1_QUESTIONS } from '../data/gkChapter1Activities';
import { GK_CH2_MATCH_PAIRS, GK_CH2_QUESTIONS } from '../data/gkChapter2Activities';
import { GK_CH3_MATCH_PAIRS, GK_CH3_QUESTIONS } from '../data/gkChapter3Activities';
import { GK_CH4_MATCH_PAIRS, GK_CH4_QUESTIONS } from '../data/gkChapter4Activities';
import { GK_CH5_MATCH_PAIRS, GK_CH5_QUESTIONS } from '../data/gkChapter5Activities';
import { GK_CH6_MATCH_PAIRS, GK_CH6_QUESTIONS } from '../data/gkChapter6Activities';
import { GK_CH7_MATCH_PAIRS, GK_CH7_QUESTIONS } from '../data/gkChapter7Activities';
import { GK_CH8_MATCH_PAIRS, GK_CH8_QUESTIONS } from '../data/gkChapter8Activities';
import { GK_CH9_MATCH_PAIRS, GK_CH9_QUESTIONS } from '../data/gkChapter9Activities';
import { GK_CH10_MATCH_PAIRS, GK_CH10_QUESTIONS } from '../data/gkChapter10Activities';
import { GK_CH11_MATCH_PAIRS, GK_CH11_QUESTIONS } from '../data/gkChapter11Activities';
import { GK_CH12_MATCH_PAIRS, GK_CH12_QUESTIONS } from '../data/gkChapter12Activities';
import { GK_CH13_MATCH_PAIRS, GK_CH13_QUESTIONS } from '../data/gkChapter13Activities';
import { GK_CH14_MATCH_PAIRS, GK_CH14_QUESTIONS } from '../data/gkChapter14Activities';
import { GK_CH15_MATCH_PAIRS, GK_CH15_QUESTIONS } from '../data/gkChapter15Activities';
import { GK_CH16_MATCH_PAIRS, GK_CH16_QUESTIONS } from '../data/gkChapter16Activities';
import { GK_CH17_MATCH_PAIRS, GK_CH17_QUESTIONS } from '../data/gkChapter17Activities';
import { GK_CH18_MATCH_PAIRS, GK_CH18_QUESTIONS } from '../data/gkChapter18Activities';
import { GK_CH19_MATCH_PAIRS, GK_CH19_QUESTIONS } from '../data/gkChapter19Activities';
import { GK_CH20_MATCH_PAIRS, GK_CH20_QUESTIONS } from '../data/gkChapter20Activities';
import { GK_CH21_MATCH_PAIRS, GK_CH21_QUESTIONS } from '../data/gkChapter21Activities';
import { GK_CH22_MATCH_PAIRS, GK_CH22_QUESTIONS } from '../data/gkChapter22Activities';
import { GK_CH23_MATCH_PAIRS, GK_CH23_QUESTIONS } from '../data/gkChapter23Activities';
import { GK_CH24_MATCH_PAIRS, GK_CH24_QUESTIONS } from '../data/gkChapter24Activities';
import { GK_CH25_MATCH_PAIRS, GK_CH25_QUESTIONS } from '../data/gkChapter25Activities';
import { GK_CH26_MATCH_PAIRS, GK_CH26_QUESTIONS } from '../data/gkChapter26Activities';
import { GK_CH27_MATCH_PAIRS, GK_CH27_QUESTIONS } from '../data/gkChapter27Activities';
import { GK_CH28_MATCH_PAIRS, GK_CH28_QUESTIONS } from '../data/gkChapter28Activities';
import { GK_CH29_MATCH_PAIRS, GK_CH29_QUESTIONS } from '../data/gkChapter29Activities';
import { GK_CH30_MATCH_PAIRS, GK_CH30_QUESTIONS } from '../data/gkChapter30Activities';
import { GK_CH31_MATCH_PAIRS, GK_CH31_QUESTIONS } from '../data/gkChapter31Activities';
import { GK_CH32_MATCH_PAIRS, GK_CH32_QUESTIONS } from '../data/gkChapter32Activities';
import { GK_CH33_MATCH_PAIRS, GK_CH33_QUESTIONS } from '../data/gkChapter33Activities';
import { GK_CH34_QUESTIONS } from '../data/gkChapter34Activities';
import { GK_CH35_QUESTIONS } from '../data/gkChapter35Activities';
import { GK_CH36_MATCH_PAIRS, GK_CH36_QUESTIONS } from '../data/gkChapter36Activities';
import { GK_CH37_QUESTIONS } from '../data/gkChapter37Activities';
import {
  SCI_CH1_MATCH_PAIRS,
  SCI_CH1_QUESTIONS,
} from '../data/scienceChapter1Activities';
import {
  SCI_CH2_MATCH_PAIRS,
  SCI_CH2_QUESTIONS,
} from '../data/scienceChapter2Activities';
import {
  SCI_CH3_MATCH_PAIRS,
  SCI_CH3_QUESTIONS,
} from '../data/scienceChapter3Activities';
import {
  SCI_CH4_MATCH_PAIRS,
  SCI_CH4_QUESTIONS,
} from '../data/scienceChapter4Activities';
import {
  SCI_CH5_MATCH_PAIRS,
  SCI_CH5_QUESTIONS,
} from '../data/scienceChapter5Activities';
import {
  SCI_T2_CH1_MATCH_PAIRS,
  SCI_T2_CH1_QUESTIONS,
} from '../data/scienceTerm2Chapter1Activities';
import {
  SCI_T2_CH2_MATCH_PAIRS,
  SCI_T2_CH2_QUESTIONS,
} from '../data/scienceTerm2Chapter2Activities';
import {
  SCI_T2_CH3_MATCH_PAIRS,
  SCI_T2_CH3_QUESTIONS,
} from '../data/scienceTerm2Chapter3Activities';
import {
  SCI_T2_CH4_MATCH_PAIRS,
  SCI_T2_CH4_QUESTIONS,
} from '../data/scienceTerm2Chapter4Activities';
import {
  SCI_T3_CH1_GET_SET_MATCH_PAIRS,
  SCI_T3_CH1_MATCH_PAIRS,
  SCI_T3_CH1_QUESTIONS,
} from '../data/scienceTerm3Chapter1Activities';
import {
  SCI_T3_CH2_MATCH_PAIRS,
  SCI_T3_CH2_QUESTIONS,
} from '../data/scienceTerm3Chapter2Activities';
import {
  SCI_T3_CH3_MATCH_PAIRS,
  SCI_T3_CH3_QUESTIONS,
} from '../data/scienceTerm3Chapter3Activities';
import {
  SCI_T3_CH4_MATCH_PAIRS,
  SCI_T3_CH4_QUESTIONS,
} from '../data/scienceTerm3Chapter4Activities';
import { HINDI_CH1_QUESTIONS } from '../data/hindiChapter1Activities';
import { HINDI_CH2_QUESTIONS } from '../data/hindiChapter2Activities';
import { HINDI_CH3_QUESTIONS } from '../data/hindiChapter3Activities';
import {
  DIWALI_MATCH_PAIRS,
  HINDI_CH4_QUESTIONS,
} from '../data/hindiChapter4Activities';
import { HINDI_CH5_QUESTIONS } from '../data/hindiChapter5Activities';
import { HINDI_CH6_QUESTIONS } from '../data/hindiChapter6Activities';
import {
  DEEPAK_MATCH_PAIRS,
  HINDI_CH7_QUESTIONS,
} from '../data/hindiChapter7Activities';
import { HINDI_CH8_QUESTIONS } from '../data/hindiChapter8Activities';
import { HINDI_CH9_QUESTIONS } from '../data/hindiChapter9Activities';
import { HINDI_CH10_QUESTIONS } from '../data/hindiChapter10Activities';
import { HINDI_CH11_QUESTIONS } from '../data/hindiChapter11Activities';
import {
  HINDI_CH12_QUESTIONS,
  SWASTH_MATCH_PAIRS,
} from '../data/hindiChapter12Activities';
import { HINDI_CH13_QUESTIONS } from '../data/hindiChapter13Activities';
import { HINDI_CH14_QUESTIONS } from '../data/hindiChapter14Activities';
import { HINDI_CH15_QUESTIONS } from '../data/hindiChapter15Activities';
import { HINDI_CH16_QUESTIONS } from '../data/hindiChapter16Activities';
import {
  ML_CH1_MATCH_PAIRS,
  ML_CH1_QUESTIONS,
} from '../data/malayalamChapter1Activities';
import {
  ML_CH2_MATCH_PAIRS,
  ML_CH2_QUESTIONS,
} from '../data/malayalamChapter2Activities';
import {
  ML_CH3_MATCH_PAIRS,
  ML_CH3_QUESTIONS,
} from '../data/malayalamChapter3Activities';
import {
  ML_CH4_MATCH_PAIRS,
  ML_CH4_QUESTIONS,
} from '../data/malayalamChapter4Activities';
import { ML_CH5_QUESTIONS } from '../data/malayalamChapter5Activities';
import { ML_CH6_QUESTIONS } from '../data/malayalamChapter6Activities';
import {
  ML_CH7_MATCH_PAIRS,
  ML_CH7_QUESTIONS,
} from '../data/malayalamChapter7Activities';
import { ML_CH8_QUESTIONS } from '../data/malayalamChapter8Activities';
import { ML_CH9_QUESTIONS } from '../data/malayalamChapter9Activities';
import { ML_CH10_QUESTIONS } from '../data/malayalamChapter10Activities';
import { ML_CH11_QUESTIONS } from '../data/malayalamChapter11Activities';
import {
  ML_CH12_MATCH_PAIRS,
  ML_CH12_QUESTIONS,
} from '../data/malayalamChapter12Activities';
import { ML_CH13_QUESTIONS } from '../data/malayalamChapter13Activities';
import { ML_CH14_QUESTIONS } from '../data/malayalamChapter14Activities';
import {
  ML_CH15_MATCH_PAIRS,
  ML_CH15_QUESTIONS,
} from '../data/malayalamChapter15Activities';
import {
  SILENT_SNAKE_QUESTIONS,
  SNAKE_MOVEMENT_PAIRS,
  SNAKE_SOUND_PAIRS,
} from '../data/silentSnakeActivities';
import { STORY_BOAT_QUESTIONS } from '../data/storyBoatActivities';
import { TERM1_CH1_QUESTIONS } from '../data/term1Chapter1Activities';
import {
  TERM1_CH2_ORDER_ITEMS,
  TERM1_CH2_QUESTIONS,
} from '../data/term1Chapter2Activities';
import { TERM1_CH3_QUESTIONS } from '../data/term1Chapter3Activities';
import { TERM1_CH4_QUESTIONS } from '../data/term1Chapter4Activities';
import {
  BIRD_MATCH_PAIRS,
  TERM2_CH1_QUESTIONS,
} from '../data/term2Chapter1Activities';
import { TERM2_CH2_QUESTIONS } from '../data/term2Chapter2Activities';
import {
  SPORTSWOMEN_MATCH_PAIRS,
  TERM2_CH3_QUESTIONS,
} from '../data/term2Chapter3Activities';
import { VEGGY_LION_QUESTIONS } from '../data/veggyLionActivities';
import { QUIZ_QUESTIONS } from '../data/syllabusData';
import type { PublishedChapterRecord } from '../services/apiClient';
import type { SubjectId } from '../types/domain';

interface PracticeViewProps {
  studentClassLevel?: number;
  extraDbChapters?: PublishedChapterRecord[];
  excludedBuiltInIds?: string[];
  onBack: () => void;
  onFinishQuiz: (
    subjectId: SubjectId,
    score: number,
    total: number,
    xp: number,
    details?: {
      chapterId?: string;
      chapterTitle?: string;
      chapterContext?: string;
      activityId?: string;
      activityBadge?: string;
      activityTitle?: string;
      activitySubtitle?: string;
      emoji?: string;
      bgColor?: string;
      accentColor?: string;
    }
  ) => void;
}

export function PracticeView({
  studentClassLevel = 4,
  extraDbChapters = [],
  excludedBuiltInIds = [],
  onBack,
  onFinishQuiz,
}: PracticeViewProps) {
  const [selectedSubject, setSelectedSubject] = useState<string>('english');
  const [selectedTerm, setSelectedTerm] = useState<string>('');
  const [selectedChapter, setSelectedChapter] = useState<PracticeChapter | null>(null);
  const [activeActivity, setActiveActivity] = useState<ActivityMeta | null>(null);

  const dbPracticeData = useMemo(() => {
    const chapters: PracticeChapter[] = [];
    const mcqMap: Record<
      string,
      {
        id: string;
        sectionLabel: string;
        prompt: string;
        visualEmoji: string;
        imageUrl?: string;
        ruleHint: string;
        options: string[];
        correctIndex: number;
        explanation: string;
        xp: number;
      }[]
    > = {};
    const ribbonMap: Record<string, TermLabel> = {
      'Ribbon 1': 'Ribbon Term 1',
      'Ribbon 2': 'Ribbon Term 2',
      'Ribbon 3': 'Ribbon Term 3',
    };
    for (const ch of extraDbChapters) {
      const acts = (ch.activities ?? []).filter((a) => (a.questions?.length ?? 0) > 0);
      if (acts.length === 0) continue;
      const mappedActs: ActivityMeta[] = acts.map((a, idx) => {
        const actId = a.id || `db-act-${ch.id}-${idx}`;
        mcqMap[actId] = a.questions.map((q, qi) => ({
          id: q.id || `${actId}-q${qi}`,
          sectionLabel: a.title,
          prompt: q.prompt,
          visualEmoji: ch.emoji || '📘',
          imageUrl: q.imageUrl,
          ruleHint: `From ${ch.title}`,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation || 'Check the chapter reading page to review.',
          xp: q.xp ?? 15,
        }));
        return {
          id: actId,
          badge: a.badge || String.fromCharCode(65 + idx),
          title: a.title,
          subtitle: a.subtitle || `${a.questions.length} interactive questions`,
          type: 'mcq',
          countLabel: `${a.questions.length} Qs`,
          emoji: ch.emoji || '📝',
          bgColor: '#EEF6F1',
          accentColor: '#4E8A6E',
        };
      });
      chapters.push({
        id: ch.id,
        chapterNumber: ch.chapterNumber,
        term: ch.ribbon
          ? (ribbonMap[ch.ribbon] ?? ch.ribbon)
          : ch.term?.trim() || undefined,
        subjectLabel:
          ch.subjectSlug === 'hindi'
            ? 'Hindi'
            : ch.subjectSlug === 'malayalam'
              ? 'Malayalam'
              : ch.subjectSlug === 'evs'
                ? 'EVS'
                : ch.subjectSlug === 'computer'
                  ? 'Computer'
                  : ch.subjectSlug === 'gk'
                    ? 'GK'
                    : ch.subjectSlug === 'maths'
                      ? 'Maths'
                      : ch.subjectSlug === 'science'
                        ? 'Science'
                        : ch.subjectSlug === 'social'
                          ? 'Social'
                          : 'English',
        title: ch.title,
        subtitle: ch.subtitle || ch.term,
        emoji: ch.emoji || '📖',
        bgColor: '#EEF6F1',
        accentColor: '#4E8A6E',
        activities: mappedActs,
      });
    }
    return { chapters, mcqMap };
  }, [extraDbChapters]);

  const allPracticeChapters = [
    ...PRACTICE_CHAPTERS.filter(
      (c) =>
        Number(c.classLevel ?? 4) === Number(studentClassLevel) &&
        !excludedBuiltInIds.includes(c.id)
    ),
    ...dbPracticeData.chapters,
  ];

  const practiceSubjectMeta: {
    id: string;
    label: string;
    emoji: string;
    matches: (ch: PracticeChapter) => boolean;
    activeClass: string;
    inactiveClass: string;
  }[] = [
    {
      id: 'english',
      label: 'English',
      emoji: '📖',
      matches: (ch) => ch.subjectLabel.startsWith('English'),
      activeClass: 'bp-hero-gradient text-white shadow-[0_6px_14px_rgba(111,82,245,0.3)]',
      inactiveClass: 'border border-[#E5DCFF] bg-white text-[#53587A] hover:bg-[#F3EEFF]',
    },
    {
      id: 'hindi',
      label: 'Hindi',
      emoji: '🪔',
      matches: (ch) => ch.subjectLabel === 'Hindi',
      activeClass: 'bg-gradient-to-r from-[#FF8C42] to-[#F26419] text-white shadow-[0_6px_14px_rgba(242,100,25,0.3)]',
      inactiveClass: 'border border-[#FFE0C4] bg-white text-[#53587A] hover:bg-[#FFF4EA]',
    },
    {
      id: 'malayalam',
      label: 'Malayalam',
      emoji: '🌺',
      matches: (ch) => ch.subjectLabel === 'Malayalam',
      activeClass: 'bg-gradient-to-r from-[#EC4899] to-[#D946EF] text-white shadow-[0_6px_14px_rgba(236,72,153,0.3)]',
      inactiveClass: 'border border-[#FFD0E6] bg-white text-[#53587A] hover:bg-[#FFF0F7]',
    },
    {
      id: 'evs',
      label: 'EVS',
      emoji: '🌱',
      matches: (ch) => ch.subjectLabel === 'EVS',
      activeClass: 'bg-gradient-to-r from-[#34C77B] to-[#1FA463] text-white shadow-[0_6px_14px_rgba(31,164,99,0.3)]',
      inactiveClass: 'border border-[#C9EEDB] bg-white text-[#53587A] hover:bg-[#ECFAF2]',
    },
    {
      id: 'computer',
      label: 'Computer',
      emoji: '💻',
      matches: (ch) => ch.subjectLabel.startsWith('Computer'),
      activeClass: 'bg-gradient-to-r from-[#38BDF8] to-[#0284C7] text-white shadow-[0_6px_14px_rgba(2,132,199,0.3)]',
      inactiveClass: 'border border-[#BFE6FF] bg-white text-[#53587A] hover:bg-[#EFF8FF]',
    },
    {
      id: 'gk',
      label: 'GK',
      emoji: '🌍',
      matches: (ch) => ch.subjectLabel === 'GK',
      activeClass: 'bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white shadow-[0_6px_14px_rgba(217,119,6,0.3)]',
      inactiveClass: 'border border-[#FDE68A] bg-white text-[#53587A] hover:bg-[#FFFBEB]',
    },
    {
      id: 'maths',
      label: 'Maths',
      emoji: '🔢',
      matches: (ch) => ch.subjectLabel === 'Maths',
      activeClass: 'bg-gradient-to-r from-[#3B82F6] to-[#1D4ED8] text-white shadow-[0_6px_14px_rgba(29,78,216,0.3)]',
      inactiveClass: 'border border-[#BFDBFE] bg-white text-[#53587A] hover:bg-[#EFF6FF]',
    },
    {
      id: 'science',
      label: 'Science',
      emoji: '🔬',
      matches: (ch) => ch.subjectLabel === 'Science',
      activeClass: 'bg-gradient-to-r from-[#10B981] to-[#047857] text-white shadow-[0_6px_14px_rgba(4,120,87,0.3)]',
      inactiveClass: 'border border-[#A7F3D0] bg-white text-[#53587A] hover:bg-[#ECFDF5]',
    },
    {
      id: 'social',
      label: 'Social',
      emoji: '🗺️',
      matches: (ch) => ch.subjectLabel === 'Social',
      activeClass: 'bg-gradient-to-r from-[#F97316] to-[#C2410C] text-white shadow-[0_6px_14px_rgba(194,65,12,0.3)]',
      inactiveClass: 'border border-[#FED7AA] bg-white text-[#53587A] hover:bg-[#FFF7ED]',
    },
  ];

  const availableSubjects = practiceSubjectMeta.filter((s) =>
    allPracticeChapters.some(s.matches)
  );
  const effectiveSubjectMeta =
    availableSubjects.find((s) => s.id === selectedSubject) ??
    availableSubjects[0] ??
    null;

  const subjectChapters = effectiveSubjectMeta
    ? allPracticeChapters.filter(effectiveSubjectMeta.matches)
    : [];

  const availableTerms = Array.from(
    new Set(
      subjectChapters
        .map((ch) => ch.term?.trim())
        .filter((t): t is string => Boolean(t))
    )
  ).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

  const effectiveTerm =
    availableTerms.length > 0 && availableTerms.includes(selectedTerm)
      ? selectedTerm
      : (availableTerms[0] ?? '');

  const visibleChapters = subjectChapters.filter(
    (ch) =>
      availableTerms.length === 0 ||
      !ch.term?.trim() ||
      ch.term.trim() === effectiveTerm
  );

  // Step 1: Choose Chapter
  if (!selectedChapter && !activeActivity) {
    return (
      <div className="mx-auto w-full max-w-3xl px-5 pt-safe pb-28 sm:px-6 md:pt-8 animate-fade-up">
        <div className="flex items-center gap-3 py-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to dashboard"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FA] text-[#374151] transition hover:bg-[#E8EEF5]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="font-display text-xl font-extrabold text-[#1F2937]">
              Activities · Class {studentClassLevel} ICSE
            </h1>
            <p className="text-xs font-medium text-[#6B7280]">
              Choose a subject and chapter to start its activities
            </p>
          </div>
        </div>

        {/* Subject Pills (only subjects with chapters in this class) */}
        {availableSubjects.length > 0 && (
          <div className="mt-2 flex gap-2 overflow-x-auto pb-1.5 no-scrollbar">
            {availableSubjects.map((subj) => (
              <button
                key={subj.id}
                type="button"
                onClick={() => setSelectedSubject(subj.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition active:scale-95 ${
                  effectiveSubjectMeta?.id === subj.id
                    ? subj.activeClass
                    : subj.inactiveClass
                }`}
              >
                <span>{subj.emoji}</span> {subj.label}
              </button>
            ))}
          </div>
        )}

        {/* Term / Ribbon Tabs (only terms/ribbons present for this class & subject) */}
        {availableTerms.length > 0 && (
          <div className="mt-1.5 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {availableTerms.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setSelectedTerm(term)}
                className={`shrink-0 rounded-full px-3.5 py-1.5 text-[11px] font-bold transition ${
                  effectiveTerm === term
                    ? 'bg-[#4E8A6E] text-white shadow-sm'
                    : 'bg-[#EEF6F1] text-[#4E8A6E] hover:bg-[#E0EFE6]'
                }`}
              >
                {term}
              </button>
            ))}
          </div>
        )}

        <div className="mt-3 space-y-3">
          {visibleChapters.length === 0 ? (
            <div className="rounded-[22px] border border-dashed border-[#DCE3EC] bg-[#FAFBFD] px-5 py-8 text-center">
              <p className="font-display text-sm font-bold text-[#374151]">
                {effectiveSubjectMeta
                  ? effectiveTerm
                    ? `${effectiveSubjectMeta.label} · ${effectiveTerm} activities coming soon`
                    : `${effectiveSubjectMeta.label} activities coming soon`
                  : `No activities in Class ${studentClassLevel} yet!`}
              </p>
              <p className="mt-1 text-xs text-[#8B98A9]">
                Share activities for this chapter to add interactive quizzes here.
              </p>
            </div>
          ) : (
            visibleChapters.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => setSelectedChapter(chapter)}
                style={{ borderColor: `${chapter.accentColor}28` }}
                className="group flex w-full items-center gap-4 rounded-[26px] border-2 bg-white p-4 text-left shadow-[0_6px_20px_rgba(92,66,214,0.07)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(92,66,214,0.14)] active:scale-[0.99] sm:p-5"
              >
                <div
                  style={{ backgroundColor: chapter.bgColor }}
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl shadow-inner transition-transform group-hover:scale-110 group-hover:-rotate-3"
                >
                  {chapter.emoji}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      style={{ color: chapter.accentColor }}
                      className="text-[11px] font-extrabold tracking-wide uppercase"
                    >
                      {chapter.chapterNumber > 0
                        ? `${chapter.subjectLabel} · Ch ${chapter.chapterNumber}`
                        : chapter.subjectLabel}
                    </span>
                    {chapter.term && (
                      <span className="rounded-full bg-[#EEF6F1] px-2 py-0.5 text-[10px] font-bold text-[#4E8A6E]">
                        {chapter.term}
                      </span>
                    )}
                    <span
                      style={{
                        backgroundColor: chapter.bgColor,
                        color: chapter.accentColor,
                      }}
                      className="rounded-full px-2 py-0.5 text-[10px] font-bold"
                    >
                      {chapter.activities.length} activities
                    </span>
                  </div>
                  <h2 className="mt-0.5 truncate font-display text-base font-extrabold text-[#1F2937] sm:text-[17px]">
                    {chapter.title}
                  </h2>
                  <p className="mt-0.5 line-clamp-1 text-xs font-medium text-[#6B7280]">
                    {chapter.subtitle}
                  </p>
                </div>

                <ChevronRight className="h-5 w-5 shrink-0 text-[#CBD5E1] transition-transform group-hover:translate-x-0.5 group-hover:text-[#3B7FA6]" />
              </button>
            ))
          )}

          {/* Quiet hint for upcoming chapters */}
          <div className="rounded-[22px] border border-dashed border-[#DCE3EC] bg-[#FAFBFD] px-5 py-4 text-center">
            <p className="text-xs font-semibold text-[#8B98A9]">
              More Class 4 chapters and activities will appear here as they are added.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Step 2: Show Selected Chapter's Activities
  if (selectedChapter && !activeActivity) {
    return (
      <div className="mx-auto w-full max-w-3xl px-5 pt-safe pb-28 sm:px-6 md:pt-8 animate-fade-up">
        <div className="flex items-center gap-3 py-3">
          <button
            type="button"
            onClick={() => setSelectedChapter(null)}
            aria-label="Back to chapters"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FA] text-[#374151] transition hover:bg-[#E8EEF5]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <p
              style={{ color: selectedChapter.accentColor }}
              className="text-[11px] font-extrabold tracking-wide uppercase"
            >
              {selectedChapter.subjectLabel}
              {selectedChapter.term ? ` · ${selectedChapter.term}` : ''}
              {selectedChapter.chapterNumber > 0
                ? ` · Ch ${selectedChapter.chapterNumber}`
                : ''}
            </p>
            <h1 className="font-display text-xl font-extrabold leading-tight text-[#1F2937]">
              {selectedChapter.title}
            </h1>
          </div>
        </div>

        {/* Selected Chapter Activities Grid */}
        <div className="mt-3 grid grid-cols-2 gap-3.5 sm:gap-4">
          {selectedChapter.activities.map((act, idx) => (
            <button
              key={act.id}
              type="button"
              onClick={() => setActiveActivity(act)}
              style={{
                backgroundColor: act.bgColor,
                animationDelay: `${idx * 35}ms`,
              }}
              className="group flex flex-col items-start justify-between rounded-[26px] p-4 text-left transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] sm:p-5 animate-fade-up"
            >
              <div className="flex w-full items-center justify-between">
                <span
                  style={{ color: act.accentColor }}
                  className="rounded-full bg-white/80 px-2.5 py-0.5 font-display text-[11px] font-extrabold"
                >
                  {act.badge}
                </span>
                <span className="text-xl transition-transform group-hover:scale-110">
                  {act.emoji}
                </span>
              </div>

              <div className="mt-3">
                <h2
                  style={{ color: act.accentColor }}
                  className="font-display text-[15px] font-extrabold leading-tight sm:text-base"
                >
                  {act.title}
                </h2>
                <p className="mt-0.5 text-[11.5px] font-medium text-[#6B7280]">
                  {act.subtitle}
                </p>
              </div>

              <span className="mt-3 rounded-full bg-white/70 px-2.5 py-0.5 text-[10px] font-bold text-[#4B5563]">
                {act.countLabel}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (!activeActivity) return null;

  const chapterContext = selectedChapter
    ? [
        selectedChapter.term,
        selectedChapter.chapterNumber > 0
          ? `Ch ${selectedChapter.chapterNumber}`
          : 'Poem',
        selectedChapter.title,
      ]
        .filter(Boolean)
        .join(' · ')
    : undefined;

  const activeSubjectId: SubjectId =
    selectedChapter?.subjectLabel === 'Hindi'
      ? 'hindi'
      : selectedChapter?.subjectLabel === 'Malayalam'
        ? 'malayalam'
        : selectedChapter?.subjectLabel === 'EVS'
          ? 'evs'
          : selectedChapter?.subjectLabel === 'Science'
            ? 'science'
            : selectedChapter?.subjectLabel === 'Computer'
            ? 'computer'
            : selectedChapter?.subjectLabel === 'GK'
              ? 'gk'
              : 'english';

  const activityDetails = selectedChapter
    ? {
        chapterId: selectedChapter.id,
        chapterTitle: selectedChapter.title,
        chapterContext: [
          selectedChapter.subjectLabel ?? activeSubjectId.toUpperCase(),
          selectedChapter.term,
          selectedChapter.chapterNumber > 0
            ? `Ch ${selectedChapter.chapterNumber}`
            : 'Poem',
        ]
          .filter(Boolean)
          .join(' · ')
          .toUpperCase(),
        activityId: activeActivity.id,
        activityBadge: activeActivity.badge,
        activityTitle: activeActivity.title,
        activitySubtitle: activeActivity.subtitle,
        emoji: activeActivity.emoji,
        bgColor: activeActivity.bgColor,
        accentColor: activeActivity.accentColor,
      }
    : undefined;

  if (activeActivity.type === 'match') {
    const matchPairs =
      activeActivity.id === 'c1t1c3-getsetgo-match'
        ? C1T1C3_OBJECT_MATCH_PAIRS
        : activeActivity.id === 'c1t1c3-a-match'
          ? C1T1C3_CHILDREN_MATCH_PAIRS
          : activeActivity.id === 'c1t1c3-e-opposites'
            ? C1T1C3_OPPOSITES_MATCH_PAIRS
            : activeActivity.id === 'c1t1c3-f-gender'
              ? C1T1C3_GENDER_MATCH_PAIRS
              : activeActivity.id === 'c1t1c3-m-babies'
                ? C1T1C3_BABY_MATCH_PAIRS
                  : activeActivity.id === 'c1t1c2-g-nouns'
                    ? C1T1C2_HOUSE_MATCH_PAIRS
                    : activeActivity.id === 'c1t2c2-d-pairs'
                      ? C1T2C2_PAIR_MATCH
                      : activeActivity.id === 'c1t2c2-j-table'
                        ? C1T2C2_HAS_HAVE_MATCH
                        : activeActivity.id === 'c1t2c3-h-actions'
                          ? C1T2C3_ACTION_MATCH_PAIRS
                          : activeActivity.id === 'c1t1-rabbit-match'
                    ? C1T1_RABBIT_ACTION_MATCH_PAIRS
                    : activeActivity.id === 'c1t1-bus-b-match'
                      ? C1T1_BUS_MATCH_PAIRS
                      : activeActivity.id === 'c1t1c1-getsetgo-party'
        ? C1T1C1_PARTY_MATCH_PAIRS
        : activeActivity.id === 'c1t1c1-e-match'
          ? C1T1C1_ACTION_MATCH_PAIRS
          : activeActivity.id === 'c1t1c1-i-join'
            ? C1T1C1_SENTENCE_MATCH_PAIRS
            : activeActivity.id === 'c1t3-bird-c-match'
        ? C1T3_BIRD_ACTION_MATCH_PAIRS
        : activeActivity.id === 'c1t3c1-getsetgo-food'
        ? C1T3C1_FOOD_MATCH_PAIRS
        : activeActivity.id === 'c1t3c1-e-opposites'
          ? C1T3C1_OPPOSITES_MATCH_PAIRS
          : activeActivity.id === 'c1t3c1-f-rhymes'
            ? C1T3C1_RHYME_MATCH_PAIRS
            : activeActivity.id === 'c1t3c2-e-places'
              ? C1T3C2_WORKPLACE_MATCH_PAIRS
              : activeActivity.id === 'c1t3c2-f-animals'
                ? C1T3C2_JUMBLE_MATCH_PAIRS
                : activeActivity.id === 'c1t3c3-f-compounds'
                  ? C1T3C3_COMPOUND_MATCH_PAIRS
                  : activeActivity.id === 'c1t3c3-j-describe'
                    ? C1T3C3_DESCRIBE_MATCH_PAIRS
                    : activeActivity.id === 't2c1-e1-match-birds'
              ? BIRD_MATCH_PAIRS
              : activeActivity.id === 't2p-snake-c1-movement'
                ? SNAKE_MOVEMENT_PAIRS
                : activeActivity.id === 't2p-snake-c2-sound'
                  ? SNAKE_SOUND_PAIRS
                  : activeActivity.id === 't2c3-getsetgo-sportswomen'
                    ? SPORTSWOMEN_MATCH_PAIRS
                    : activeActivity.id === 'hi4-g-match'
                      ? DIWALI_MATCH_PAIRS
                      : activeActivity.id === 'hi7-g-match'
                        ? DEEPAK_MATCH_PAIRS
                        : activeActivity.id === 'hi12-ng-match'
                          ? SWASTH_MATCH_PAIRS
                          : activeActivity.id === 'ml1-b-match'
                            ? ML_CH1_MATCH_PAIRS
                            : activeActivity.id === 'ml2-b-match'
                              ? ML_CH2_MATCH_PAIRS
                              : activeActivity.id === 'ml3-g-match'
                                ? ML_CH3_MATCH_PAIRS
                                : activeActivity.id === 'ml4-c-match'
                                  ? ML_CH4_MATCH_PAIRS
                                  : activeActivity.id === 'ml7-b-match'
                                    ? ML_CH7_MATCH_PAIRS
                                    : activeActivity.id === 'ml12-b-match'
                                      ? ML_CH12_MATCH_PAIRS
                                      : activeActivity.id === 'ml15-b-match'
                                        ? ML_CH15_MATCH_PAIRS
                                        : activeActivity.id === 'comp1-g-timeline'
                                          ? COMP_CH1_MATCH_PAIRS
                                          : activeActivity.id === 'comp2-f-shortcuts'
                                            ? COMP_CH2_SHORTCUT_PAIRS
                                            : activeActivity.id === 'gk1-b-match'
                                              ? GK_CH1_MATCH_PAIRS
                                              : activeActivity.id === 'gk2-b-match'
                                                ? GK_CH2_MATCH_PAIRS
                                                : activeActivity.id === 'gk3-b-match'
                                                  ? GK_CH3_MATCH_PAIRS
                                                  : activeActivity.id === 'gk4-b-match'
                                                    ? GK_CH4_MATCH_PAIRS
                                                    : activeActivity.id === 'gk5-b-match'
                                                      ? GK_CH5_MATCH_PAIRS
                                                      : activeActivity.id === 'gk6-b-match'
                                                        ? GK_CH6_MATCH_PAIRS
                                                        : activeActivity.id === 'gk7-b-match'
                                                          ? GK_CH7_MATCH_PAIRS
                                                          : activeActivity.id === 'gk8-b-match'
                                                            ? GK_CH8_MATCH_PAIRS
                                                            : activeActivity.id === 'gk9-b-match'
                                                              ? GK_CH9_MATCH_PAIRS
                                                              : activeActivity.id === 'gk10-b-match'
                                                                ? GK_CH10_MATCH_PAIRS
                                                                : activeActivity.id === 'gk11-b-match'
                                                                  ? GK_CH11_MATCH_PAIRS
                                                                  : activeActivity.id === 'gk12-b-match'
                                                                    ? GK_CH12_MATCH_PAIRS
                                                                    : activeActivity.id === 'gk13-b-match'
                                                                      ? GK_CH13_MATCH_PAIRS
                                                                      : activeActivity.id === 'gk14-c-match'
                                                                        ? GK_CH14_MATCH_PAIRS
                                                                        : activeActivity.id === 'gk15-b-match'
                                                                          ? GK_CH15_MATCH_PAIRS
                                                                          : activeActivity.id === 'gk16-c-match'
                                                                            ? GK_CH16_MATCH_PAIRS
                                                                            : activeActivity.id === 'gk17-b-match'
                                                                              ? GK_CH17_MATCH_PAIRS
                                                                              : activeActivity.id === 'gk18-c-match'
                                                                                ? GK_CH18_MATCH_PAIRS
                                                                                : activeActivity.id === 'gk19-b-match'
                                                                                  ? GK_CH19_MATCH_PAIRS
                                                                                  : activeActivity.id === 'gk20-b-match'
                                                                                    ? GK_CH20_MATCH_PAIRS
                                                                                    : activeActivity.id === 'gk21-b-match'
                                                                                      ? GK_CH21_MATCH_PAIRS
                                                                                      : activeActivity.id === 'gk22-b-match'
                                                                                        ? GK_CH22_MATCH_PAIRS
                                                                                        : activeActivity.id === 'gk23-b-match'
                                                                                          ? GK_CH23_MATCH_PAIRS
                                                                                          : activeActivity.id === 'gk24-c-match'
                                                                                            ? GK_CH24_MATCH_PAIRS
                                                                                            : activeActivity.id === 'gk25-b-match'
                                                                                              ? GK_CH25_MATCH_PAIRS
                                                                                              : activeActivity.id === 'gk26-c-match'
                                                                                                ? GK_CH26_MATCH_PAIRS
                                                                                                : activeActivity.id === 'gk27-b-match'
                                                                                                  ? GK_CH27_MATCH_PAIRS
                                                                                                  : activeActivity.id === 'gk28-b-match'
                                                                                                    ? GK_CH28_MATCH_PAIRS
                                                                                                    : activeActivity.id === 'gk29-b-match'
                                                                                                      ? GK_CH29_MATCH_PAIRS
                                                                                                      : activeActivity.id === 'gk30-b-match'
                                                                                                        ? GK_CH30_MATCH_PAIRS
                                                                                                        : activeActivity.id === 'gk31-b-match'
                                                                                                          ? GK_CH31_MATCH_PAIRS
                                                                                                          : activeActivity.id === 'gk32-c-match'
                                                                                                            ? GK_CH32_MATCH_PAIRS
                                                                                                            : activeActivity.id === 'gk33-b-match'
                                                                                                              ? GK_CH33_MATCH_PAIRS
                                                                                                              : activeActivity.id === 'gk36-b-match'
                                                                                                                ? GK_CH36_MATCH_PAIRS
                                                                                                                : activeActivity.id === 'sci1-match-parts'
                                                                                                                  ? SCI_CH1_MATCH_PAIRS
                                                                                                                  : activeActivity.id === 'sci2-b-match'
                                                                                                                    ? SCI_CH2_MATCH_PAIRS
                                                                                                                    : activeActivity.id === 'sci3-match-babies'
                                                                                                                      ? SCI_CH3_MATCH_PAIRS
                                                                                                                      : activeActivity.id === 'sci4-match-groups'
                                                                                                                        ? SCI_CH4_MATCH_PAIRS
                                                                                                                        : activeActivity.id === 'sci5-c-match'
                                                                                                                          ? SCI_CH5_MATCH_PAIRS
                                                                                                                          : activeActivity.id === 'scit2c1-match-microbes'
                                                                                                                            ? SCI_T2_CH1_MATCH_PAIRS
                                                                                                                            : activeActivity.id === 'scit2c2-b-match'
                                                                                                                              ? SCI_T2_CH2_MATCH_PAIRS
                                                                                                                              : activeActivity.id === 'scit2c3-match-fibres'
                                                                                                                                ? SCI_T2_CH3_MATCH_PAIRS
                                                                                                                                : activeActivity.id === 'scit2c4-match-terms'
                                                                                                                                  ? SCI_T2_CH4_MATCH_PAIRS
                                                                                                                                  : activeActivity.id === 'scit3c1-gs-match'
                                                                                                                                    ? SCI_T3_CH1_GET_SET_MATCH_PAIRS
                                                                                                                                    : activeActivity.id === 'scit3c1-b-match'
                                                                                                                                      ? SCI_T3_CH1_MATCH_PAIRS
                                                                                                                                      : activeActivity.id === 'scit3c2-match'
                                                                                                                                        ? SCI_T3_CH2_MATCH_PAIRS
                                                                                                                                        : activeActivity.id === 'scit3c3-match'
                                                                                                                                          ? SCI_T3_CH3_MATCH_PAIRS
                                                                                                                                          : activeActivity.id === 'scit3c4-match'
                                                                                                                                            ? SCI_T3_CH4_MATCH_PAIRS
                                                                                                                                            : HAND_MATCH_PAIRS;
    return (
      <MatchPairsRunner
        title={activeActivity.title}
        contextLabel={chapterContext}
        subjectId={activeSubjectId}
        pairs={matchPairs}
        onBack={() => setActiveActivity(null)}
        onComplete={(score, total, xp) =>
          onFinishQuiz(activeSubjectId, score, total, xp, activityDetails)
        }
      />
    );
  }

  if (activeActivity.type === 'order') {
    const orderItems =
      activeActivity.id === 'c1t2c3-b-order'
        ? C1T2C3_STORY_ORDER_ITEMS
        : activeActivity.id === 't1c2-c-order-story'
          ? TERM1_CH2_ORDER_ITEMS
          : STORY_ORDER_ITEMS;
    return (
      <OrderStoryRunner
        title={activeActivity.title}
        contextLabel={chapterContext}
        subjectId={activeSubjectId}
        items={orderItems}
        onBack={() => setActiveActivity(null)}
        onComplete={(score, total, xp) =>
          onFinishQuiz(activeSubjectId, score, total, xp, activityDetails)
        }
      />
    );
  }

  return (
    <McqRunner
      activity={activeActivity}
      contextLabel={chapterContext}
      subjectId={activeSubjectId}
      extraMcqMap={dbPracticeData.mcqMap}
      onBack={() => setActiveActivity(null)}
      onComplete={(score, total, xp) =>
        onFinishQuiz(activeSubjectId, score, total, xp, activityDetails)
      }
    />
  );
}

/* -------------------------------------------------------------------------- */
/*  Speech helpers for Practice Runners                                       */
/* -------------------------------------------------------------------------- */
function cleanForSpeech(text: string): string {
  return text
    .replace(/_{2,}/g, ' dash ')
    .replace(/→|↔/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

interface PromptSpeechChunk {
  text: string;
  pauseBeforeMs: number;
  langOverride?: string;
}

function pushSpelledLetters(
  chunks: PromptSpeechChunk[],
  letters: string[],
  pauseBeforeFirstMs: number
) {
  const LETTER_PAUSE_MS = 600;
  letters.forEach((letter, idx) => {
    chunks.push({
      text: letter.toUpperCase(),
      pauseBeforeMs: idx === 0 ? pauseBeforeFirstMs : LETTER_PAUSE_MS,
      langOverride: 'en-IN',
    });
  });
}

function cleanChunkText(raw: string): string {
  const cleaned = raw
    .replace(/\s+/g, ' ')
    .replace(/^[\s.,!?;:–—-]+/, '')
    .replace(/[\s.,!;:–—-]+$/, '')
    .trim();
  return /[\p{L}\p{N}]/u.test(cleaned) ? cleaned : '';
}

function buildPromptSpeechChunks(prompt: string): PromptSpeechChunk[] {
  const normalized = prompt.replace(/`/g, '').replace(/→|↔/g, ' ');
  const tokenRegex =
    /(_{2,})|((?:unscramble|rearrange)(?:\s+the\s+letters)?\s*:\s*[A-Za-z]{3,}(?![A-Za-z]))|((?<![A-Za-z])[A-Za-z](?:[\s-]+[A-Za-z]){2,}(?![A-Za-z]))/gi;

  const chunks: PromptSpeechChunk[] = [];
  let lastIndex = 0;
  let prevPauseAfterMs = 0;

  for (const match of normalized.matchAll(tokenRegex)) {
    const matchIndex = match.index ?? 0;
    const beforeClean = cleanChunkText(normalized.slice(lastIndex, matchIndex));

    if (beforeClean) {
      chunks.push({
        text: beforeClean,
        pauseBeforeMs: chunks.length > 0 ? prevPauseAfterMs : 0,
      });
      prevPauseAfterMs = 0;
    }

    if (match[1]) {
      // Blank space (e.g. ______) — shorter pause since Google TTS adds brief natural silence
      chunks.push({
        text: 'dash',
        pauseBeforeMs: chunks.length > 0 ? 300 : 0,
        langOverride: 'en-IN',
      });
      prevPauseAfterMs = 300;
    } else if (match[2]) {
      // Unspaced scramble (e.g. "Rearrange the letters: VALTIFES")
      const [labelPart, wordPart] = match[2].split(':');
      const labelClean = cleanChunkText(labelPart);
      const letters = wordPart.trim().split('');
      if (labelClean) {
        chunks.push({
          text: labelClean,
          pauseBeforeMs: chunks.length > 0 ? prevPauseAfterMs : 0,
        });
      }
      pushSpelledLetters(chunks, letters, chunks.length > 0 ? 500 : 0);
      prevPauseAfterMs = 500;
    } else if (match[3]) {
      // Spaced or hyphenated letters (e.g. "a s t h m", "F E A T H E R S")
      const letters = match[3].split(/[\s-]+/).filter(Boolean);
      pushSpelledLetters(chunks, letters, chunks.length > 0 ? Math.max(prevPauseAfterMs, 500) : 0);
      prevPauseAfterMs = 500;
    }

    lastIndex = matchIndex + match[0].length;
  }

  const tailClean = cleanChunkText(normalized.slice(lastIndex));
  if (tailClean) {
    chunks.push({
      text: tailClean,
      pauseBeforeMs: chunks.length > 0 ? prevPauseAfterMs : 0,
    });
  }

  return chunks;
}

function resolveSpeechLang(text: string, subjectId?: SubjectId): string {
  if (/[\u0900-\u097F]/.test(text)) return 'hi-IN';
  if (/[\u0D00-\u0D7F]/.test(text)) return 'ml-IN';
  if (subjectId === 'hindi') return 'hi-IN';
  if (subjectId === 'malayalam') return 'ml-IN';
  return 'en-IN';
}

/* -------------------------------------------------------------------------- */
/*  MCQ Quiz Runner (2330_frame / 2388_frame style)                           */
/* -------------------------------------------------------------------------- */
function McqRunner({
  activity,
  contextLabel,
  subjectId,
  extraMcqMap = {},
  onBack,
  onComplete,
}: {
  activity: ActivityMeta;
  contextLabel?: string;
  subjectId?: SubjectId;
  extraMcqMap?: Record<
    string,
    {
      id: string;
      sectionLabel: string;
      prompt: string;
      visualEmoji: string;
      imageUrl?: string;
      ruleHint: string;
      options: string[];
      correctIndex: number;
      explanation: string;
      xp: number;
    }[]
  >;
  onBack: () => void;
  onComplete: (score: number, total: number, xp: number) => void;
}) {
  const questions = useMemo(() => {
    if (extraMcqMap[activity.id]) return extraMcqMap[activity.id];
    if (activity.id === 'mixed-icse') {
      return QUIZ_QUESTIONS.slice(0, 5).map((q) => ({
        id: q.id,
        sectionLabel: q.chapterTitle,
        prompt: q.prompt,
        visualEmoji: q.visualEmoji,
        imageUrl: undefined,
        ruleHint: q.hint,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        xp: q.xp,
      }));
    }
    return (
      ACTIVITY_QUESTIONS[activity.id] ??
      CHAPTER_2_QUESTIONS[activity.id] ??
      CHAPTER_3_QUESTIONS[activity.id] ??
      C1T1C1_QUESTIONS[activity.id] ??
      C1T1C2_QUESTIONS[activity.id] ??
      C1T1C3_QUESTIONS[activity.id] ??
      C1T1_LITTLE_RABBIT_QUESTIONS[activity.id] ??
      C1T1_ON_THE_BUS_QUESTIONS[activity.id] ??
      C1T2C1_QUESTIONS[activity.id] ??
      C1T2C2_QUESTIONS[activity.id] ??
      C1T2C3_QUESTIONS[activity.id] ??
      C1T2_MICE_QUESTIONS[activity.id] ??
      C1T3_BIRD_SONG_QUESTIONS[activity.id] ??
      C1T3C1_QUESTIONS[activity.id] ??
      C1T3C2_QUESTIONS[activity.id] ??
      C1T3C3_QUESTIONS[activity.id] ??
      COMP_CH1_QUESTIONS[activity.id] ??
      COMP_CH2_QUESTIONS[activity.id] ??
      COMP_CH3_QUESTIONS[activity.id] ??
      COMP_CH4_QUESTIONS[activity.id] ??
      COMP_CH5_QUESTIONS[activity.id] ??
      COMP_CH6_QUESTIONS[activity.id] ??
      COMP_CH7_QUESTIONS[activity.id] ??
      COMP_CH8_QUESTIONS[activity.id] ??
      COMP_EXTRAS_QUESTIONS[activity.id] ??
      COMP_TEST_PAPERS_QUESTIONS[activity.id] ??
      GRANNY_LAPTOP_QUESTIONS[activity.id] ??
      GK_CH1_QUESTIONS[activity.id] ??
      GK_CH2_QUESTIONS[activity.id] ??
      GK_CH3_QUESTIONS[activity.id] ??
      GK_CH4_QUESTIONS[activity.id] ??
      GK_CH5_QUESTIONS[activity.id] ??
      GK_CH6_QUESTIONS[activity.id] ??
      GK_CH7_QUESTIONS[activity.id] ??
      GK_CH8_QUESTIONS[activity.id] ??
      GK_CH9_QUESTIONS[activity.id] ??
      GK_CH10_QUESTIONS[activity.id] ??
      GK_CH11_QUESTIONS[activity.id] ??
      GK_CH12_QUESTIONS[activity.id] ??
      GK_CH13_QUESTIONS[activity.id] ??
      GK_CH14_QUESTIONS[activity.id] ??
      GK_CH15_QUESTIONS[activity.id] ??
      GK_CH16_QUESTIONS[activity.id] ??
      GK_CH17_QUESTIONS[activity.id] ??
      GK_CH18_QUESTIONS[activity.id] ??
      GK_CH19_QUESTIONS[activity.id] ??
      GK_CH20_QUESTIONS[activity.id] ??
      GK_CH21_QUESTIONS[activity.id] ??
      GK_CH22_QUESTIONS[activity.id] ??
      GK_CH23_QUESTIONS[activity.id] ??
      GK_CH24_QUESTIONS[activity.id] ??
      GK_CH25_QUESTIONS[activity.id] ??
      GK_CH26_QUESTIONS[activity.id] ??
      GK_CH27_QUESTIONS[activity.id] ??
      GK_CH28_QUESTIONS[activity.id] ??
      GK_CH29_QUESTIONS[activity.id] ??
      GK_CH30_QUESTIONS[activity.id] ??
      GK_CH31_QUESTIONS[activity.id] ??
      GK_CH32_QUESTIONS[activity.id] ??
      GK_CH33_QUESTIONS[activity.id] ??
      GK_CH34_QUESTIONS[activity.id] ??
      GK_CH35_QUESTIONS[activity.id] ??
      GK_CH36_QUESTIONS[activity.id] ??
      GK_CH37_QUESTIONS[activity.id] ??
      SCI_CH1_QUESTIONS[activity.id] ??
      SCI_CH2_QUESTIONS[activity.id] ??
      SCI_CH3_QUESTIONS[activity.id] ??
      SCI_CH4_QUESTIONS[activity.id] ??
      SCI_CH5_QUESTIONS[activity.id] ??
      SCI_T2_CH1_QUESTIONS[activity.id] ??
      SCI_T2_CH2_QUESTIONS[activity.id] ??
      SCI_T2_CH3_QUESTIONS[activity.id] ??
      SCI_T2_CH4_QUESTIONS[activity.id] ??
      SCI_T3_CH1_QUESTIONS[activity.id] ??
      SCI_T3_CH2_QUESTIONS[activity.id] ??
      SCI_T3_CH3_QUESTIONS[activity.id] ??
      SCI_T3_CH4_QUESTIONS[activity.id] ??
      HINDI_CH1_QUESTIONS[activity.id] ??
      HINDI_CH2_QUESTIONS[activity.id] ??
      HINDI_CH3_QUESTIONS[activity.id] ??
      HINDI_CH4_QUESTIONS[activity.id] ??
      HINDI_CH5_QUESTIONS[activity.id] ??
      HINDI_CH6_QUESTIONS[activity.id] ??
      HINDI_CH7_QUESTIONS[activity.id] ??
      HINDI_CH8_QUESTIONS[activity.id] ??
      HINDI_CH9_QUESTIONS[activity.id] ??
      HINDI_CH10_QUESTIONS[activity.id] ??
      HINDI_CH11_QUESTIONS[activity.id] ??
      HINDI_CH12_QUESTIONS[activity.id] ??
      HINDI_CH13_QUESTIONS[activity.id] ??
      HINDI_CH14_QUESTIONS[activity.id] ??
      HINDI_CH15_QUESTIONS[activity.id] ??
      HINDI_CH16_QUESTIONS[activity.id] ??
      ML_CH1_QUESTIONS[activity.id] ??
      ML_CH2_QUESTIONS[activity.id] ??
      ML_CH3_QUESTIONS[activity.id] ??
      ML_CH4_QUESTIONS[activity.id] ??
      ML_CH5_QUESTIONS[activity.id] ??
      ML_CH6_QUESTIONS[activity.id] ??
      ML_CH7_QUESTIONS[activity.id] ??
      ML_CH8_QUESTIONS[activity.id] ??
      ML_CH9_QUESTIONS[activity.id] ??
      ML_CH10_QUESTIONS[activity.id] ??
      ML_CH11_QUESTIONS[activity.id] ??
      ML_CH12_QUESTIONS[activity.id] ??
      ML_CH13_QUESTIONS[activity.id] ??
      ML_CH14_QUESTIONS[activity.id] ??
      ML_CH15_QUESTIONS[activity.id] ??
      TERM1_CH1_QUESTIONS[activity.id] ??
      TERM1_CH2_QUESTIONS[activity.id] ??
      TERM1_CH3_QUESTIONS[activity.id] ??
      TERM1_CH4_QUESTIONS[activity.id] ??
      TERM2_CH1_QUESTIONS[activity.id] ??
      TERM2_CH2_QUESTIONS[activity.id] ??
      TERM2_CH3_QUESTIONS[activity.id] ??
      SILENT_SNAKE_QUESTIONS[activity.id] ??
      STORY_BOAT_QUESTIONS[activity.id] ??
      VEGGY_LION_QUESTIONS[activity.id] ??
      []
    );
  }, [activity.id]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [mistakes, setMistakes] = useState<MistakeItem[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [done, setDone] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const delayTimerRef = useRef<number | null>(null);
  const playTokenRef = useRef(0);
  const canSpeak = isSpeechSynthesisSupported();

  const clearAudioTimer = () => {
    if (delayTimerRef.current !== null) {
      window.clearTimeout(delayTimerRef.current);
      delayTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      playTokenRef.current += 1;
      clearAudioTimer();
      stopSpeaking();
    };
  }, []);

  const currentQ = questions[currentIndex];
  const answered = selectedOption !== null;
  const isCorrect = selectedOption === currentQ?.correctIndex;

  const stopAudio = () => {
    playTokenRef.current += 1;
    clearAudioTimer();
    stopSpeaking();
    setSpeakingId(null);
    setIsPlayingAudio(false);
  };

  const handleReadQuestionAndOptions = () => {
    if (!canSpeak || !currentQ) return;
    if (isPlayingAudio) {
      stopAudio();
      return;
    }
    stopAudio();
    const token = playTokenRef.current;
    const promptChunks = buildPromptSpeechChunks(currentQ.prompt);
    const optionItems = currentQ.options.map((opt, idx) => {
      const cleanedOpt = cleanForSpeech(opt);
      return {
        id: `opt-${idx}`,
        text: cleanedOpt,
        lang: resolveSpeechLang(cleanedOpt, subjectId),
      };
    });

    const normalizedOpts = currentQ.options.map((o) =>
      o.trim().toLowerCase().replace(/[.?!]+$/, '')
    );
    const isTrueFalse =
      normalizedOpts.length === 2 &&
      normalizedOpts.includes('true') &&
      normalizedOpts.includes('false');

    const playOptionAt = (idx: number) => {
      if (token !== playTokenRef.current) return;
      if (idx >= optionItems.length) {
        setSpeakingId(null);
        setIsPlayingAudio(false);
        return;
      }
      const item = optionItems[idx];
      const speakOne = () => {
        if (token !== playTokenRef.current) return;
        setSpeakingId(item.id);
        playNaturalSpeech(
          item.text,
          () => {
            if (token !== playTokenRef.current) return;
            playOptionAt(idx + 1);
          },
          item.lang
        );
      };
      if (idx > 0) {
        setSpeakingId(null);
        delayTimerRef.current = window.setTimeout(() => {
          delayTimerRef.current = null;
          speakOne();
        }, 450);
      } else {
        speakOne();
      }
    };

    const playOptionsAfterDelay = () => {
      if (token !== playTokenRef.current) return;
      setSpeakingId(null);
      delayTimerRef.current = window.setTimeout(() => {
        delayTimerRef.current = null;
        if (token !== playTokenRef.current) return;
        if (isTrueFalse) {
          setSpeakingId('tf-prompt');
          playNaturalSpeech(
            'Is this true, or false?',
            () => {
              if (token !== playTokenRef.current) return;
              setSpeakingId(null);
              setIsPlayingAudio(false);
            },
            'en-IN'
          );
          return;
        }
        playOptionAt(0);
      }, 1500);
    };

    const playPromptChunk = (index: number) => {
      if (token !== playTokenRef.current) return;
      if (index >= promptChunks.length) {
        playOptionsAfterDelay();
        return;
      }
      const chunk = promptChunks[index];
      const runSpeak = () => {
        if (token !== playTokenRef.current) return;
        setSpeakingId('prompt');
        playNaturalSpeech(
          chunk.text,
          () => {
            if (token !== playTokenRef.current) return;
            playPromptChunk(index + 1);
          },
          chunk.langOverride ?? resolveSpeechLang(chunk.text, subjectId)
        );
      };

      if (chunk.pauseBeforeMs > 0) {
        setSpeakingId(null);
        delayTimerRef.current = window.setTimeout(() => {
          delayTimerRef.current = null;
          runSpeak();
        }, chunk.pauseBeforeMs);
      } else {
        runSpeak();
      }
    };

    setIsPlayingAudio(true);
    playPromptChunk(0);
  };

  const reset = () => {
    stopAudio();
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setXpEarned(0);
    setMistakes([]);
    setShowHint(false);
    setDone(false);
  };

  const handleChoose = (idx: number) => {
    if (answered || !currentQ) return;
    stopAudio();
    setSelectedOption(idx);
    if (idx === currentQ.correctIndex) {
      setScore((s) => s + 1);
      setXpEarned((x) => x + currentQ.xp);
      if (canSpeak) {
        playNaturalSpeech('Amazing! You are correct!', undefined, 'en-IN');
      }
    } else {
      setMistakes((prev) => [
        ...prev,
        {
          id: currentQ.id,
          prompt: currentQ.prompt,
          yourAnswer: currentQ.options[idx],
          correctAnswer: currentQ.options[currentQ.correctIndex],
          explanation: currentQ.explanation,
        },
      ]);
      if (canSpeak) {
        const token = playTokenRef.current;
        const correctClean = cleanForSpeech(currentQ.options[currentQ.correctIndex]);
        const correctLang = resolveSpeechLang(correctClean, subjectId);
        if (correctLang.startsWith('en')) {
          playNaturalSpeech(
            `Your answer is wrong. The correct answer is ${correctClean}.`,
            undefined,
            'en-IN'
          );
        } else {
          playNaturalSpeech(
            'Your answer is wrong. The correct answer is',
            () => {
              if (token !== playTokenRef.current) return;
              delayTimerRef.current = window.setTimeout(() => {
                delayTimerRef.current = null;
                if (token !== playTokenRef.current) return;
                playNaturalSpeech(correctClean, undefined, correctLang);
              }, 250);
            },
            'en-IN'
          );
        }
      }
    }
  };

  const handleNext = () => {
    stopAudio();
    if (currentIndex + 1 >= questions.length) {
      setDone(true);
      onComplete(score, questions.length, xpEarned);
      return;
    }
    setCurrentIndex((i) => i + 1);
    setSelectedOption(null);
    setShowHint(false);
  };

  if (done) {
    return (
      <QuizResultCard
        score={score}
        total={questions.length}
        xp={xpEarned}
        contextLabel={contextLabel}
        mistakes={mistakes}
        onRetry={reset}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-xl px-4 pt-safe pb-32 sm:px-6 md:pt-6 animate-fade-up">
      {/* Top Bar with back + context + star badge */}
      <div className="flex items-center justify-between gap-2 py-2.5">
        <button
          type="button"
          onClick={() => {
            stopAudio();
            onBack();
          }}
          aria-label="Back to activities"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#53587A] shadow-[0_4px_12px_rgba(92,66,214,0.12)] ring-1 ring-[#EAE4FF] transition hover:bg-[#F3EEFF] active:scale-95"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </button>

        {contextLabel ? (
          <span className="truncate rounded-full bg-[#EDE6FF] px-3.5 py-1 text-[11px] font-extrabold text-[#5D3FE0]">
            {contextLabel}
          </span>
        ) : (
          <span />
        )}

        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#FFF6D6] px-3 py-1.5 text-xs font-extrabold text-[#A36D00] ring-1 ring-[#FFE394] shadow-sm">
          <span>⭐</span>
          {currentIndex + 1}/{questions.length}
        </span>
      </div>

      {/* Playful Mascot + Ribbon Banner (inspired by Image 2 Right Screen) */}
      <div className="relative mt-1 flex flex-col items-center">
        <div className="relative h-24 w-24 overflow-hidden rounded-full bg-[#F3EEFF] shadow-[0_8px_22px_rgba(111,82,245,0.18)] ring-4 ring-white animate-float-gentle sm:h-28 sm:w-28">
          <img
            src="/images/mascot-practice-buddy.jpg"
            alt="Friendly practice buddy"
            className="h-full w-full object-cover"
          />
        </div>
        <span className="bp-ribbon-banner relative -mt-3 rounded-full px-5 py-1 font-display text-xs font-extrabold tracking-wide text-white">
          Let&apos;s Practice!
        </span>
        <p className="mt-2 text-[11px] font-extrabold tracking-wider text-[#6F52F5] uppercase">
          {currentQ.sectionLabel}
        </p>
      </div>

      {/* Connected Progress Dots */}
      <div className="mx-auto mt-2.5 flex max-w-sm items-center gap-1.5 px-2">
        {questions.map((_, i) => (
          <div
            key={i}
            className={`h-2.5 flex-1 rounded-full transition-all duration-300 ${
              i < currentIndex
                ? 'bg-gradient-to-r from-[#34C77B] to-[#26A65B]'
                : i === currentIndex
                  ? 'bg-gradient-to-r from-[#7C5CFC] to-[#5B6CF9] scale-y-110'
                  : 'bg-[#E7E2F7]'
            }`}
          />
        ))}
      </div>

      {/* Elevated Crisp White Question Card */}
      <div className="mt-4 rounded-[30px] border-2 border-[#ECE6FF] bg-white p-5 shadow-[0_14px_34px_rgba(92,66,214,0.1)] sm:p-6">
        <div className="flex items-start justify-center gap-3">
          {canSpeak && (
            <button
              type="button"
              onClick={handleReadQuestionAndOptions}
              aria-label={isPlayingAudio ? 'Stop audio' : 'Read question and options'}
              title={isPlayingAudio ? 'Stop audio' : 'Read question and options'}
              className={`mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white transition active:scale-95 ${
                isPlayingAudio
                  ? 'bg-[#EC4899] shadow-[0_4px_14px_rgba(236,72,153,0.4)] animate-pulse'
                  : 'bp-hero-gradient shadow-[0_4px_14px_rgba(111,82,245,0.35)] hover:scale-105'
              }`}
            >
              <Volume2 className="h-5 w-5" />
            </button>
          )}
          <h1
            className={`flex-1 font-display text-lg font-extrabold leading-snug text-[#1F2242] sm:text-[21px] ${
              speakingId === 'prompt' ? 'text-[#5D3FE0]' : ''
            }`}
          >
            {currentQ.prompt}
          </h1>
        </div>

        {currentQ.imageUrl ? (
          <div className="mx-auto my-5 flex max-w-full justify-center overflow-hidden rounded-[22px] bg-[#F8F5FF] p-2 shadow-inner sm:max-w-[420px]">
            <img
              src={currentQ.imageUrl}
              alt={currentQ.prompt}
              className="h-auto max-h-[260px] w-auto max-w-full rounded-[16px] object-contain"
            />
          </div>
        ) : (
          currentQ.visualEmoji && (
            <div className="mx-auto my-5 flex h-24 w-24 items-center justify-center rounded-[28px] bg-gradient-to-br from-[#FFF6D6] to-[#FFE8CC] text-5xl shadow-[0_6px_16px_rgba(245,180,0,0.18)] ring-4 ring-white">
              {currentQ.visualEmoji}
            </div>
          )
        )}

        {!answered && currentQ.ruleHint && (
          <div className="mb-4 flex justify-center">
            <button
              type="button"
              onClick={() => setShowHint((h) => !h)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF6D6] px-3.5 py-1.5 text-xs font-extrabold text-[#9A6800] ring-1 ring-[#FFE08A] transition hover:bg-[#FFEFBA]"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              {showHint ? currentQ.ruleHint : 'Show rule / hint'}
            </button>
          </div>
        )}

        {/* Options inside crisp card */}
        <div
          className={`grid gap-3 ${
            currentQ.options.length === 2 || currentQ.options.length === 4
              ? 'grid-cols-2'
              : 'grid-cols-1'
          }`}
        >
          {currentQ.options.map((opt, idx) => {
            let cls =
              'border-2 border-[#E5DCFF] bg-[#FAF8FF] text-[#2A2D4F] hover:border-[#7C5CFC] hover:bg-[#F2ECFF] shadow-[0_4px_0_#DDD2FF]';

            if (answered) {
              if (idx === currentQ.correctIndex) {
                cls =
                  'bp-btn-3d-green border-2 border-[#269E56] text-white';
              } else if (idx === selectedOption) {
                cls =
                  'border-2 border-[#E04352] bg-gradient-to-b from-[#FF6B78] to-[#E04352] text-white shadow-[0_4px_0_#B32937]';
              } else {
                cls = 'border-2 border-[#ECEAF4] bg-[#F5F4FA] text-[#A2A6BD]';
              }
            }

            const isOptSpeaking = speakingId === `opt-${idx}`;

            return (
              <button
                key={opt}
                type="button"
                disabled={answered}
                onClick={() => handleChoose(idx)}
                className={`min-h-[58px] rounded-2xl px-4 py-3 font-display text-[15px] font-extrabold transition-all active:translate-y-[2px] ${cls} ${
                  isOptSpeaking ? 'ring-4 ring-[#F5B400]/70 scale-[1.02]' : ''
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      </div>

      {/* Celebratory Feedback Banner (inspired by Image 2 Right Screen) */}
      {answered && (
        <div
          className={`mt-5 rounded-[26px] border-2 p-4 shadow-[0_8px_22px_rgba(31,34,66,0.08)] animate-pop-in ${
            isCorrect
              ? 'border-[#B6EBC8] bg-gradient-to-r from-[#E4F9EC] via-[#F2FCEE] to-[#E4F9EC] text-[#1D6B3E]'
              : 'border-[#FFC8CE] bg-gradient-to-r from-[#FFF0F2] to-[#FFE6EA] text-[#9E2A36]'
          }`}
        >
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm">
              {isCorrect ? '🤩' : '💡'}
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display text-base font-extrabold">
                {isCorrect ? 'Amazing! You are correct!' : 'Good try!'}
              </p>
              <p className="mt-0.5 text-xs font-semibold leading-relaxed opacity-90">
                {currentQ.explanation}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className={`mt-4 w-full rounded-2xl py-3.5 font-display text-[15px] font-extrabold text-white transition ${
              isCorrect ? 'bp-btn-3d-purple' : 'bp-btn-3d-orange'
            }`}
          >
            {currentIndex + 1 >= questions.length ? 'See My Stars →' : 'Next Question →'}
          </button>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Exercise G: Match the Pairs Runner (2482_frame style)                     */
/* -------------------------------------------------------------------------- */
const PAIR_COLORS = [
  'bg-[#73A557] text-white',
  'bg-[#E88B5A] text-white',
  'bg-[#3B7FA6] text-white',
  'bg-[#7D74C7] text-white',
  'bg-[#4A9E99] text-white',
];

function MatchPairsRunner({
  title,
  contextLabel,
  subjectId,
  pairs,
  onBack,
  onComplete,
}: {
  title: string;
  contextLabel?: string;
  subjectId?: SubjectId;
  pairs: MatchPair[];
  onBack: () => void;
  onComplete: (score: number, total: number, xp: number) => void;
}) {
  const rightOptions = useMemo(() => {
    // Deterministic shuffled order so items don't line up directly across
    const order = [2, 4, 0, 1, 3];
    return order
      .filter((i) => i < pairs.length)
      .map((i) => pairs[i])
      .concat(pairs.filter((_, i) => !order.includes(i)));
  }, [pairs]);

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPair, setWrongPair] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [mistakeList, setMistakeList] = useState<MistakeItem[]>([]);
  const [done, setDone] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const canSpeak = isSpeechSynthesisSupported();

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const handleSpeakItem = (id: string, text: string) => {
    if (!canSpeak) return;
    if (speakingId === id) {
      stopSpeaking();
      setSpeakingId(null);
      return;
    }
    const cleaned = cleanForSpeech(text);
    setSpeakingId(id);
    playNaturalSpeech(
      cleaned,
      () => setSpeakingId((cur) => (cur === id ? null : cur)),
      resolveSpeechLang(cleaned, subjectId)
    );
  };

  const handleRightPick = (pairId: string) => {
    if (!selectedLeft || matchedIds.includes(pairId)) return;

    if (selectedLeft === pairId) {
      const next = [...matchedIds, pairId];
      setMatchedIds(next);
      setSelectedLeft(null);
      setWrongPair(null);
      if (next.length === pairs.length) {
        stopSpeaking();
        setSpeakingId(null);
        const finalScore = Math.max(1, pairs.length - mistakes);
        onComplete(finalScore, pairs.length, 60);
        window.setTimeout(() => setDone(true), 450);
      }
    } else {
      const leftItem = pairs.find((p) => p.id === selectedLeft);
      const wrongItem = pairs.find((p) => p.id === pairId);
      if (leftItem && wrongItem) {
        setMistakeList((prev) => {
          const alreadyLogged = prev.some(
            (m) => m.id === `${leftItem.id}-${wrongItem.id}`
          );
          if (alreadyLogged) return prev;
          return [
            ...prev,
            {
              id: `${leftItem.id}-${wrongItem.id}`,
              prompt: leftItem.left,
              yourAnswer: wrongItem.right,
              correctAnswer: leftItem.right,
            },
          ];
        });
      }
      setMistakes((m) => m + 1);
      setWrongPair(pairId);
      window.setTimeout(() => setWrongPair(null), 650);
    }
  };

  const reset = () => {
    stopSpeaking();
    setSpeakingId(null);
    setSelectedLeft(null);
    setMatchedIds([]);
    setWrongPair(null);
    setMistakes(0);
    setMistakeList([]);
    setDone(false);
  };

  if (done) {
    return (
      <QuizResultCard
        score={Math.max(1, pairs.length - mistakes)}
        total={pairs.length}
        xp={60}
        contextLabel={contextLabel}
        mistakes={mistakeList}
        onRetry={reset}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-xl px-5 pt-safe pb-28 sm:px-6 md:pt-8 animate-fade-up">
      {contextLabel && (
        <div className="mb-1 flex justify-center pt-2">
          <span className="rounded-full bg-[#EEF6F1] px-3 py-1 text-[11px] font-extrabold text-[#4E8A6E]">
            {contextLabel}
          </span>
        </div>
      )}
      <div className="flex items-center gap-3 py-3">
        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            onBack();
          }}
          aria-label="Back to activities"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F7FA] text-[#374151]"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <div className="flex-1">
          <h1 className="font-display text-lg font-extrabold text-[#1F2937]">
            {title}
          </h1>
          <p className="text-xs text-[#6B7280]">
            Tap a phrase on the left, then match its meaning on the right!
          </p>
        </div>
        {canSpeak && (
          <button
            type="button"
            onClick={() => handleSpeakItem('title', `${title}. Tap a phrase on the left, then match its meaning on the right.`)}
            aria-label="Listen to instructions"
            title="Listen to instructions"
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition active:scale-95 ${
              speakingId === 'title'
                ? 'bg-[#3B7FA6] text-white animate-pulse'
                : 'bg-[#EAF3F8] text-[#3B7FA6] hover:bg-[#D7E9F4]'
            }`}
          >
            <Volume2 className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="space-y-2.5">
          {pairs.map((p) => {
            const matchIdx = matchedIds.indexOf(p.id);
            const isMatched = matchIdx !== -1;
            const isSelected = selectedLeft === p.id;
            const speakKey = `left-${p.id}`;
            return (
              <div key={p.id} className="flex items-stretch gap-1.5">
                <button
                  type="button"
                  disabled={isMatched}
                  onClick={() => setSelectedLeft(p.id)}
                  className={`min-h-[60px] flex-1 rounded-2xl px-2.5 py-2.5 font-display text-xs font-extrabold transition active:scale-95 sm:px-3 sm:text-sm ${
                    isMatched
                      ? PAIR_COLORS[matchIdx % PAIR_COLORS.length]
                      : isSelected
                        ? 'bg-[#3B7FA6] text-white ring-4 ring-[#3B7FA6]/25'
                        : 'bg-[#F5F7FA] text-[#1F2937] hover:bg-[#E9EFF5]'
                  }`}
                >
                  {p.left}
                </button>
                {canSpeak && (
                  <button
                    type="button"
                    onClick={() => handleSpeakItem(speakKey, p.left)}
                    aria-label={`Listen to ${p.left}`}
                    className={`flex w-8 shrink-0 items-center justify-center rounded-xl transition active:scale-95 sm:w-9 ${
                      speakingId === speakKey
                        ? 'bg-[#3B7FA6] text-white animate-pulse'
                        : 'bg-[#EAF3F8] text-[#3B7FA6] hover:bg-[#D7E9F4]'
                    }`}
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="space-y-2.5">
          {rightOptions.map((p) => {
            const matchIdx = matchedIds.indexOf(p.id);
            const isMatched = matchIdx !== -1;
            const isWrong = wrongPair === p.id;
            const speakKey = `right-${p.id}`;
            return (
              <div key={p.id} className="flex items-stretch gap-1.5">
                <button
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleRightPick(p.id)}
                  className={`min-h-[60px] flex-1 rounded-2xl px-2.5 py-2.5 text-xs font-bold leading-snug transition active:scale-95 sm:px-3 ${
                    isMatched
                      ? PAIR_COLORS[matchIdx % PAIR_COLORS.length]
                      : isWrong
                        ? 'bg-[#D44F47] text-white'
                        : 'bg-[#F5F7FA] text-[#374151] hover:bg-[#E9EFF5]'
                  }`}
                >
                  {p.right}
                </button>
                {canSpeak && (
                  <button
                    type="button"
                    onClick={() => handleSpeakItem(speakKey, p.right)}
                    aria-label={`Listen to ${p.right}`}
                    className={`flex w-8 shrink-0 items-center justify-center rounded-xl transition active:scale-95 sm:w-9 ${
                      speakingId === speakKey
                        ? 'bg-[#3B7FA6] text-white animate-pulse'
                        : 'bg-[#EAF3F8] text-[#3B7FA6] hover:bg-[#D7E9F4]'
                    }`}
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <p className="mt-5 text-center text-xs font-bold text-[#6B7280]">
        Matched {matchedIds.length} of {pairs.length} pairs
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Exercise C: Number the Sentences in Correct Order (1–10)                  */
/* -------------------------------------------------------------------------- */
function OrderStoryRunner({
  title,
  contextLabel,
  subjectId,
  items,
  onBack,
  onComplete,
}: {
  title: string;
  contextLabel?: string;
  subjectId?: SubjectId;
  items: OrderItem[];
  onBack: () => void;
  onComplete: (score: number, total: number, xp: number) => void;
}) {
  const [pickedIds, setPickedIds] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  const [done, setDone] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const canSpeak = isSpeechSynthesisSupported();

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const handleSpeakSentence = (id: string, text: string) => {
    if (!canSpeak) return;
    if (speakingId === id) {
      stopSpeaking();
      setSpeakingId(null);
      return;
    }
    const cleaned = cleanForSpeech(text);
    setSpeakingId(id);
    playNaturalSpeech(
      cleaned,
      () => setSpeakingId((cur) => (cur === id ? null : cur)),
      resolveSpeechLang(cleaned, subjectId)
    );
  };

  const toggleItem = (id: string) => {
    if (checked) return;
    setPickedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const correctCount = items.filter(
    (item) => pickedIds.indexOf(item.id) + 1 === item.correctPosition
  ).length;

  const reset = () => {
    stopSpeaking();
    setSpeakingId(null);
    setPickedIds([]);
    setChecked(false);
    setDone(false);
  };

  const orderMistakes: MistakeItem[] = items.filter(
    (item) => pickedIds.indexOf(item.id) + 1 !== item.correctPosition
  )
    .sort((a, b) => a.correctPosition - b.correctPosition)
    .map((item) => ({
      id: item.id,
      prompt: item.text,
      yourAnswer: `Position #${pickedIds.indexOf(item.id) + 1}`,
      correctAnswer: `Position #${item.correctPosition}`,
    }));

  if (done) {
    return (
      <QuizResultCard
        score={correctCount}
        total={items.length}
        xp={correctCount * 10}
        contextLabel={contextLabel}
        mistakes={orderMistakes}
        onRetry={reset}
        onBack={onBack}
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-5 pt-safe pb-28 sm:px-6 md:pt-8 animate-fade-up">
      {contextLabel && (
        <div className="mb-1 flex justify-center pt-2">
          <span className="rounded-full bg-[#EEF6F1] px-3 py-1 text-[11px] font-extrabold text-[#4E8A6E]">
            {contextLabel}
          </span>
        </div>
      )}
      <div className="flex items-center justify-between gap-3 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onBack();
            }}
            aria-label="Back to activities"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F5F7FA] text-[#374151]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="font-display text-lg font-extrabold text-[#1F2937]">
              {title}
            </h1>
            <p className="text-xs text-[#6B7280]">
              Tap the sentences in story order from 1 to {items.length}!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {canSpeak && (
            <button
              type="button"
              onClick={() =>
                handleSpeakSentence(
                  'title',
                  `${title}. Tap the sentences in story order from 1 to ${items.length}.`
                )
              }
              aria-label="Listen to instructions"
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition active:scale-95 ${
                speakingId === 'title'
                  ? 'bg-[#3B7FA6] text-white animate-pulse'
                  : 'bg-[#EAF3F8] text-[#3B7FA6] hover:bg-[#D7E9F4]'
              }`}
            >
              <Volume2 className="h-4 w-4" />
            </button>
          )}
          {!checked && pickedIds.length > 0 && (
            <button
              type="button"
              onClick={() => setPickedIds([])}
              className="text-xs font-bold text-[#3B7FA6]"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      <div className="mt-3 space-y-2">
        {items.map((item) => {
          const pickedPos = pickedIds.indexOf(item.id) + 1;
          const isPicked = pickedPos > 0;
          const isRight = checked && pickedPos === item.correctPosition;
          const isWrong = checked && pickedPos !== item.correctPosition;
          const isSpeaking = speakingId === item.id;

          return (
            <div key={item.id} className="flex items-stretch gap-2">
              <button
                type="button"
                onClick={() => toggleItem(item.id)}
                className={`flex flex-1 items-start gap-3 rounded-2xl p-3.5 text-left text-sm transition active:scale-[0.99] ${
                  isRight
                    ? 'bg-[#EEF5EC] text-[#2F4F20] ring-2 ring-[#73A557]'
                    : isWrong
                      ? 'bg-[#FCECEB] text-[#8E2D28] ring-2 ring-[#D44F47]'
                      : isPicked
                        ? 'bg-[#E9F3FA] text-[#1F2937] ring-2 ring-[#3B7FA6]/40'
                        : 'bg-[#F6F7F9] text-[#374151] hover:bg-[#ECEFF3]'
                } ${isSpeaking ? 'ring-2 ring-[#F59E0B]/70' : ''}`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-display text-xs font-extrabold ${
                    isRight
                      ? 'bg-[#73A557] text-white'
                      : isWrong
                        ? 'bg-[#D44F47] text-white'
                        : isPicked
                          ? 'bg-[#3B7FA6] text-white'
                          : 'bg-white text-[#94A3B8]'
                  }`}
                >
                  {isPicked ? pickedPos : '?'}
                </span>
                <div className="flex-1">
                  <p className="font-medium leading-snug">{item.text}</p>
                  {isWrong && (
                    <p className="mt-1 text-[11px] font-bold text-[#B33933]">
                      Correct position: #{item.correctPosition}
                    </p>
                  )}
                </div>
              </button>
              {canSpeak && (
                <button
                  type="button"
                  onClick={() => handleSpeakSentence(item.id, item.text)}
                  aria-label={`Listen to sentence`}
                  className={`flex w-10 shrink-0 items-center justify-center rounded-2xl transition active:scale-95 ${
                    isSpeaking
                      ? 'bg-[#3B7FA6] text-white animate-pulse'
                      : 'bg-[#EAF3F8] text-[#3B7FA6] hover:bg-[#D7E9F4]'
                  }`}
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-5">
        {!checked ? (
          <button
            type="button"
            disabled={pickedIds.length < items.length}
            onClick={() => setChecked(true)}
            className={`w-full rounded-2xl py-3.5 font-display text-sm font-extrabold text-white transition ${
              pickedIds.length < items.length
                ? 'bg-[#CBD5E1] cursor-not-allowed'
                : 'bg-[#3B7FA6] hover:bg-[#2F6A8C]'
            }`}
          >
            {pickedIds.length < items.length
              ? `Pick ${items.length - pickedIds.length} more sentence(s)`
              : 'Check Order'}
          </button>
        ) : (
          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={reset}
              className="flex-1 rounded-2xl bg-[#F5F7FA] py-3.5 font-display text-sm font-extrabold text-[#4B5563]"
            >
              Try Again
            </button>
            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                onComplete(correctCount, items.length, correctCount * 10);
                setDone(true);
              }}
              className="flex-1 rounded-2xl bg-[#73A557] py-3.5 font-display text-sm font-extrabold text-white"
            >
              Finish ({correctCount}/{items.length})
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Shared Result Card with Mistake Review                                    */
/* -------------------------------------------------------------------------- */
interface MistakeItem {
  id: string;
  prompt: string;
  yourAnswer: string;
  correctAnswer: string;
  explanation?: string;
}

function QuizResultCard({
  score,
  total,
  xp,
  contextLabel,
  mistakes = [],
  onRetry,
  onBack,
}: {
  score: number;
  total: number;
  xp: number;
  contextLabel?: string;
  mistakes?: MistakeItem[];
  onRetry: () => void;
  onBack: () => void;
}) {
  const pct = Math.round((score / total) * 100);
  const starsEarned = pct >= 80 ? 3 : pct >= 50 ? 2 : 1;
  return (
    <div className="mx-auto w-full max-w-lg px-4 pt-safe pb-32 md:pt-8 animate-pop-in">
      {/* Celebratory Teal Sunburst Card (inspired by Image 1) */}
      <div className="bp-celebrate-bg relative overflow-clip rounded-[34px] px-6 pt-6 pb-7 text-center text-white shadow-[0_18px_40px_rgba(55,141,134,0.34)]">
        {contextLabel && (
          <span className="inline-block rounded-full bg-white/20 px-3.5 py-1 text-[11px] font-extrabold text-white backdrop-blur-sm">
            {contextLabel}
          </span>
        )}

        <div className="relative mx-auto mt-4 h-44 w-44 overflow-hidden rounded-[32px] shadow-[0_12px_28px_rgba(20,75,70,0.32)] ring-4 ring-white/20 animate-float-gentle">
          <img
            src="/images/mascot-trophy-stars.jpg"
            alt="Golden trophy with glowing stars"
            className="h-full w-full object-cover"
          />
        </div>

        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight drop-shadow-sm">
          {pct >= 80 ? 'Awesome Job! 🎉' : pct >= 50 ? 'Well Done! 🌟' : 'Great Practice!'}
        </h1>
        <p className="mt-1 text-sm font-semibold text-white/90">
          You finished and earned {starsEarned} shiny {starsEarned === 1 ? 'star' : 'stars'}!
        </p>

        {/* Crisp White Floating Stats Bar */}
        <div className="mt-5 grid grid-cols-3 divide-x divide-[#ECE9F6] rounded-[24px] bg-white p-4 text-[#1F2242] shadow-[0_10px_26px_rgba(20,75,70,0.22)]">
          <div className="px-1">
            <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF4D6] text-base">
              ⭐
            </span>
            <p className="mt-1.5 font-display text-xl font-extrabold text-[#1F2242]">
              +{xp}
            </p>
            <p className="text-[10px] font-bold text-[#7A7E99]">XP earned</p>
          </div>
          <div className="px-1">
            <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#E5F7EE] text-base">
              🎯
            </span>
            <p className="mt-1.5 font-display text-xl font-extrabold text-[#1F2242]">
              {pct}%
            </p>
            <p className="text-[10px] font-bold text-[#7A7E99]">Accuracy</p>
          </div>
          <div className="px-1">
            <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-full bg-[#F1ECFF] text-base">
              ✅
            </span>
            <p className="mt-1.5 font-display text-xl font-extrabold text-[#1F2242]">
              {score}/{total}
            </p>
            <p className="text-[10px] font-bold text-[#7A7E99]">Score</p>
          </div>
        </div>

        {/* Chunky 3D Action Buttons */}
        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            onClick={onRetry}
            aria-label="Play Again"
            className="flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-white text-[#378D86] shadow-[0_4px_0_rgba(20,75,70,0.25)] transition hover:scale-105 active:translate-y-[2px]"
          >
            <RotateCcw className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={onBack}
            className="bp-btn-3d-orange flex-1 rounded-full py-3.5 font-display text-[15px] font-extrabold text-white transition"
          >
            Continue
          </button>
        </div>
      </div>

      {/* Review Wrong Answers */}
      {mistakes.length > 0 && (
        <div className="mt-6 w-full text-left">
          <h2 className="mb-2.5 flex items-center gap-2 px-1 font-display text-sm font-extrabold text-[#1F2242]">
            <XCircle className="h-4 w-4 text-[#F04F5B]" />
            Review Mistakes ({mistakes.length})
          </h2>
          <div className="space-y-2.5">
            {mistakes.map((m) => (
              <div
                key={m.id}
                className="rounded-2xl border-2 border-[#FFD5DA] bg-white p-4 shadow-sm"
              >
                <p className="font-display text-sm font-extrabold leading-snug text-[#1F2242]">
                  {m.prompt}
                </p>

                <div className="mt-2.5 space-y-1.5 text-xs font-bold">
                  <p className="flex items-start gap-1.5 text-[#D13344]">
                    <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    <span>
                      <span>Your answer:</span> {m.yourAnswer}
                    </span>
                  </p>
                  <p className="flex items-start gap-1.5 text-[#1E7A45]">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2EAD63]" />
                    <span>
                      <span>Correct answer:</span> {m.correctAnswer}
                    </span>
                  </p>
                </div>

                {m.explanation && (
                  <p className="mt-2 border-t border-[#F4ECEF] pt-2 text-[11.5px] leading-relaxed text-[#6E7391]">
                    {m.explanation}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
