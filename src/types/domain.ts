import type { ClassLevel } from '../config/appConfig';

export type ModuleKey =
  | 'home'
  | 'learn'
  | 'practice'
  | 'challenge'
  | 'competition'
  | 'ai-tutor'
  | 'progress'
  | 'puzzle'
  | 'treasure-hunt'
  | 'admin';

export type SubjectId =
  | 'english'
  | 'hindi'
  | 'malayalam'
  | 'evs'
  | 'maths'
  | 'science'
  | 'social'
  | 'computer'
  | 'gk';

export interface DashboardTile {
  id: Exclude<ModuleKey, 'home'>;
  number: string;
  title: string;
  description: string;
  shortTag: string;
  artwork: string;
  bgColor: string;
  accentColor: string;
  borderColor: string;
}

export interface LessonExample {
  title: string;
  detail: string;
  visualEmoji: string;
}

export interface WordMeaning {
  term: string;
  meaning: string;
}

export interface GetSetGoSection {
  prompt: string;
  paragraphs: string[];
  imageUrl?: string;
  imageAlt?: string;
  questions: string[];
  /** Optional printed table headers shown below the warm-up illustration */
  tableColumns?: string[];
  tableRows?: number;
}

export interface StoryPanel {
  imageUrl: string;
  imageAlt: string;
  paragraphs: string[];
}

export interface TimelineEntry {
  year: string;
  device: string;
  inventor: string;
  capacity?: string;
  detail: string;
  imageUrl?: string;
  bgColor: string;
  accentColor: string;
}

export type VisualBlockKey =
  | 'data-info-memory-tree'
  | 'computer-memory-tree'
  | 'primary-rom'
  | 'ram-vs-rom'
  | 'storage-units-ladder'
  | 'storage-devices-part1'
  | 'storage-devices-part2'
  | 'flashback-lab'
  | 'ch2-os-cui-gui'
  | 'ch2-desktop-icons'
  | 'ch2-taskbar-parts'
  | 'ch2-volume-clock'
  | 'ch2-show-jump-practice'
  | 'ch2-control-panel'
  | 'ch2-shortcut-shortcuts'
  | 'ch2-flashback-lab'
  | 'ch3-intro-selecting'
  | 'ch3-select-tables'
  | 'ch3-insert-delete-undo'
  | 'ch3-copy-move'
  | 'ch3-practice-clipboard'
  | 'ch3-spelling-grammar'
  | 'ch3-thesaurus'
  | 'ch3-flashback-lab'
  | 'ch4-intro-fonts'
  | 'ch4-color-biu'
  | 'ch4-alignment'
  | 'ch4-lists'
  | 'ch4-spacing'
  | 'ch4-shortcuts'
  | 'ch4-printing'
  | 'ch4-flashback-lab'
  | 'ch5-internet-basics'
  | 'ch5-browser-window'
  | 'ch5-tabs-favorites-history'
  | 'ch5-nav-terms'
  | 'ch5-search-engine'
  | 'ch5-keywords-safety'
  | 'ch5-flashback-lab'
  | 'ch5-worksheet2'
  | 'ch6-intro-start'
  | 'ch6-window-components'
  | 'ch6-create-insert'
  | 'ch6-save-review'
  | 'ch6-views-slideshow'
  | 'ch6-open-layouts'
  | 'ch6-delete-nav-exit'
  | 'ch6-flashback'
  | 'ch7-intro-stepwise'
  | 'ch7-reasoning'
  | 'ch7-problem-solving'
  | 'ch7-algorithm'
  | 'ch7-flashback-lab'
  | 'ch8-desktop-files'
  | 'ch8-copy-move'
  | 'ch8-drag-rename'
  | 'ch8-delete-restore'
  | 'ch8-tampering-flashback'
  | 'ch8-lab-activities'
  | 'extra-win10-basics'
  | 'extra-win10-files'
  | 'extra-word2019'
  | 'extra-glossary'
  | 'extra-worksheets'
  | 'sci1-get-set-go'
  | 'sci1-food-leaf'
  | 'sci1-unusual-exp1'
  | 'sci1-exp2-exp3'
  | 'sci1-energy-balance'
  | 'sci2-terrestrial-1'
  | 'sci2-terrestrial-2'
  | 'sci2-aquatic'
  | 'sci2-grass'
  | 'sci2-unusual-rainforests'
  | 'sci3-mammals'
  | 'sci3-birds-egg'
  | 'sci3-frog-cockroach'
  | 'sci3-butterfly'
  | 'sci3-do-and-learn'
  | 'sci4-habitats-1'
  | 'sci4-habitats-2'
  | 'sci4-aerial-arboreal'
  | 'sci4-food-protection'
  | 'sci4-do-and-learn'
  | 'sci5-intro-nutrients'
  | 'sci5-nutrient-types'
  | 'sci5-digestion'
  | 'sci5-preparing'
  | 'sci5-preserving'
  | 'sci-t2-c1-sets'
  | 'sci-t2-c1-kinds-struct'
  | 'sci-t2-c1-care-microbes'
  | 'sci-t2-c1-microbes-useful'
  | 'sci-t2-c2-home-1'
  | 'sci-t2-c2-home-2'
  | 'sci-t2-c2-pool-road'
  | 'sci-t2-c2-first-aid'
  | 'sci-t2-c3-intro'
  | 'sci-t2-c3-fibres'
  | 'sci-t2-c3-regions-work'
  | 'sci-t2-c3-care'
  | 'sci-t2-c4-sun-air'
  | 'sci-t2-c4-breeze'
  | 'sci-t2-c4-water-forms'
  | 'sci-t2-c4-purify-ground'
  | 'sci-t2-c4-do-learn'
  | 'sci-t3-c1-sky-stars'
  | 'sci-t3-c1-solar-system'
  | 'sci-t3-c1-more-planets'
  | 'sci-t3-c1-earth-layers'
  | 'sci-t3-c1-seasons-festivals'
  | 'sci-t3-c1-do-learn'
  | 'sci-t3-c2-matter'
  | 'sci-t3-c2-states'
  | 'sci-t3-c2-interchange'
  | 'sci-t3-c2-dissolving'
  | 'sci-t3-c2-do-learn'
  | 'sci-t3-c3-force'
  | 'sci-t3-c3-work'
  | 'sci-t3-c3-machines'
  | 'sci-t3-c3-energy'
  | 'sci-t3-c3-do-learn'
  | 'sci-t3-c4-environment'
  | 'sci-t3-c4-pollution-types'
  | 'sci-t3-c4-waste'
  | 'sci-t3-c4-recycle'
  | 'sci-t3-c4-do-learn';

