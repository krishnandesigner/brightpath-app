import {
  PRACTICE_CHAPTERS,
  type ActivityMeta,
  type ActivityQuestion,
  type TermLabel,
} from './chapter1Activities';
import { ALL_ACTIVITY_QUESTION_MAPS } from './challengeQuestionPool';
import { COMP_CH1_QUESTIONS } from './computerChapter1Activities';
import { COMP_CH2_QUESTIONS } from './computerChapter2Activities';
import { COMP_CH3_QUESTIONS } from './computerChapter3Activities';
import { COMP_CH4_QUESTIONS } from './computerChapter4Activities';
import { COMP_CH5_QUESTIONS } from './computerChapter5Activities';
import { COMP_CH6_QUESTIONS } from './computerChapter6Activities';
import { COMP_CH7_QUESTIONS } from './computerChapter7Activities';
import { COMP_CH8_QUESTIONS } from './computerChapter8Activities';
import { COMP_EXTRAS_QUESTIONS } from './computerExtrasActivities';
import { COMP_TEST_PAPERS_QUESTIONS } from './computerTestPapersActivities';
import type { ExamQuestionBlock, ExamSection, UnifiedExamPaper } from './examPapers';
import { MATCH_PAIRS_BY_ACTIVITY } from './puzzleGenerator';
import { LESSON_CHAPTERS } from './syllabusData';
import type { LessonChapter, WordMeaning } from '../types/domain';

export type ExamBuilderSubject = 'English' | 'Hindi' | 'Malayalam' | 'EVS' | 'Science' | 'Computer' | 'GK';

export type GkPaperFormat = 'auto' | 'paper-1' | 'paper-2';

export interface GenerateExamOptions {
  gkFormat?: GkPaperFormat;
}

const EXAM_QUESTION_MAPS: Record<string, ActivityQuestion[]> = {
  ...ALL_ACTIVITY_QUESTION_MAPS,
  ...COMP_CH1_QUESTIONS,
  ...COMP_CH2_QUESTIONS,
  ...COMP_CH3_QUESTIONS,
  ...COMP_CH4_QUESTIONS,
  ...COMP_CH5_QUESTIONS,
  ...COMP_CH6_QUESTIONS,
  ...COMP_CH7_QUESTIONS,
  ...COMP_CH8_QUESTIONS,
  ...COMP_EXTRAS_QUESTIONS,
  ...COMP_TEST_PAPERS_QUESTIONS,
};

export interface SelectableChapter {
  id: string;
  subject: ExamBuilderSubject;
  term?: TermLabel | (string & {});
  chapterNumber: number;
  kind: 'chapter' | 'poem';
  title: string;
  emoji: string;
  questionCount: number;
  meaningCount: number;
}

/** Tracks recently used question IDs across generated exams so papers stay fresh */
const SEEN_QUESTIONS_KEY = 'brightpath_exam_seen_qids_v1';

function loadSeenIds(): Set<string> {
  try {
    const raw = sessionStorage.getItem(SEEN_QUESTIONS_KEY);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw) as string[]);
  } catch {
    return new Set();
  }
}

function saveSeenIds(ids: Set<string>) {
  try {
    // Cap history to last 200 items so pools eventually recycle gracefully
    const arr = Array.from(ids).slice(-200);
    sessionStorage.setItem(SEEN_QUESTIONS_KEY, JSON.stringify(arr));
  } catch {
    // Ignore storage errors
  }
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickFresh<T extends { id: string }>(
  pool: T[],
  count: number,
  seen: Set<string>,
  usedNow: Set<string>
): T[] {
  const available = pool.filter((item) => !usedNow.has(item.id));
  const unseen = shuffle(available.filter((item) => !seen.has(item.id)));
  const seenFallback = shuffle(available.filter((item) => seen.has(item.id)));
  const chosen = [...unseen, ...seenFallback].slice(0, count);
  chosen.forEach((c) => {
    usedNow.add(c.id);
    seen.add(c.id);
  });
  return chosen;
}

function collectChapterMeanings(ch: LessonChapter): { word: string; meaning: string; source: string }[] {
  const out: { word: string; meaning: string; source: string }[] = [];
  const pushAll = (arr?: WordMeaning[]) => {
    if (!arr) return;
    for (const m of arr) {
      const cleaned = m.meaning.replace(/^[–—-]\s*/, '').trim();
      if (m.term && cleaned) {
        out.push({ word: m.term.trim(), meaning: cleaned, source: ch.title });
      }
    }
  };
  pushAll(ch.wordMeanings);
  pushAll(ch.poemContent?.inlineNotes);
  pushAll(ch.storyContent?.inlineNotes);
  if (ch.extraPages) {
    for (const pg of ch.extraPages) {
      pushAll(pg.inlineNotes);
    }
  }
  return out;
}

function isTrueFalseQuestion(q: ActivityQuestion): boolean {
  if (q.options.length !== 2) return false;
  const norm = q.options.map((o) => o.trim().toLowerCase());
  const hasTF =
    (norm.includes('true') && norm.includes('false')) ||
    (norm.includes('हाँ') && norm.includes('नहीं')) ||
    (norm.includes('yes') && norm.includes('no'));
  return hasTF;
}

function getTrueFalseAnswer(q: ActivityQuestion): boolean {
  const correctOpt = (q.options[q.correctIndex] ?? '').trim().toLowerCase();
  return correctOpt === 'true' || correctOpt === 'हाँ' || correctOpt === 'yes';
}

function isGrammarActivity(act: ActivityMeta): boolean {
  const hay = `${act.title} ${act.subtitle}`.toLowerCase();
  return (
    hay.includes('grammar') ||
    hay.includes('spell') ||
    hay.includes('suffix') ||
    hay.includes('prefix') ||
    hay.includes('opposite') ||
    hay.includes('antonym') ||
    hay.includes('synonym') ||
    hay.includes('homophone') ||
    hay.includes('homonym') ||
    hay.includes('article') ||
    hay.includes('punctuation') ||
    hay.includes('adverb') ||
    hay.includes('adjective') ||
    hay.includes('pronoun') ||
    hay.includes('tense') ||
    hay.includes('plural') ||
    hay.includes('possessive') ||
    hay.includes('word') ||
    hay.includes('वचन') ||
    hay.includes('विलोम') ||
    hay.includes('लिंग') ||
    hay.includes('संज्ञा') ||
    hay.includes('विशेषण') ||
    hay.includes('समानार्थ') ||
    hay.includes('सही शब्द') ||
    hay.includes('खाली स्थान')
  );
}

function isReadingOrLiteratureActivity(act: ActivityMeta): boolean {
  const hay = `${act.title} ${act.subtitle}`.toLowerCase();
  return (
    hay.includes('read and answer') ||
    hay.includes('read & answer') ||
    hay.includes('question') ||
    hay.includes('प्रश्न') ||
    hay.includes('पंक्ति') ||
    hay.includes('poem') ||
    hay.includes('true') ||
    hay.includes('हाँ') ||
    hay.includes('महापुरुष') ||
    hay.includes('इमारतें') ||
    hay.includes('प्रतीक') ||
    hay.includes('ऋतु')
  );
}

function extractReadingPassage(chapters: LessonChapter[]): {
  chapter: LessonChapter;
  title: string;
  isPoem: boolean;
  stanzas?: string[][];
  paragraphs?: string[];
} | null {
  const withContent = shuffle(
    chapters.filter(
      (c) =>
        (c.poemContent && c.poemContent.stanzas.length > 0) ||
        (c.storyContent && c.storyContent.paragraphs.length > 0) ||
        (c.extraPages && c.extraPages.some((p) => p.paragraphs.length > 0))
    )
  );
  const ch = withContent[0];
  if (!ch) return null;

  if (ch.poemContent && ch.poemContent.stanzas.length > 0) {
    const takeCount = Math.min(2, ch.poemContent.stanzas.length);
    const maxStart = Math.max(0, ch.poemContent.stanzas.length - takeCount);
    const startIdx = Math.floor(Math.random() * (maxStart + 1));
    return {
      chapter: ch,
      title: ch.title,
      isPoem: true,
      stanzas: ch.poemContent.stanzas.slice(startIdx, startIdx + takeCount),
    };
  }

  const allParas: string[] = [
    ...(ch.storyContent?.paragraphs ?? []),
    ...((ch.extraPages ?? []).flatMap((p) => p.paragraphs) ?? []),
  ].filter((p) => p.trim().length > 25 && !p.startsWith('अभ्यास शब्द:'));

  if (allParas.length === 0) return null;
  const takeCount = Math.min(2, allParas.length);
  const maxStart = Math.max(0, allParas.length - takeCount);
  const startIdx = Math.floor(Math.random() * (maxStart + 1));
  return {
    chapter: ch,
    title: ch.title,
    isPoem: false,
    paragraphs: allParas.slice(startIdx, startIdx + takeCount),
  };
}

/** Curated English grammar drills mirroring the school paper format (S/Q, P/S, Alphabetical Order) */
const ALPHA_WORD_SETS: { words: string[]; correctOrder: string[] }[] = [
  {
    words: ['Mango', 'Apple', 'Orange', 'Banana', 'Grapes', 'Cherry'],
    correctOrder: ['Apple', 'Banana', 'Cherry', 'Grapes', 'Mango', 'Orange'],
  },
  {
    words: ['Tiger', 'Elephant', 'Zebra', 'Giraffe', 'Lion', 'Monkey'],
    correctOrder: ['Elephant', 'Giraffe', 'Lion', 'Monkey', 'Tiger', 'Zebra'],
  },
  {
    words: ['Winter', 'Autumn', 'Summer', 'Spring', 'Monsoon'],
    correctOrder: ['Autumn', 'Monsoon', 'Spring', 'Summer', 'Winter'],
  },
  {
    words: ['Pencil', 'Eraser', 'Notebook', 'Crayon', 'Ruler', 'Book'],
    correctOrder: ['Book', 'Crayon', 'Eraser', 'Notebook', 'Pencil', 'Ruler'],
  },
  {
    words: ['April', 'June', 'August', 'February', 'December', 'July'],
    correctOrder: ['April', 'August', 'December', 'February', 'July', 'June'],
  },
];

const SQ_DRILL_ITEMS = [
  { id: 'sq1', text: 'The children played in the garden', expectedType: 'S' as const, expectedPunct: '.' as const, correctSentence: 'The children played in the garden.' },
  { id: 'sq2', text: 'Where is your English notebook', expectedType: 'Q' as const, expectedPunct: '?' as const, correctSentence: 'Where is your English notebook?' },
  { id: 'sq3', text: 'Have you finished your homework', expectedType: 'Q' as const, expectedPunct: '?' as const, correctSentence: 'Have you finished your homework?' },
  { id: 'sq4', text: 'The rabbit climbed onto a high rock', expectedType: 'S' as const, expectedPunct: '.' as const, correctSentence: 'The rabbit climbed onto a high rock.' },
  { id: 'sq5', text: 'Why was Raghu worried about the exam', expectedType: 'Q' as const, expectedPunct: '?' as const, correctSentence: 'Why was Raghu worried about the exam?' },
  { id: 'sq6', text: 'Birds build their nests in the trees', expectedType: 'S' as const, expectedPunct: '.' as const, correctSentence: 'Birds build their nests in the trees.' },
];

export function getSelectableChapters(
  subject: ExamBuilderSubject,
  classLevel?: number
): SelectableChapter[] {
  if (subject === 'Computer') {
    const compPractice = PRACTICE_CHAPTERS.filter(
      (p) =>
        p.subjectLabel.startsWith('Computer') &&
        (classLevel === undefined || Number(p.classLevel ?? 4) === Number(classLevel))
    );
    return compPractice.map((pch) => {
      let qCount = 0;
      for (const act of pch.activities) {
        if (act.type === 'mcq') {
          qCount += (EXAM_QUESTION_MAPS[act.id] ?? []).length;
        }
      }
      return {
        id: pch.id,
        subject: 'Computer',
        chapterNumber: pch.chapterNumber,
        kind: 'chapter',
        title: pch.title,
        emoji: pch.emoji,
        questionCount: qCount,
        meaningCount: 0,
      };
    });
  }
  const targetSubId = subject.toLowerCase();
  const lessons = LESSON_CHAPTERS.filter(
    (c) =>
      c.subjectId === targetSubId &&
      (classLevel === undefined || Number(c.classLevel) === Number(classLevel))
  );
  return lessons.map((ch) => {
    const practice = PRACTICE_CHAPTERS.find((p) => p.id === ch.id);
    let qCount = 0;
    if (practice) {
      for (const act of practice.activities) {
        if (act.type === 'mcq') {
          qCount += (EXAM_QUESTION_MAPS[act.id] ?? []).length;
        }
      }
    }
    const meanings = collectChapterMeanings(ch);
    return {
      id: ch.id,
      subject,
      term: ch.term,
      chapterNumber: ch.chapterNumber,
      kind: ch.kind === 'poem' ? 'poem' : 'chapter',
      title: ch.title,
      emoji: ch.illustrationEmoji,
      questionCount: qCount,
      meaningCount: meanings.length,
    };
  });
}

function parseBilingualMeaning(raw: string): { hindi: string; english: string } {
  const cleaned = raw.replace(/^[–—-]\s*/, '').trim();
  const parenMatch = cleaned.match(/^(.*?)\s*\(([^)]+)\)\s*$/);
  if (parenMatch) {
    return {
      hindi: parenMatch[1].trim(),
      english: parenMatch[2].trim(),
    };
  }
  return { hindi: cleaned, english: '' };
}

function buildHindiSpellingDistractor(word: string): string {
  // Subtle common Hindi matra swap so the spelling choice looks natural & educational
  const swaps: [string, string][] = [
    ['ी', 'ि'],
    ['ू', 'ु'],
    ['ा', ''],
    ['े', 'ै'],
    ['ो', 'ौ'],
    ['न्न', 'न'],
    ['स्त', 'सत'],
    ['श', 'स'],
    ['व', 'ब'],
  ];
  for (const [from, to] of swaps) {
    if (word.includes(from)) {
      const candidate = word.replace(from, to);
      if (candidate !== word && candidate.length >= 2) return candidate;
    }
  }
  return `${word}ा`;
}

function extractChapterSentences(ch: LessonChapter): string[] {
  const raw: string[] = [];
  if (ch.storyContent?.paragraphs) raw.push(...ch.storyContent.paragraphs);
  if (ch.storyContent?.panels) {
    for (const p of ch.storyContent.panels) raw.push(...p.paragraphs);
  }
  if (ch.extraPages) {
    for (const pg of ch.extraPages) {
      if (pg.paragraphs) raw.push(...pg.paragraphs);
      if (pg.panels) for (const p of pg.panels) raw.push(...p.paragraphs);
    }
  }
  if (ch.poemContent?.stanzas) {
    for (const st of ch.poemContent.stanzas) raw.push(st.join(' '));
  }
  return raw
    .join(' ')
    .split(/[।!?]\s*/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 16 && s.length <= 140);
}