export interface StorySection {
  intro?: string;
  imageUrl?: string;
  imageAlt?: string;
  paragraphs: string[];
  /** Optional rich coded visual memory diagram (sharp text, zero blurry scans) */
  visualBlock?: VisualBlockKey;
  /** Optional visual vertical timeline cards (e.g. history of storage devices) */
  timeline?: TimelineEntry[];
  /** Optional multi-panel storybook layout (text-free image paired with its readable text) */
  panels?: StoryPanel[];
  /** Optional read-aloud transcript used by Listen to This Page for comic pages (not displayed) */
  narrationText?: string;
  /** Small inline green note printed inside the textbook page (no extra heading) */
  inlineNotes?: WordMeaning[];
  /** Index of the paragraph after which inlineNotes appears */
  inlineNotesAfterIndex?: number;
  author?: string;
  continuedNote?: string;
}

export type TermLabel = 'Ribbon Term 1' | 'Ribbon Term 2' | 'Ribbon Term 3';

export interface PoemContent {
  subtitle?: string;
  isSong?: boolean;
  stanzas: string[][];
  /** Optional bundled audio recording (.m4a/.mp3) for guaranteed cross-device narration */
  audioUrl?: string;
  /** Optional phonetic lines used by Listen to Lesson when no native OS voice is installed (e.g. Malayalam on macOS) */
  fallbackSpeechStanzas?: string[][];
  fallbackEnStanzas?: string[][];
  inlineNotes?: WordMeaning[];
  author?: string;
  imageUrl?: string;
  imageAlt?: string;
  secondaryImageUrl?: string;
  secondaryImageAlt?: string;
}

export interface LessonChapter {
  id: string;
  subjectId: SubjectId;
  classLevel: ClassLevel;
  term?: TermLabel | (string & {});
  chapterNumber: number;
  kind?: 'chapter' | 'poem' | 'extra';
  title: string;
  subtitle: string;
  durationMin: number;
  xpReward: number;
  illustrationEmoji: string;
  storyIntro: string;
  narrationText: string;
  keyPoints: string[];
  examples: LessonExample[];
  funFact: string;
  /** Optional poem layout matching textbook reading-for-fun pages */
  poemContent?: PoemContent;
  /** Optional rich storybook content matching prescribed textbook pages */
  getSetGo?: GetSetGoSection;
  storyContent?: StorySection;
  /** Additional sequential textbook pages (Page 3, Page 4, etc.) */
  extraPages?: StorySection[];
  wordMeanings?: WordMeaning[];
}

export interface SubjectInfo {
  id: SubjectId;
  name: string;
  shortName: string;
  emoji: string;
  bgColor: string;
  accentColor: string;
  description: string;
}

export interface QuizQuestion {
  id: string;
  subjectId: SubjectId;
  classLevel: ClassLevel;
  chapterTitle: string;
  prompt: string;
  visualEmoji: string;
  hint: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  xp: number;
}

export interface CompetitionEvent {
  id: string;
  title: string;
  scope: 'Class' | 'School' | 'Tournament';
  subjectName: string;
  dateLabel: string;
  participants: number;
  prizeBadge: string;
  status: 'Live' | 'Upcoming' | 'Completed';
  accentBg: string;
  accentColor: string;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  classLabel: string;
  points: number;
  streak: number;
  avatarEmoji: string;
  isCurrentStudent?: boolean;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  emoji: string;
  unlocked: boolean;
  bgColor: string;
}

export interface ChatMessage {
  id: string;
  role: 'assistant' | 'student';
  text: string;
  timestamp: string;
  topicTag?: string;
}

export interface StudentNote {
  id: string;
  chapterId: string;
  chapterTitle: string;
  content: string;
  updatedAt: string;
}

export interface StudentState {
  name: string;
  classLevel: ClassLevel;
  streak: number;
  points: number;
  completedChapterIds: string[];
  quizHistory: {
    id: string;
    subjectId: SubjectId;
    resultType?: 'quiz' | 'exam' | 'challenge';
    sourceId?: string;
    score: number;
    total: number;
    xpEarned?: number;
    date: string;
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
    };
  }[];
  joinedCompetitionIds: string[];
  challengesWon: number;
  notes: StudentNote[];
  weeklyMinutes: number[];
  subjectMastery: Record<SubjectId, number>;
}