function generateHindiSampleExam(chapterIds: string[]): UnifiedExamPaper {
  const seen = loadSeenIds();
  const usedNow = new Set<string>();

  const allHindiLessons = LESSON_CHAPTERS.filter((c) => c.subjectId === 'hindi');
  const allHindiPractice = PRACTICE_CHAPTERS.filter((p) => p.subjectLabel === 'Hindi');
  const selectedLessons = allHindiLessons.filter((c) => chapterIds.includes(c.id));
  const selectedPractice = allHindiPractice.filter((p) => chapterIds.includes(p.id));

  const activeLessons = selectedLessons.length > 0 ? selectedLessons : allHindiLessons;
  const activePractice = selectedPractice.length > 0 ? selectedPractice : allHindiPractice;

  const collectQs = (
    pchList: typeof allHindiPractice,
    matcher: (title: string, subtitle: string) => boolean
  ) => {
    const out: (ActivityQuestion & { sourceTag: string })[] = [];
    for (const pch of pchList) {
      for (const act of pch.activities) {
        if (act.type !== 'mcq') continue;
        if (!matcher(act.title, act.subtitle)) continue;
        const qs = EXAM_QUESTION_MAPS[act.id] ?? [];
        for (const q of qs) {
          out.push({ ...q, id: `${pch.id}:${q.id}`, sourceTag: pch.title });
        }
      }
    }
    return out;
  };

  const pickByMatcher = (
    matcher: (t: string, s: string) => boolean,
    count: number
  ) => {
    const primary = collectQs(activePractice, matcher);
    const pool = primary.length >= count ? primary : [...primary, ...collectQs(allHindiPractice, matcher)];
    const dedup = Array.from(new Map(pool.map((q) => [q.id, q])).values());
    return pickFresh(dedup, Math.min(count, dedup.length), seen, usedNow);
  };

  // Parse bilingual meanings from selected chapters (plus full Hindi pool for distractors)
  const buildMeanings = (lessons: LessonChapter[]) =>
    lessons.flatMap((ch) =>
      collectChapterMeanings(ch)
        .map((m, idx) => {
          const parsed = parseBilingualMeaning(m.meaning);
          return {
            id: `${ch.id}:hm:${idx}:${m.word}`,
            word: m.word.trim(),
            hindi: parsed.hindi,
            english: parsed.english,
            sourceTag: ch.title,
          };
        })
        .filter((m) => m.word && (m.hindi || m.english))
    );

  const selectedMeanings = buildMeanings(activeLessons);
  const allHindiMeanings = buildMeanings(allHindiLessons);
  const engDistractorPool = Array.from(new Set(allHindiMeanings.map((m) => m.english).filter(Boolean)));
  const hiDistractorPool = Array.from(new Set(allHindiMeanings.map((m) => m.hindi).filter(Boolean)));

  const meaningPoolEng = selectedMeanings.filter((m) => m.english);
  const meaningPoolHi = selectedMeanings.filter((m) => m.hindi);

  const secABlocks: ExamQuestionBlock[] = [];
  let qCounter = 1;

  // I. अंग्रेज़ी अर्थ लिखो। (3 marks · 0.5 each)
  const engChosen = pickFresh(
    meaningPoolEng.length >= 6 ? meaningPoolEng : allHindiMeanings.filter((m) => m.english),
    6,
    seen,
    usedNow
  );
  if (engChosen.length > 0) {
    secABlocks.push({
      kind: 'mcq-group',
      id: 'hi-gen-sec1-eng',
      numberLabel: 'I.',
      prompt: 'अंग्रेज़ी अर्थ लिखो। (write the meanings in English)',
      marks: 3,
      marksLabel: '[3 · 0.5 each]',
      items: engChosen.map((m) => {
        const distractors = shuffle(engDistractorPool.filter((e) => e !== m.english)).slice(0, 3);
        const options = shuffle([m.english, ...distractors]);
        return {
          id: `hi-gen-eng-${m.id}`,
          label: `${qCounter++}.`,
          prompt: m.word,
          options,
          correctIndex: options.indexOf(m.english),
          explanation: `${m.word} = ${m.english} (${m.sourceTag})`,
          sourceTag: m.sourceTag,
        };
      }),
    });
  }

  // II. हिन्दी अर्थ लिखो। (3 marks · 0.5 each)
  const hiChosen = pickFresh(
    meaningPoolHi.length >= 6 ? meaningPoolHi : allHindiMeanings.filter((m) => m.hindi),
    6,
    seen,
    usedNow
  );
  if (hiChosen.length > 0) {
    secABlocks.push({
      kind: 'mcq-group',
      id: 'hi-gen-sec2-hi',
      numberLabel: 'II.',
      prompt: 'हिन्दी अर्थ लिखो। (write the meanings in Hindi)',
      marks: 3,
      marksLabel: '[3 · 0.5 each]',
      items: hiChosen.map((m) => {
        const distractors = shuffle(hiDistractorPool.filter((h) => h !== m.hindi)).slice(0, 3);
        const options = shuffle([m.hindi, ...distractors]);
        return {
          id: `hi-gen-hi-${m.id}`,
          label: `${qCounter++}.`,
          prompt: m.word,
          options,
          correctIndex: options.indexOf(m.hindi),
          explanation: `${m.word} = ${m.hindi} (${m.sourceTag})`,
          sourceTag: m.sourceTag,
        };
      }),
    });
  }

  // III. विलोम शब्द लिखो। (2 marks · 0.5 each)
  const vilomChosen = pickByMatcher((t) => t.includes('विलोम'), 4);
  if (vilomChosen.length > 0) {
    secABlocks.push({
      kind: 'mcq-group',
      id: 'hi-gen-sec3-vilom',
      numberLabel: 'III.',
      prompt: 'विलोम शब्द लिखो। (write the opposites)',
      marks: 2,
      marksLabel: '[2 · 0.5 each]',
      items: vilomChosen.map((q) => ({
        id: `hi-gen-vilom-${q.id}`,
        label: `${qCounter++}.`,
        prompt: q.prompt,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        sourceTag: q.sourceTag,
      })),
    });
  }

  // IV. वचन बदलो। (2 marks · 0.5 each)
  const vachanChosen = pickByMatcher((t) => t.includes('वचन'), 4);
  if (vachanChosen.length > 0) {
    secABlocks.push({
      kind: 'mcq-group',
      id: 'hi-gen-sec4-vachan',
      numberLabel: 'IV.',
      prompt: 'वचन बदलो। (change the number)',
      marks: 2,
      marksLabel: '[2 · 0.5 each]',
      items: vachanChosen.map((q) => ({
        id: `hi-gen-vachan-${q.id}`,
        label: `${qCounter++}.`,
        prompt: q.prompt,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        sourceTag: q.sourceTag,
      })),
    });
  }

  // V. पर्याय शब्द लिखो। (2 marks · 1 each)
  const paryayChosen = pickByMatcher(
    (t, s) => t.includes('समानार्थी') || t.includes('समानार्थक') || t.includes('पर्याय') || s.includes('पर्याय'),
    2
  );
  if (paryayChosen.length > 0) {
    secABlocks.push({
      kind: 'mcq-group',
      id: 'hi-gen-sec5-paryay',
      numberLabel: 'V.',
      prompt: 'पर्याय शब्द लिखो। (write the synonyms)',
      marks: 2,
      marksLabel: '[2 · 1 each]',
      items: paryayChosen.map((q) => ({
        id: `hi-gen-paryay-${q.id}`,
        label: `${qCounter++}.`,
        prompt: q.prompt,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        sourceTag: q.sourceTag,
      })),
    });
  }

  // VI. ठीक शब्द लिखो। (1 mark · 0.5 each)
  const spellingChosen = pickByMatcher((t, s) => t.includes('वर्तनी') || s.includes('वर्तनी'), 2);
  const spellingItems =
    spellingChosen.length >= 2
      ? spellingChosen.map((q) => ({
          id: `hi-gen-sp-${q.id}`,
          label: `${qCounter++}.`,
          prompt: q.prompt,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
          sourceTag: q.sourceTag,
        }))
      : pickFresh(
          selectedMeanings.filter((m) => m.word.length >= 3 && !m.word.includes(' ')),
          2,
          seen,
          usedNow
        ).map((m) => {
          const wrong = buildHindiSpellingDistractor(m.word);
          const opts = shuffle([m.word, wrong]);
          return {
            id: `hi-gen-sp-auto-${m.id}`,
            label: `${qCounter++}.`,
            prompt: 'सही वर्तनी चुनिए:',
            options: opts,
            correctIndex: opts.indexOf(m.word),
            explanation: `सही शब्द: ${m.word}`,
            sourceTag: m.sourceTag,
          };
        });
  if (spellingItems.length > 0) {
    secABlocks.push({
      kind: 'mcq-group',
      id: 'hi-gen-sec6-spell',
      numberLabel: 'VI.',
      prompt: 'ठीक शब्द लिखो। (write the correct word)',
      marks: 1,
      marksLabel: '[1 · 0.5 each]',
      items: spellingItems,
    });
  }

  // VII. चुनकर लिखो। (6 marks · 1 each)
  const blanksChosen = pickByMatcher((t) => t.includes('खाली स्थान'), 6);
  const secBBlocks: ExamQuestionBlock[] = [];
  if (blanksChosen.length > 0) {
    secBBlocks.push({
      kind: 'mcq-group',
      id: 'hi-gen-sec7-fill',
      numberLabel: 'VII.',
      prompt: 'चुनकर लिखो। (choose the correct answer)',
      marks: blanksChosen.length,
      marksLabel: `[${blanksChosen.length} · 1 each]`,
      items: blanksChosen.map((q) => ({
        id: `hi-gen-fill-${q.id}`,
        label: `${qCounter++}.`,
        prompt: q.prompt,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        sourceTag: q.sourceTag,
      })),
    });
  }

  // Section VIII–XI (Writing as 2-option choices + Literature Q&A as 4-option MCQs)
  const secCBlocks: ExamQuestionBlock[] = [];

  // VIII. वाक्यों में प्रयोग करो। (3 marks · 2-option: 1 right, 1 wrong)
  const sentenceWords = pickFresh(
    selectedMeanings.filter((m) => m.word.length >= 2 && !m.word.includes(' ')),
    3,
    seen,
    usedNow
  );
  if (sentenceWords.length > 0) {
    secCBlocks.push({
      kind: 'mcq-group',
      id: 'hi-gen-sec8-sent',
      numberLabel: 'VIII.',
      prompt: 'वाक्यों में प्रयोग करो। (make the sentence)',
      marks: sentenceWords.length,
      marksLabel: `[${sentenceWords.length} · 1 each]`,
      items: sentenceWords.map((m) => {
        const rightSent = `${m.word} का अर्थ “${m.hindi || m.english}” होता है, जो पाठ “${m.sourceTag}” में आया है।`;
        const wrongOther = allHindiMeanings.find((x) => x.word !== m.word && x.hindi && x.hindi !== m.hindi);
        const wrongSent = `${m.word} का अर्थ “${wrongOther?.hindi || 'पहाड़'}” होता है और यह कभी नहीं बदलता।`;
        const opts = shuffle([rightSent, wrongSent]);
        return {
          id: `hi-gen-sent-${m.id}`,
          label: `${qCounter++}.`,
          prompt: m.word,
          options: opts,
          correctIndex: opts.indexOf(rightSent),
          explanation: rightSent,
          sourceTag: m.sourceTag,
        };
      }),
    });
  }

  // IX. कविता की पंक्तियाँ पूरी कीजिए। (3 marks · 2-option: 1 right verse, 1 wrong verse)
  const poemCandidates = activeLessons.filter((c) => c.kind === 'poem' && c.poemContent?.stanzas.length);
  const allPoems = allHindiLessons.filter((c) => c.kind === 'poem' && c.poemContent?.stanzas.length);
  const targetPoem = shuffle(poemCandidates.length > 0 ? poemCandidates : allPoems)[0];
  const otherPoem = allPoems.find((p) => p.id !== targetPoem?.id);
  if (targetPoem?.poemContent && otherPoem?.poemContent) {
    const rightStanza = targetPoem.poemContent.stanzas[0].join(' / ');
    const wrongStanza = otherPoem.poemContent.stanzas[0].join(' / ');
    const firstWord = targetPoem.poemContent.stanzas[0][0].split(' ')[0];
    const lastWord = targetPoem.poemContent.stanzas[0].slice(-1)[0].split(' ').slice(-2).join(' ');
    const opts = shuffle([rightStanza, wrongStanza]);
    secCBlocks.push({
      kind: 'mcq-group',
      id: 'hi-gen-sec9-poem',
      numberLabel: 'IX.',
      prompt: 'कविता की पंक्तियाँ पूरी कीजिए। (write the poem)',
      marks: 3,
      marksLabel: '[3]',
      items: [
        {
          id: `hi-gen-poem-${targetPoem.id}`,
          label: `${qCounter++}.`,
          prompt: `${firstWord} ………… ${lastWord}`,
          options: opts,
          correctIndex: opts.indexOf(rightStanza),
          explanation: `कविता: ${targetPoem.title}`,
          sourceTag: targetPoem.title,
        },
      ],
    });
  }

  // X. ‘<title>’ के बारे में पाँच वाक्य चुनिए। (5 marks · 2-option: 1 right summary, 1 wrong)
  const summaryTarget = shuffle(activeLessons)[0];
  const summaryOther = shuffle(allHindiLessons.filter((c) => c.id !== summaryTarget?.id))[0];
  if (summaryTarget && summaryOther) {
    const rightSents = extractChapterSentences(summaryTarget).slice(0, 4).join('। ');
    const wrongSents = extractChapterSentences(summaryOther).slice(0, 4).join('। ');
    if (rightSents && wrongSents) {
      const rightText = `${rightSents}।`;
      const wrongText = `${wrongSents}।`;
      const opts = shuffle([rightText, wrongText]);
      secCBlocks.push({
        kind: 'mcq-group',
        id: 'hi-gen-sec10-essay',
        numberLabel: 'X.',
        prompt: `‘${summaryTarget.title}’ के बारे में सही वाक्य चुनिए।`,
        marks: 5,
        marksLabel: '[5]',
        items: [
          {
            id: `hi-gen-essay-${summaryTarget.id}`,
            label: `${qCounter++}.`,
            prompt: 'सही पाँच वाक्य चुनिए:',
            options: opts,
            correctIndex: opts.indexOf(rightText),
            explanation: `सही पाठ: ${summaryTarget.title}`,
            sourceTag: summaryTarget.title,
          },
        ],
      });
    }
  }

  // XI. उत्तर लिखो। (10 marks · 5 × 2 each, clickable 4-option MCQs)
  const qaChosen = pickByMatcher((t) => t.includes('प्रश्न उत्तर'), 5);
  if (qaChosen.length > 0) {
    secCBlocks.push({
      kind: 'mcq-group',
      id: 'hi-gen-sec11-qa',
      numberLabel: 'XI.',
      prompt: 'उत्तर लिखो। (Answer the following)',
      marks: qaChosen.length * 2,
      marksLabel: `[${qaChosen.length * 2} · 2 each]`,
      items: qaChosen.map((q) => ({
        id: `hi-gen-qa-${q.id}`,
        label: `${qCounter++}.`,
        prompt: q.prompt,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        sourceTag: q.sourceTag,
      })),
    });
  }

  saveSeenIds(seen);

  const sections: ExamSection[] = [];
  if (secABlocks.length > 0) {
    sections.push({
      id: 'A',
      heading: 'SECTION I–VI',
      subheading: 'अर्थ, विलोम, वचन, पर्याय और सही शब्द (Vocabulary & Grammar)',
      blocks: secABlocks,
    });
  }
  if (secBBlocks.length > 0) {
    sections.push({
      id: 'B',
      heading: 'SECTION VII',
      subheading: 'चुनकर लिखो (Choose the correct answer)',
      blocks: secBBlocks,
    });
  }
  if (secCBlocks.length > 0) {
    sections.push({
      id: 'C',
      heading: 'SECTION VIII–XI',
      subheading: 'वाक्य, कविता, निबंध और प्रश्नोत्तर (Writing & Literature)',
      blocks: secCBlocks,
    });
  }

  const totalMarks = sections.reduce(
    (s, sec) => s + sec.blocks.reduce((bs, b) => bs + b.marks, 0),
    0
  );

  return {
    id: `gen-hindi-${Date.now()}`,
    source: 'generated',
    schoolName: 'BRIGHTPATH ICSE · PRACTICE EXAMINATION',
    title: 'Hindi Practice Paper (Sample Pattern)',
    subject: 'Hindi',
    subjectColor: '#C86D2D',
    subjectBg: '#FDF3EC',
    classLabel: 'Class IV',
    totalMarks,
    durationMinutes: 120,
    chapterSummary: activeLessons.map((c) => c.title).join(', '),
    instructions: [],
    sections,
  };
}

function generateComputerPracticeExam(chapterIds: string[]): UnifiedExamPaper {
  const seen = loadSeenIds();
  const usedNow = new Set<string>();
  const labels = ['a.', 'b.', 'c.', 'd.', 'e.', 'f.', 'g.', 'h.', 'i.', 'j.'];

  const selectedPractice = PRACTICE_CHAPTERS.filter((p) => chapterIds.includes(p.id));
  const mcqPool: (ActivityQuestion & { sourceTag: string })[] = [];
  const tfPool: (ActivityQuestion & { sourceTag: string })[] = [];
  const blankPool: (ActivityQuestion & { sourceTag: string })[] = [];
  const qaPool: (ActivityQuestion & { sourceTag: string })[] = [];

  for (const pch of selectedPractice) {
    for (const act of pch.activities) {
      if (act.type !== 'mcq') continue;
      const qs = EXAM_QUESTION_MAPS[act.id] ?? [];
      const titleLower = act.title.toLowerCase();
      for (const q of qs) {
        const entry = { ...q, id: `${pch.id}:${q.id}`, sourceTag: pch.title };
        if (isTrueFalseQuestion(q)) {
          tfPool.push(entry);
        } else if (titleLower.includes('blank') || q.prompt.includes('___')) {
          blankPool.push(entry);
        } else if (titleLower.includes('answer the question') || act.id.endsWith('-qa')) {
          qaPool.push(entry);
        } else {
          mcqPool.push(entry);
        }
      }
    }
  }

  const allNonTf = [...mcqPool, ...blankPool, ...qaPool];
  const sections: ExamSection[] = [];
  let qNum = 1;
  let totalMarks = 0;

  // SECTION A: Tick the Correct Answer (up to 8 MCQs, 1 mark each)
  const secAChosen = pickFresh(mcqPool.length > 0 ? mcqPool : allNonTf, Math.min(8, (mcqPool.length || allNonTf.length)), seen, usedNow);
  if (secAChosen.length > 0) {
    sections.push({
      id: 'A',
      heading: 'SECTION A',
      subheading: 'Tick (✓) the Correct Answer',
      blocks: [
        {
          kind: 'mcq-group',
          id: 'gen-comp-secA-mcq',
          numberLabel: `${qNum}.`,
          prompt: 'Choose the correct option for each question.',
          marks: secAChosen.length,
          marksLabel: '[1 mark each]',
          items: secAChosen.map((q, idx) => ({
            id: q.id,
            label: labels[idx] ?? `${idx + 1}.`,
            prompt: q.prompt,
            options: q.options,
            correctIndex: q.correctIndex,
            explanation: q.explanation,
            imageUrl: q.imageUrl,
            sourceTag: q.sourceTag,
          })),
        },
      ],
    });
    totalMarks += secAChosen.length;
    qNum += 1;
  }

  // SECTION B: Fill in the Blanks & True / False
  const secBBlocks: ExamQuestionBlock[] = [];
  const blankChosen = pickFresh(blankPool.length > 0 ? blankPool : allNonTf, Math.min(5, (blankPool.length || allNonTf.length)), seen, usedNow);
  if (blankChosen.length > 0) {
    secBBlocks.push({
      kind: 'mcq-group',
      id: 'gen-comp-secB-blanks',
      numberLabel: `${qNum}.`,
      prompt: 'Fill in the blanks by choosing the right option.',
      marks: blankChosen.length,
      marksLabel: '[1 mark each]',
      items: blankChosen.map((q, idx) => ({
        id: q.id,
        label: labels[idx] ?? `${idx + 1}.`,
        prompt: q.prompt,
        options: q.options,
        correctIndex: q.correctIndex,
        explanation: q.explanation,
        imageUrl: q.imageUrl,
        sourceTag: q.sourceTag,
      })),
    });
    totalMarks += blankChosen.length;
    qNum += 1;
  }
  const tfChosen = pickFresh(tfPool, Math.min(5, tfPool.length), seen, usedNow);
  if (tfChosen.length > 0) {
    secBBlocks.push({
      kind: 'true-false',
      id: 'gen-comp-secB-tf',
      numberLabel: `${qNum}.`,
      prompt: 'State True or False.',
      marks: tfChosen.length,
      marksLabel: '[1 mark each]',
      items: tfChosen.map((q, idx) => ({
        id: q.id,
        label: labels[idx] ?? `${idx + 1}.`,
        statement: q.prompt,
        answer: getTrueFalseAnswer(q),
        explanation: q.explanation,
        sourceTag: q.sourceTag,
      })),
    });
    totalMarks += tfChosen.length;
    qNum += 1;
  }
  if (secBBlocks.length > 0) {
    sections.push({
      id: 'B',
      heading: 'SECTION B',
      subheading: 'Fill in the Blanks & True / False',
      blocks: secBBlocks,
    });
  }

  // SECTION C: Short Answer Questions (2 marks each)
  const qaSource = qaPool.length >= 2 ? qaPool : allNonTf;
  const qaChosen = pickFresh(qaSource, Math.min(3, Math.max(0, qaSource.length)), seen, usedNow);
  if (qaChosen.length > 0) {
    sections.push({
      id: 'C',
      heading: 'SECTION C',
      subheading: 'Answer the Following Questions',
      blocks: qaChosen.map((q) => {
        const block: ExamQuestionBlock = {
          kind: 'written',
          id: `gen-comp-w-${q.id}`,
          numberLabel: `${qNum}.`,
          prompt: q.prompt,
          marks: 2,
          marksLabel: '[2]',
          modelAnswer: `${q.options[q.correctIndex]}. ${q.explanation}`,
          placeholder: 'Write your answer here...',
          sourceTag: q.sourceTag,
        };
        totalMarks += 2;
        qNum += 1;
        return block;
      }),
    });
  }

  saveSeenIds(seen);

  const chapterSummary =
    selectedPractice.length <= 2
      ? selectedPractice.map((c) => c.title).join(', ')
      : `${selectedPractice.length} chapters selected (${selectedPractice
          .slice(0, 2)
          .map((c) => c.title)
          .join(', ')} +${selectedPractice.length - 2} more)`;

  return {
    id: `gen-computer-${Date.now()}`,
    source: 'generated',
    schoolName: 'BRIGHTPATH COMPUTER EXAMINATION',
    title: 'Computer Practice Exam',
    subject: 'Computer',
    subjectColor: '#0284C7',
    subjectBg: '#E6F4FF',
    classLabel: 'Class : IV',
    totalMarks: Math.max(1, totalMarks),
    durationMinutes: Math.max(20, Math.round((totalMarks / 25) * 45)),
    instructions: [
      'Questions are generated strictly from your selected Computer chapters.',
      'Objective and True/False questions are auto-graded on submission.',
      'Short answer questions can be checked against the Model Answer Key.',
      'Tap "New Paper" after finishing to generate a fresh set of questions.',
    ],
    chapterSummary,
    sections,
  };
}

const GK_FORMAT_KEY = 'brightpath_gk_last_format_v1';

function resolveGkFormat(requested: GkPaperFormat = 'auto'): 'paper-1' | 'paper-2' {
  if (requested === 'paper-1' || requested === 'paper-2') {
    try {
      sessionStorage.setItem(GK_FORMAT_KEY, requested);
    } catch {
      // Ignore storage errors
    }
    return requested;
  }
  let next: 'paper-1' | 'paper-2' = 'paper-1';
  try {
    const prev = sessionStorage.getItem(GK_FORMAT_KEY);
    next = prev === 'paper-1' ? 'paper-2' : 'paper-1';
    sessionStorage.setItem(GK_FORMAT_KEY, next);
  } catch {
    next = 'paper-1';
  }
  return next;
}

function normalizeAnswerVariants(answer: string): string[] {
  const variants = new Set<string>();
  const add = (val: string) => {
    const clean = val.trim().replace(/[.?!]+$/, '').trim();
    if (clean) variants.add(clean);
  };
  add(answer);
  add(answer.replace(/\([^)]*\)/g, ' '));
  add(answer.replace(/^(the|a|an)\s+/i, ''));
  for (const part of answer.split(/\s*[·/,–-]\s*/)) {
    if (part.trim().length >= 3) add(part);
  }
  return Array.from(variants);
}

function shrinkMcqToThreeOptions(
  options: string[],
  correctIndex: number
): { options: string[]; correctIndex: number } {
  const safeCorrectIdx = Math.max(0, Math.min(options.length - 1, correctIndex));
  const correctOpt = options[safeCorrectIdx];
  if (options.length <= 3) {
    return { options: [...options], correctIndex: safeCorrectIdx };
  }
  const distractors = shuffle(
    options.filter((opt, idx) => idx !== safeCorrectIdx && opt !== correctOpt)
  ).slice(0, 2);
  const picked = shuffle([correctOpt, ...distractors]);
  return {
    options: picked,
    correctIndex: picked.indexOf(correctOpt),
  };
}

function buildGkBlankPrompt(prompt: string, answer: string): string | null {
  const trimmed = prompt.trim();
  if (/_{2,}/.test(trimmed)) return trimmed;
  if (answer.length >= 2 && trimmed.toLowerCase().includes(answer.toLowerCase())) {
    const escaped = answer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return trimmed.replace(new RegExp(escaped, 'i'), '__________');
  }
  if (/[:?]$/.test(trimmed)) {
    return `${trimmed.replace(/[:?]$/, '')}: __________`;
  }
  return `${trimmed} __________`;
}

function generateGkTestPaperExam(
  chapterIds: string[],
  requestedFormat: GkPaperFormat = 'auto'
): UnifiedExamPaper {
  const format = resolveGkFormat(requestedFormat);
  const seen = loadSeenIds();
  const usedNow = new Set<string>();
  const usedImages = new Set<string>();
  const selectedPractice = PRACTICE_CHAPTERS.filter(
    (p) => chapterIds.includes(p.id) && p.subjectLabel === 'GK'
  );

  type GkQ = ActivityQuestion & { sourceTag: string };
  const allQs: GkQ[] = [];
  const allMatchPairs: { id: string; left: string; right: string; sourceTag: string }[] = [];

  for (const pch of selectedPractice) {
    for (const act of pch.activities) {
      if (act.type === 'match') {
        const pairs = MATCH_PAIRS_BY_ACTIVITY[act.id] ?? [];
        for (const p of pairs) {
          allMatchPairs.push({
            id: `${pch.id}:${p.id}`,
            left: p.left,
            right: p.right,
            sourceTag: pch.title,
          });
        }
        continue;
      }
      if (act.type !== 'mcq') continue;
      const qs = EXAM_QUESTION_MAPS[act.id] ?? [];
      for (const q of qs) {
        allQs.push({
          ...q,
          id: `${pch.id}:${q.id}`,
          sourceTag: pch.title,
        });
      }
    }
  }

  const tfPool = allQs.filter(isTrueFalseQuestion);
  const nonTfPool = allQs.filter((q) => !isTrueFalseQuestion(q));
  const imagePool: GkQ[] = [];
  const seenImgPaths = new Set<string>();
  for (const q of shuffle(nonTfPool)) {
    if (q.imageUrl && !seenImgPaths.has(q.imageUrl)) {
      seenImgPaths.add(q.imageUrl);
      imagePool.push(q);
    }
  }
  const blankFirstPool = nonTfPool.filter((q) => /_{2,}/.test(q.prompt));
  const shortAnswerEligible = nonTfPool.filter(
    (q) => (q.options[q.correctIndex] ?? '').length <= 42
  );

  const pickFreshImages = (count: number): GkQ[] => {
    const picked = pickFresh(
      imagePool.filter((q) => q.imageUrl && !usedImages.has(q.imageUrl)),
      count,
      seen,
      usedNow
    );
    for (const p of picked) {
      if (p.imageUrl) usedImages.add(p.imageUrl);
    }
    return picked;
  };

  const letters = ['a', 'b', 'c', 'd', 'e', 'f', 'g'];
  const sections: ExamSection[] = [];
  let totalMarks = 0;

  // Section A (BOTH Test Paper 1 & Test Paper 2): Put a tick (✓) on the correct options (5 MCQs, 3 choices each)
  const mcqCandidates = nonTfPool.filter((q) => !/_{2,}/.test(q.prompt));
  const secAChosen = pickFresh(
    mcqCandidates.length >= 3 ? mcqCandidates : nonTfPool,
    Math.min(5, mcqCandidates.length || nonTfPool.length),
    seen,
    usedNow
  );
  if (secAChosen.length > 0) {
    sections.push({
      id: 'A',
      heading: 'SECTION A',
      subheading: 'Multiple Choice · Tick the Correct Option',
      blocks: [
        {
          kind: 'mcq-group',
          id: 'gen-gk-secA-tick',
          numberLabel: 'A.',
          prompt: 'Put a tick (✓) on the correct options:',
          marks: secAChosen.length,
          marksLabel: '[1 mark each]',
          tickStyle: true,
          items: secAChosen.map((q, idx) => {
            const shrunk = shrinkMcqToThreeOptions(q.options, q.correctIndex);
            return {
              id: q.id,
              label: `${idx + 1}.`,
              prompt: q.prompt,
              options: shrunk.options,
              correctIndex: shrunk.correctIndex,
              explanation: q.explanation,
              sourceTag: q.sourceTag,
            };
          }),
        },
      ],
    });
    totalMarks += secAChosen.length;
  }

  if (format === 'paper-1') {
    // Test Paper 1 — B: Identify the following (4 images)
    const imgChosen = pickFreshImages(Math.min(4, imagePool.length));
    if (imgChosen.length > 0) {
      sections.push({
        id: 'B',
        heading: 'SECTION B',
        subheading: 'Picture Identification',
        blocks: [
          {
            kind: 'image-identify',
            id: 'gen-gk-p1-secB-img',
            numberLabel: 'B.',
            prompt: 'Identify the following:',
            marks: imgChosen.length,
            marksLabel: '[1 mark each]',
            items: imgChosen.map((q, idx) => {
              const ans = q.options[q.correctIndex] ?? '';
              return {
                id: `gk-img-${q.id}`,
                label: `${idx + 1}`,
                imageUrl: q.imageUrl!,
                modelAnswer: ans,
                acceptedAnswers: normalizeAnswerVariants(ans),
                explanation: q.explanation,
                sourceTag: q.sourceTag,
              };
            }),
          },
        ],
      });
      totalMarks += imgChosen.length;
    }

    // Test Paper 1 — C: Match the following (5 pairs)
    const uniqueLeftPairs: typeof allMatchPairs = [];
    const seenLeft = new Set<string>();
    for (const p of shuffle(allMatchPairs)) {
      const k = p.left.trim().toLowerCase();
      if (!seenLeft.has(k)) {
        seenLeft.add(k);
        uniqueLeftPairs.push(p);
      }
      if (uniqueLeftPairs.length >= 5) break;
    }
    if (uniqueLeftPairs.length >= 2) {
      const shuffledRights = shuffle(uniqueLeftPairs.map((p) => p.right));
      // Ensure not identical ordering when possible
      if (
        shuffledRights.length > 1 &&
        shuffledRights.every((r, i) => r === uniqueLeftPairs[i].right)
      ) {
        const first = shuffledRights.shift()!;
        shuffledRights.push(first);
      }
      sections.push({
        id: 'C',
        heading: 'SECTION C',
        subheading: 'Match Column A with Column B',
        blocks: [
          {
            kind: 'match-pairs',
            id: 'gen-gk-p1-secC-match',
            numberLabel: 'C.',
            prompt: 'Match the following:',
            marks: uniqueLeftPairs.length,
            marksLabel: '[1 mark each]',
            pairs: uniqueLeftPairs.map((p, idx) => ({
              id: `gk-mp-${p.id}`,
              leftLabel: `${idx + 1}.`,
              left: p.left,
              right: p.right,
              sourceTag: p.sourceTag,
            })),
            shuffledRight: shuffledRights.map((text, idx) => ({
              key: letters[idx] ?? String(idx + 1),
              text,
            })),
          },
        ],
      });
      totalMarks += uniqueLeftPairs.length;
    }

    // Test Paper 1 — D: Fill in the blanks (5 items)
    const blankSource = [
      ...blankFirstPool,
      ...nonTfPool.filter((q) => !/_{2,}/.test(q.prompt) && !usedNow.has(q.id)),
    ];
    const blankChosen = pickFresh(
      blankSource.length > 0 ? blankSource : nonTfPool,
      Math.min(5, blankSource.length || nonTfPool.length),
      seen,
      usedNow
    );
    if (blankChosen.length > 0) {
      sections.push({
        id: 'D',
        heading: 'SECTION D',
        subheading: 'Fill in the Blanks',
        blocks: [
          {
            kind: 'short-answer-group',
            id: 'gen-gk-p1-secD-blanks',
            numberLabel: 'D.',
            prompt: 'Fill in the blanks:',
            marks: blankChosen.length,
            marksLabel: '[1 mark each]',
            layout: 'blanks',
            items: blankChosen.map((q, idx) => {
              const ans = q.options[q.correctIndex] ?? '';
              return {
                id: `gk-bl-${q.id}`,
                label: `${idx + 1}.`,
                prompt: buildGkBlankPrompt(q.prompt, ans) ?? q.prompt,
                modelAnswer: ans,
                acceptedAnswers: normalizeAnswerVariants(ans),
                explanation: q.explanation,
                sourceTag: q.sourceTag,
              };
            }),
          },
        ],
      });
      totalMarks += blankChosen.length;
    }
  } else {
    // Test Paper 2 — B: Name the following (5 items)
    const namePool =
      shortAnswerEligible.length >= 3 ? shortAnswerEligible : nonTfPool;
    const nameChosen = pickFresh(
      namePool,
      Math.min(5, namePool.length),
      seen,
      usedNow
    );
    if (nameChosen.length > 0) {
      sections.push({
        id: 'B',
        heading: 'SECTION B',
        subheading: 'One-Word / Short Recall',
        blocks: [
          {
            kind: 'short-answer-group',
            id: 'gen-gk-p2-secB-name',
            numberLabel: 'B.',
            prompt: 'Name the following:',
            marks: nameChosen.length,
            marksLabel: '[1 mark each]',
            layout: 'name',
            items: nameChosen.map((q, idx) => {
              const ans = q.options[q.correctIndex] ?? '';
              return {
                id: `gk-nm-${q.id}`,
                label: `${idx + 1}.`,
                prompt: q.prompt,
                modelAnswer: ans,
                acceptedAnswers: normalizeAnswerVariants(ans),
                explanation: q.explanation,
                sourceTag: q.sourceTag,
              };
            }),
          },
        ],
      });
      totalMarks += nameChosen.length;
    }

    // Test Paper 2 — C: State 'True' or 'False' (5 items)
    const tfChosen = pickFresh(tfPool, Math.min(5, tfPool.length), seen, usedNow);
    if (tfChosen.length > 0) {
      sections.push({
        id: 'C',
        heading: 'SECTION C',
        subheading: 'True or False',
        blocks: [
          {
            kind: 'true-false',
            id: 'gen-gk-p2-secC-tf',
            numberLabel: 'C.',
            prompt: "State 'True' or 'False':",
            marks: tfChosen.length,
            marksLabel: '[1 mark each]',
            items: tfChosen.map((q, idx) => ({
              id: `gk-tf-${q.id}`,
              label: `${idx + 1}.`,
              statement: q.prompt,
              answer: getTrueFalseAnswer(q),
              explanation: q.explanation,
              sourceTag: q.sourceTag,
            })),
          },
        ],
      });
      totalMarks += tfChosen.length;
    }

    // Test Paper 2 — D: Identify the following images (4 images)
    const imgChosen = pickFreshImages(Math.min(4, imagePool.length));
    if (imgChosen.length > 0) {
      sections.push({
        id: 'D',
        heading: 'SECTION D',
        subheading: 'Picture Identification',
        blocks: [
          {
            kind: 'image-identify',
            id: 'gen-gk-p2-secD-img',
            numberLabel: 'D.',
            prompt: 'Identify the following images:',
            marks: imgChosen.length,
            marksLabel: '[1 mark each]',
            items: imgChosen.map((q, idx) => {
              const ans = q.options[q.correctIndex] ?? '';
              return {
                id: `gk-img-${q.id}`,
                label: `${idx + 1}`,
                imageUrl: q.imageUrl!,
                modelAnswer: ans,
                acceptedAnswers: normalizeAnswerVariants(ans),
                explanation: q.explanation,
                sourceTag: q.sourceTag,
              };
            }),
          },
        ],
      });
      totalMarks += imgChosen.length;
    }
  }

  saveSeenIds(seen);

  const chapterSummary =
    selectedPractice.length <= 2
      ? selectedPractice.map((c) => c.title).join(', ')
      : `${selectedPractice.length} chapters selected (${selectedPractice
          .slice(0, 2)
          .map((c) => c.title)
          .join(', ')} +${selectedPractice.length - 2} more)`;

  const paperLabel = format === 'paper-1' ? 'Test Paper 1' : 'Test Paper 2';
  return {
    id: `gen-gk-${format}-${Date.now()}`,
    source: 'generated',
    schoolName: 'BRIGHTPATH GK EXAMINATION',
    title: `GK ${paperLabel}`,
    subject: 'GK',
    subjectColor: '#B45309',
    subjectBg: '#FEF7E6',
    classLabel: 'Class : IV',
    totalMarks: Math.max(1, totalMarks),
    durationMinutes: Math.max(20, Math.round(totalMarks * 1.5)),
    instructions: [
      `Follows your GK textbook ${paperLabel} format (${
        format === 'paper-1'
          ? 'Tick the options · Identify images · Match · Fill in the blanks'
          : 'Tick the options · Name the following · True/False · Identify images'
      }).`,
      'Questions are generated strictly from your selected GK chapters.',
      'All sections are auto-graded on submission (spelling-trimmed & case-insensitive).',
      'Tap "New Paper" after finishing to get a fresh test paper.',
    ],
    chapterSummary,
    sections,
  };
}

export function generatePracticeExam(
  subject: ExamBuilderSubject,
  chapterIds: string[],
  options?: GenerateExamOptions
): UnifiedExamPaper {
  if (subject === 'Hindi') {
    return generateHindiSampleExam(chapterIds);
  }
  if (subject === 'Computer') {
    return generateComputerPracticeExam(chapterIds);
  }
  if (subject === 'GK') {
    return generateGkTestPaperExam(chapterIds, options?.gkFormat);
  }
  const seen = loadSeenIds();
  const usedNow = new Set<string>();

  const selectedLessons = LESSON_CHAPTERS.filter((c) => chapterIds.includes(c.id));
  const selectedPractice = PRACTICE_CHAPTERS.filter((p) => chapterIds.includes(p.id));

  // Categorise textbook questions from selected chapters
  const allQs: (ActivityQuestion & { sourceTag: string; isGrammar: boolean; isLit: boolean })[] = [];
  for (const pch of selectedPractice) {
    for (const act of pch.activities) {
      if (act.type !== 'mcq') continue;
      const isMeaningAct =
        act.title.toLowerCase().includes('meaning') || act.title.includes('शब्दार्थ');
      if (isMeaningAct) continue; // Handled separately in Meaning section
      const qs = EXAM_QUESTION_MAPS[act.id] ?? [];
      for (const q of qs) {
        allQs.push({
          ...q,
          id: `${pch.id}:${q.id}`,
          sourceTag: pch.title,
          isGrammar: isGrammarActivity(act),
          isLit: isReadingOrLiteratureActivity(act),
        });
      }
    }
  }

  const tfPool = allQs.filter(isTrueFalseQuestion);
  const nonTfPool = allQs.filter((q) => !isTrueFalseQuestion(q));
  const grammarPool = nonTfPool.filter((q) => q.isGrammar);
  const litPool = nonTfPool.filter((q) => q.isLit);
  const fallbackPool = nonTfPool;

  // Collect textbook word meanings across selected chapters
  const meaningPool = shuffle(
    selectedLessons.flatMap((ch) =>
      collectChapterMeanings(ch).map((m, idx) => ({
        id: `${ch.id}:m:${idx}:${m.word}`,
        word: m.word,
        modelAnswer: m.meaning,
        sourceTag: m.source,
      }))
    )
  );

  let qNum = 1;
  const labels = ['a.', 'b.', 'c.', 'd.', 'e.', 'f.'];

  /* ---------------- SECTION A: Reading Extract (5 marks) ---------------- */
  const extract = extractReadingPassage(selectedLessons);
  const sectionABlocks: ExamQuestionBlock[] = [];
  let secAMarks = 0;

  if (extract) {
    // 1. Short written questions sourced from the extract chapter (up to 3)
    const extractChapterQs = shuffle(
      litPool.filter((q) => q.sourceTag === extract.title)
    );
    const chosenExtractMcqs = pickFresh(
      extractChapterQs.length >= 2 ? extractChapterQs : litPool.length >= 2 ? litPool : fallbackPool,
      Math.min(3, Math.max(0, (extractChapterQs.length || litPool.length || fallbackPool.length))),
      seen,
      usedNow
    );

    if (chosenExtractMcqs.length > 0) {
      sectionABlocks.push({
        kind: 'mcq-group',
        id: 'gen-secA-mcq',
        numberLabel: `${qNum}.`,
        prompt: 'Based on your reading of the chapter/extract, choose the correct answer.',
        marks: chosenExtractMcqs.length,
        marksLabel: `[1 mark each]`,
        items: chosenExtractMcqs.map((q, idx) => ({
          id: q.id,
          label: labels[idx] ?? `${idx + 1}.`,
          prompt: q.prompt,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
          imageUrl: q.imageUrl,
          sourceTag: q.sourceTag,
        })),
      });
      secAMarks += chosenExtractMcqs.length;
      qNum += 1;
    }

    const titleMarks = Math.max(1, 5 - secAMarks);
    if (subject === 'Malayalam') {
      const otherTitles = shuffle(
        LESSON_CHAPTERS.filter(
          (c) =>
            c.subjectId === subject.toLowerCase() &&
            c.title.trim() !== extract.title.trim()
        ).map((c) => c.title.trim())
      );
      const uniqueDistractors = Array.from(new Set(otherTitles)).slice(0, 3);
      if (uniqueDistractors.length >= 2) {
        const titleOpts = shuffle([extract.title.trim(), ...uniqueDistractors]);
        sectionABlocks.push({
          kind: 'mcq-group',
          id: 'gen-secA-title-mcq',
          numberLabel: `${qNum}.`,
          prompt: 'പാഠഭാഗത്തിന്റെ ശരിയായ തലക്കെട്ട് തിരഞ്ഞെടുക്കുക:',
          marks: titleMarks,
          marksLabel: `[${titleMarks}]`,
          items: [
            {
              id: 'gen-secA-title-q1',
              label: 'a.',
              prompt: extract.isPoem
                ? 'ഈ കവിത ഏത് പാഠത്തിൽ നിന്നാണ്?'
                : 'ഈ പാഠഭാഗം ഏത് പാഠത്തിൽ നിന്നാണ്?',
              options: titleOpts,
              correctIndex: titleOpts.indexOf(extract.title.trim()),
              explanation: extract.title,
              sourceTag: extract.title,
            },
          ],
        });
      } else {
        sectionABlocks.push({
          kind: 'written',
          id: 'gen-secA-title',
          numberLabel: `${qNum}.`,
          prompt: extract.isPoem
            ? 'Write a suitable title for the poem extract above and one line about what it describes.'
            : 'Write a suitable title for the passage above and one main idea from it.',
          marks: titleMarks,
          marksLabel: `[${titleMarks}]`,
          modelAnswer: `Title: ${extract.title}. ${
            extract.chapter.storyIntro || `From the textbook lesson "${extract.title}".`
          }`,
          placeholder: 'Write title and main idea...',
          sourceTag: extract.title,
        });
      }
    } else {
      sectionABlocks.push({
        kind: 'written',
        id: 'gen-secA-title',
        numberLabel: `${qNum}.`,
        prompt: extract.isPoem
          ? 'Write a suitable title for the poem extract above and one line about what it describes.'
          : 'Write a suitable title for the passage above and one main idea from it.',
        marks: titleMarks,
        marksLabel: `[${titleMarks}]`,
        modelAnswer: `Title: ${extract.title}. ${
          extract.chapter.storyIntro || `From the textbook lesson "${extract.title}".`
        }`,
        placeholder: 'Write title and main idea...',
        sourceTag: extract.title,
      });
    }
    secAMarks += titleMarks;
    qNum += 1;
  } else {
    const fallbackA = pickFresh(fallbackPool, Math.min(5, fallbackPool.length), seen, usedNow);
    if (fallbackA.length > 0) {
      sectionABlocks.push({
        kind: 'mcq-group',
        id: 'gen-secA-fallback',
        numberLabel: `${qNum}.`,
        prompt: 'Answer the following textbook questions.',
        marks: fallbackA.length,
        marksLabel: '[1 mark each]',
        items: fallbackA.map((q, idx) => ({
          id: q.id,
          label: labels[idx] ?? `${idx + 1}.`,
          prompt: q.prompt,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
          imageUrl: q.imageUrl,
          sourceTag: q.sourceTag,
        })),
      });
      secAMarks += fallbackA.length;
      qNum += 1;
    }
  }

  /* ---------------- SECTION B: Grammar & Language (10 marks) ------------- */
  const sectionBBlocks: ExamQuestionBlock[] = [];
  let secBMarks = 0;

  if (subject === 'English') {
    // 1. S/Q + punctuation drill (2 marks) matching school exam paper style
    const chosenSQ = shuffle(SQ_DRILL_ITEMS).slice(0, 2);
    sectionBBlocks.push({
      kind: 'type-punct',
      id: 'gen-secB-sq',
      numberLabel: `${qNum}.`,
      prompt:
        'Read these sentences. Write S if it is a statement or Q if it is a question. Put full stops or question marks at the end.',
      marks: 2,
      marksLabel: '[1 mark each]',
      choices: ['S', 'Q'],
      groups: [
        {
          items: chosenSQ.map((item, idx) => ({
            ...item,
            id: `${item.id}-${Date.now()}-${idx}`,
            label: labels[idx],
          })),
        },
      ],
    });
    secBMarks += 2;
    qNum += 1;

    // 2. Textbook Grammar MCQs (6 marks)
    const gramChosen = pickFresh(
      grammarPool.length >= 4 ? grammarPool : fallbackPool,
      6,
      seen,
      usedNow
    );
    if (gramChosen.length > 0) {
      sectionBBlocks.push({
        kind: 'mcq-group',
        id: 'gen-secB-gram',
        numberLabel: `${qNum}.`,
        prompt: 'Choose the correct grammar / vocabulary answer from the textbook.',
        marks: gramChosen.length,
        marksLabel: '[1 mark each]',
        items: gramChosen.map((q, idx) => ({
          id: q.id,
          label: labels[idx] ?? `${idx + 1}.`,
          prompt: q.prompt,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
          imageUrl: q.imageUrl,
          sourceTag: q.sourceTag,
        })),
      });
      secBMarks += gramChosen.length;
      qNum += 1;
    }

    // 3. Alphabetical order (2 marks) matching school paper Q8
    const alphaSet = shuffle(ALPHA_WORD_SETS)[0];
    sectionBBlocks.push({
      kind: 'alpha-order',
      id: 'gen-secB-alpha',
      numberLabel: `${qNum}.`,
      prompt: 'Arrange the words in alphabetical order.',
      marks: 2,
      marksLabel: '[2]',
      words: shuffle(alphaSet.words),
      correctOrder: alphaSet.correctOrder,
    });
    secBMarks += 2;
    qNum += 1;
  } else {
    const gramCount = Math.min(8, Math.max(0, (grammarPool.length || fallbackPool.length)));
    const gramChosen = pickFresh(
      grammarPool.length >= 4 ? grammarPool : fallbackPool,
      gramCount,
      seen,
      usedNow
    );
    if (gramChosen.length > 0) {
      sectionBBlocks.push({
        kind: 'mcq-group',
        id: 'gen-secB-lang-gram',
        numberLabel: `${qNum}.`,
        prompt:
          subject === 'Malayalam'
            ? 'പാഠപുസ്തകത്തിന്റെ അടിസ്ഥാനത്തിൽ ശരിയായ ഉത്തരം തിരഞ്ഞെടുക്കുക.'
            : 'Choose the correct grammar / vocabulary answer from the textbook.',
        marks: gramChosen.length,
        marksLabel: '[1 mark each]',
        items: gramChosen.map((q, idx) => ({
          id: q.id,
          label: labels[idx] ?? `${idx + 1}.`,
          prompt: q.prompt,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
          imageUrl: q.imageUrl,
          sourceTag: q.sourceTag,
        })),
      });
      secBMarks += gramChosen.length;
      qNum += 1;
    }
  }

  /* ---------------- SECTION C: Literature & Meanings (to reach ~25 marks) */
  const sectionCBlocks: ExamQuestionBlock[] = [];
  const targetRemaining = Math.max(5, 25 - secAMarks - secBMarks);

  // 1. Short-answer literature questions (up to 2 questions, 2 marks each)
  // Keep English as written; for Hindi & Malayalam show selectable MCQ options
  const writtenSource = pickFresh(
    litPool.length >= 2 ? litPool : fallbackPool,
    Math.min(2, Math.floor(targetRemaining / 3)),
    seen,
    usedNow
  );
  let secCMarks = 0;
  if (subject === 'Malayalam' && writtenSource.length > 0) {
    sectionCBlocks.push({
      kind: 'mcq-group',
      id: 'gen-secC-lit-mcq',
      numberLabel: `${qNum}.`,
      prompt: 'ശരിയായ ഉത്തരം തിരഞ്ഞെടുക്കുക:',
      marks: writtenSource.length * 2,
      marksLabel: '[2 marks each]',
      items: writtenSource.map((wq, idx) => ({
        id: `gen-lit-${wq.id}`,
        label: labels[idx] ?? `${idx + 1}.`,
        prompt: wq.prompt,
        options: wq.options,
        correctIndex: wq.correctIndex,
        explanation: wq.explanation,
        imageUrl: wq.imageUrl,
        sourceTag: wq.sourceTag,
      })),
    });
    secCMarks += writtenSource.length * 2;
    qNum += 1;
  } else {
    for (const wq of writtenSource) {
      sectionCBlocks.push({
        kind: 'written',
        id: `gen-w-${wq.id}`,
        numberLabel: `${qNum}.`,
        prompt: wq.prompt,
        marks: 2,
        marksLabel: '[2]',
        modelAnswer: `${wq.options[wq.correctIndex]}. ${wq.explanation}`,
        placeholder: 'Write your answer here...',
        sourceTag: wq.sourceTag,
      });
      secCMarks += 2;
      qNum += 1;
    }
  }

  // 2. True / False items (up to 4)
  const remainingAfterWritten = Math.max(0, targetRemaining - secCMarks);
  const tfCount = Math.min(4, tfPool.length, remainingAfterWritten);
  if (tfCount > 0) {
    const tfChosen = pickFresh(tfPool, tfCount, seen, usedNow);
    sectionCBlocks.push({
      kind: 'true-false',
      id: 'gen-secC-tf',
      numberLabel: `${qNum}.`,
      prompt: 'Write true or false.',
      marks: tfChosen.length,
      marksLabel: '[1 mark each]',
      items: tfChosen.map((q, idx) => ({
        id: q.id,
        label: labels[idx] ?? `${idx + 1}.`,
        statement: q.prompt,
        answer: getTrueFalseAnswer(q),
        explanation: q.explanation,
        sourceTag: q.sourceTag,
      })),
    });
    secCMarks += tfChosen.length;
    qNum += 1;
  }

  // 3. Word Meanings (fill remaining marks, up to 5)
  const needMeanings = Math.max(0, 25 - secAMarks - secBMarks - secCMarks);
  if (meaningPool.length > 0 && needMeanings > 0) {
    const mChosen = pickFresh(
      meaningPool,
      Math.min(5, needMeanings, meaningPool.length),
      seen,
      usedNow
    );
    if (mChosen.length > 0) {
      if (subject === 'Malayalam') {
        const subjectMeanings = Array.from(
          new Set([
            ...meaningPool.map((m) => m.modelAnswer.trim()),
            ...LESSON_CHAPTERS.filter((c) => c.subjectId === subject.toLowerCase()).flatMap((c) =>
              collectChapterMeanings(c).map((m) => m.meaning.trim())
            ),
          ])
        ).filter(Boolean);
        const mcqItems = mChosen.map((m, idx) => {
          const correct = m.modelAnswer.trim();
          const distractors = shuffle(subjectMeanings.filter((ans) => ans !== correct)).slice(0, 3);
          const options = shuffle([correct, ...distractors]);
          return {
            id: `${m.id}-mcq`,
            label: labels[idx] ?? `${idx + 1}.`,
            prompt: `“${m.word}” എന്ന വാക്കിന്റെ ശരിയായ അർത്ഥം ഏതാണ്?`,
            options,
            correctIndex: options.indexOf(correct),
            explanation: `${m.word} = ${correct}`,
            sourceTag: m.sourceTag,
          };
        });
        if (mcqItems.every((it) => it.options.length >= 2)) {
          sectionCBlocks.push({
            kind: 'mcq-group',
            id: 'gen-secC-meanings-mcq',
            numberLabel: `${qNum}.`,
            prompt: 'ശരിയായ അർത്ഥം തിരഞ്ഞെടുക്കുക:',
            marks: mcqItems.length,
            marksLabel: '[1 mark each]',
            items: mcqItems,
          });
        } else {
          sectionCBlocks.push({
            kind: 'meaning-group',
            id: 'gen-secC-meanings',
            numberLabel: `${qNum}.`,
            prompt: 'Write the meaning of the following:',
            marks: mChosen.length,
            marksLabel: '[1 mark each]',
            items: mChosen.map((m, idx) => ({
              id: m.id,
              label: labels[idx] ?? `${idx + 1}.`,
              word: m.word,
              modelAnswer: m.modelAnswer,
              sourceTag: m.sourceTag,
            })),
          });
        }
      } else {
        sectionCBlocks.push({
          kind: 'meaning-group',
          id: 'gen-secC-meanings',
          numberLabel: `${qNum}.`,
          prompt: 'Write the meaning of the following:',
          marks: mChosen.length,
          marksLabel: '[1 mark each]',
          items: mChosen.map((m, idx) => ({
            id: m.id,
            label: labels[idx] ?? `${idx + 1}.`,
            word: m.word,
            modelAnswer: m.modelAnswer,
            sourceTag: m.sourceTag,
          })),
        });
      }
      secCMarks += mChosen.length;
      qNum += 1;
    }
  }

  // If total is still under 25 (e.g., single poem with few meanings), top up with extra textbook MCQs
  const shortBy = Math.max(0, 25 - (secAMarks + secBMarks + secCMarks));
  if (shortBy > 0) {
    const extra = pickFresh(fallbackPool, shortBy, seen, usedNow);
    if (extra.length > 0) {
      sectionCBlocks.push({
        kind: 'mcq-group',
        id: 'gen-secC-extra',
        numberLabel: `${qNum}.`,
        prompt: 'Choose the correct answer from the textbook.',
        marks: extra.length,
        marksLabel: '[1 mark each]',
        items: extra.map((q, idx) => ({
          id: q.id,
          label: labels[idx] ?? `${idx + 1}.`,
          prompt: q.prompt,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
          imageUrl: q.imageUrl,
          sourceTag: q.sourceTag,
        })),
      });
      secCMarks += extra.length;
    }
  }

  saveSeenIds(seen);

  const sections: ExamSection[] = [];
  if (sectionABlocks.length > 0) {
    sections.push({
      id: 'A',
      heading: 'SECTION A',
      instruction: extract
        ? 'Read the following extract from your textbook and answer the questions that follow:'
        : 'Answer the following reading comprehension questions:',
      extract: extract
        ? {
            title: extract.title,
            isPoem: extract.isPoem,
            stanzas: extract.stanzas,
            paragraphs: extract.paragraphs,
            sourceChapter: extract.title,
          }
        : undefined,
      blocks: sectionABlocks,
    });
  }
  if (sectionBBlocks.length > 0) {
    sections.push({
      id: 'B',
      heading: 'SECTION B',
      subheading: 'Grammar & Language',
      blocks: sectionBBlocks,
    });
  }
  if (sectionCBlocks.length > 0) {
    sections.push({
      id: 'C',
      heading: 'SECTION C',
      subheading: 'Literature & Meanings',
      blocks: sectionCBlocks,
    });
  }

  const totalMarks = secAMarks + secBMarks + secCMarks;
  const chapterSummary =
    selectedLessons.length <= 2
      ? selectedLessons.map((c) => c.title).join(', ')
      : `${selectedLessons.length} chapters selected (${selectedLessons
          .slice(0, 2)
          .map((c) => c.title)
          .join(', ')} +${selectedLessons.length - 2} more)`;

  const romanMap: Record<number, string> = { 1: 'I', 2: 'II', 3: 'III', 4: 'IV', 5: 'V' };
  const detectedClass = selectedLessons[0]?.classLevel ?? 4;
  return {
    id: `gen-${subject.toLowerCase()}-${Date.now()}`,
    source: 'generated',
    schoolName: 'BRIGHTPATH PRACTICE EXAMINATION',
    title: `${subject} Practice Exam`,
    subject,
    subjectColor: subject === 'Science' ? '#059669' : '#4E8A6E',
    subjectBg: subject === 'Science' ? '#ECFDF5' : '#EEF6F1',
    classLabel: `Class : ${romanMap[detectedClass] ?? detectedClass}`,
    totalMarks,
    durationMinutes: Math.max(20, Math.round((totalMarks / 25) * 60)),
    instructions: [
      'Questions are generated strictly from your selected textbook chapters.',
      'Objective questions are auto-graded on submission.',
      'Written and meaning answers can be checked against the Model Answer Key.',
      'Tap "New Paper" after finishing to generate a fresh set of questions.',
    ],
    chapterSummary,
    sections,
  };
}
