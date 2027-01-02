import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Lightbulb,
  NotebookPen,
  Sparkles,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';
import { LESSON_CHAPTERS, SUBJECTS } from '../data/syllabusData';
import type { LessonChapter, StudentState, SubjectId } from '../types/domain';
import { ComputerVisualBlock } from './ComputerVisualBlocks';
import { ComputerCh2VisualBlock, isCh2VisualBlock } from './ComputerCh2VisualBlocks';
import { ComputerCh3VisualBlock, isCh3VisualBlock } from './ComputerCh3VisualBlocks';
import { ComputerCh4VisualBlock, isCh4VisualBlock } from './ComputerCh4VisualBlocks';
import { ComputerCh5VisualBlock, isCh5VisualBlock } from './ComputerCh5VisualBlocks';
import { ComputerCh6VisualBlock, isCh6VisualBlock } from './ComputerCh6VisualBlocks';
import { ComputerCh7VisualBlock, isCh7VisualBlock } from './ComputerCh7VisualBlocks';
import { ComputerCh8VisualBlock, isCh8VisualBlock } from './ComputerCh8VisualBlocks';
import { ComputerExtrasVisualBlock, isExtraVisualBlock } from './ComputerExtrasVisualBlocks';
import { ScienceCh1VisualBlock, isSciCh1VisualBlock } from './ScienceCh1VisualBlocks';
import { ScienceCh2VisualBlock, isSciCh2VisualBlock } from './ScienceCh2VisualBlocks';
import { ScienceCh3VisualBlock, isSciCh3VisualBlock } from './ScienceCh3VisualBlocks';
import { ScienceCh4VisualBlock, isSciCh4VisualBlock } from './ScienceCh4VisualBlocks';
import { ScienceCh5VisualBlock, isSciCh5VisualBlock } from './ScienceCh5VisualBlocks';
import { ScienceT2Ch1VisualBlock, isSciT2Ch1VisualBlock } from './ScienceT2Ch1VisualBlocks';
import { ScienceT2Ch2VisualBlock, isSciT2Ch2VisualBlock } from './ScienceT2Ch2VisualBlocks';
import { ScienceT2Ch3VisualBlock, isSciT2Ch3VisualBlock } from './ScienceT2Ch3VisualBlocks';
import { ScienceT2Ch4VisualBlock, isSciT2Ch4VisualBlock } from './ScienceT2Ch4VisualBlocks';
import { ScienceT3Ch1VisualBlock, isSciT3Ch1VisualBlock } from './ScienceT3Ch1VisualBlocks';
import { ScienceT3Ch2VisualBlock, isSciT3Ch2VisualBlock } from './ScienceT3Ch2VisualBlocks';
import { ScienceT3Ch3VisualBlock, isSciT3Ch3VisualBlock } from './ScienceT3Ch3VisualBlocks';
import { ScienceT3Ch4VisualBlock, isSciT3Ch4VisualBlock } from './ScienceT3Ch4VisualBlocks';
import { SchoolPlaygroundScene } from './SchoolPlaygroundScene';
import { EXAM_STORY_SCENE_URLS, ExamStoryScene } from './ExamStoryScenes';
import { WAY_TO_SCHOOL_SCENE_URLS, WayToSchoolScene } from './WayToSchoolScenes';
import { STORY_3D_MEDIA_MAP, StoryHeroMedia } from './StoryHeroMedia';
import {
  playNaturalSegments,
  singPoemLines,
  speakSegments,
  stopSpeaking,
  type SpeechSegment,
  type WordProgress,
} from '../utils/speech';
import {
  clearReadingHighlight,
  highlightSpokenPhrase,
} from '../utils/readingHighlight';

const EXTRA_SUBJECT_META: Record<
  string,
  { id: SubjectId; shortName: string; name: string; emoji: string; accentColor: string }
> = {
  maths: { id: 'maths', shortName: 'Maths', name: 'Mathematics', emoji: '🔢', accentColor: '#2563EB' },
  science: { id: 'science', shortName: 'Science', name: 'Science', emoji: '🔬', accentColor: '#059669' },
  social: { id: 'social', shortName: 'Social', name: 'Social Studies', emoji: '🗺️', accentColor: '#D97706' },
};

function sortTermsNaturally(terms: string[]): string[] {
  return [...terms].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

interface LearnViewProps {
  student: StudentState;
  extraChapters?: LessonChapter[];
  excludedBuiltInIds?: string[];
  initialChapterId?: string | null;
  onBack: () => void;
  onCompleteChapter: (chapterId: string, subjectId: SubjectId, xp: number) => void;
  onAddNote: (chapterId: string, chapterTitle: string, content: string) => void;
  onDeleteNote: (noteId: string) => void;
  onStartQuiz: () => void;
}

function splitListItems(rawList: string): string[] {
  return rawList
    .replace(/\.$/, '')
    .split(/\s*,\s*|\s+and\s+/i)
    .map((s) => s.trim())
    .filter(Boolean);
}

function renderEvsBody(text: string) {
  const pillClass =
    'inline-flex items-center rounded-full border border-[#B6DCC9] bg-[#EDF7F2] px-2.5 py-0.5 text-[13.5px] font-extrabold text-[#0F6E51]';

  // Pattern 1: "... Examples: Monkey, Crow, Squirrel and Koala."
  const exMatch = text.match(/^(.*?)\bExamples:\s*(.+)$/i);
  if (exMatch) {
    const before = exMatch[1].trim();
    const items = splitListItems(exMatch[2]);
    return (
      <span className="block space-y-2">
        {before && <span className="block">{before}</span>}
        <span className="flex flex-wrap items-center gap-1.5 pt-0.5">
          {items.map((item) => (
            <span key={item} className={pillClass}>
              {item}
            </span>
          ))}
        </span>
      </span>
    );
  }

  // Pattern 2: "Snake, Eagle, Elephant, Peacock and Deer also live in forests."
  //            "Cows, bullocks, horses, hens and ducks are farm animals. ..."
  const leadListMatch = text.match(
    /^([A-Z][A-Za-z-]+(?:,\s*[A-Za-z-]+)+\s+and\s+[A-Za-z-]+)\s+((?:also|are)\b.*)$/
  );
  if (leadListMatch) {
    const items = splitListItems(leadListMatch[1]);
    const rest = leadListMatch[2];
    return (
      <span className="flex flex-wrap items-center gap-1.5">
        {items.map((item) => (
          <span key={item} className={pillClass}>
            {item}
          </span>
        ))}
        <span className="ml-0.5">{rest}</span>
      </span>
    );
  }

  return <span>{text}</span>;
}

export function LearnView({
  student,
  extraChapters = [],
  excludedBuiltInIds = [],
  initialChapterId,
  onBack,
  onCompleteChapter,
  onAddNote,
  onDeleteNote,
  onStartQuiz,
}: LearnViewProps) {
  const allChapters = [
    ...LESSON_CHAPTERS.filter((c) => !excludedBuiltInIds.includes(c.id)),
    ...extraChapters,
  ];
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>('english');
  const [selectedTerm, setSelectedTerm] = useState<string>('');
  const [activeChapterId, setActiveChapterId] = useState<string | null>(
    () => initialChapterId ?? null
  );
  const activeChapter = activeChapterId
    ? (allChapters.find((c) => c.id === activeChapterId) ?? null)
    : null;
  const [pageIndex, setPageIndex] = useState(0);
  const [visitedPages, setVisitedPages] = useState<Set<number>>(() => new Set([0]));
  const autoCompletedRef = useRef<Set<string>>(new Set());
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [readingSectionId, setReadingSectionId] = useState<string | null>(null);
  const [activeSongLine, setActiveSongLine] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const ttsAbortRef = useRef<number>(0);
  const highlightCursorRef = useRef<number>(0);

  const onWordProgress = (info: WordProgress) => {
    const root =
      sectionRefs.current[info.segmentId] ??
      sectionRefs.current.storyContent ??
      null;
    highlightCursorRef.current = highlightSpokenPhrase({
      root,
      chunk: info.chunk,
      progress: info.progress,
      charIndex: info.charIndex,
      searchFrom: info.segmentId === 'header' ? 0 : highlightCursorRef.current,
    });
  };

  useEffect(() => {
    return () => {
      if (audioElRef.current) {
        audioElRef.current.ontimeupdate = null;
        audioElRef.current.pause();
        audioElRef.current = null;
      }
      clearReadingHighlight();
      stopSpeaking();
    };
  }, []);

  const classChapters = allChapters.filter(
    (c) => Number(c.classLevel) === Number(student.classLevel)
  );

  const availableSubjectItems = (() => {
    const presentIds = new Set(classChapters.map((c) => c.subjectId));
    const ordered = SUBJECTS.filter((s) => presentIds.has(s.id)).map((s) => ({
      id: s.id,
      shortName: s.shortName,
      emoji: s.emoji,
      accentColor: s.accentColor,
    }));
    for (const id of presentIds) {
      if (!ordered.some((item) => item.id === id) && EXTRA_SUBJECT_META[id]) {
        const extra = EXTRA_SUBJECT_META[id];
        ordered.push({
          id: extra.id,
          shortName: extra.shortName,
          emoji: extra.emoji,
          accentColor: extra.accentColor,
        });
      }
    }
    return ordered;
  })();

  const effectiveSubject: SubjectId | 'all' =
    selectedSubject === 'all' && availableSubjectItems.length > 1
      ? 'all'
      : availableSubjectItems.some((s) => s.id === selectedSubject)
        ? selectedSubject
        : (availableSubjectItems[0]?.id ?? 'all');

  const availableTerms =
    effectiveSubject === 'all'
      ? []
      : sortTermsNaturally(
          Array.from(
            new Set(
              classChapters
                .filter((c) => c.subjectId === effectiveSubject && c.term?.trim())
                .map((c) => c.term!.trim())
            )
          )
        );

  const effectiveTerm =
    availableTerms.length > 0 && availableTerms.includes(selectedTerm)
      ? selectedTerm
      : (availableTerms[0] ?? '');

  const chapters = classChapters.filter((c) => {
    const subjectMatch =
      effectiveSubject === 'all' || c.subjectId === effectiveSubject;
    const termMatch =
      effectiveSubject === 'all' ||
      availableTerms.length === 0 ||
      !c.term?.trim() ||
      c.term.trim() === effectiveTerm;
    return subjectMatch && termMatch;
  });

  const isPoem = (chapter: LessonChapter) => Boolean(chapter.poemContent);

  const isPaginatedBook = (chapter: LessonChapter) =>
    Boolean(chapter.storyContent);

  const getTotalPages = (chapter: LessonChapter) => {
    if (!isPaginatedBook(chapter)) return 1;
    return (chapter.getSetGo ? 1 : 0) + 1 + (chapter.extraPages?.length ?? 0);
  };

  const getPageLabels = (chapter: LessonChapter) =>
    Array.from({ length: getTotalPages(chapter) }, (_, i) => `Page ${i + 1}`);

  const buildPageSegments = (
    chapter: LessonChapter,
    currentPage: number
  ): SpeechSegment[] => {
    const subjectName =
      SUBJECTS.find((s) => s.id === chapter.subjectId)?.name ?? 'Lesson';

    if (chapter.poemContent) {
      const p = chapter.poemContent;
      const lang =
        chapter.subjectId === 'hindi'
          ? 'hi-IN'
          : chapter.subjectId === 'malayalam'
            ? 'ml-IN'
            : 'en-IN';
      const cleanTitle = chapter.title.replace(/\s*\([^)]*\)\s*/g, '').trim();
      const segs: SpeechSegment[] = [
        {
          id: 'header',
          text:
            lang === 'hi-IN'
              ? `${p.subtitle ? `${p.subtitle}। ` : ''}${cleanTitle}।`
              : lang === 'ml-IN'
                ? `${p.subtitle ? `${p.subtitle}. ` : ''}${cleanTitle}.`
                : `${cleanTitle}.${p.subtitle ? ` ${p.subtitle}.` : ''}`,
          lang,
          fallbackText:
            lang === 'ml-IN' ? 'पाठ 1. अरिविनटे पूंतोट्टम्.' : undefined,
          fallbackLang: lang === 'ml-IN' ? 'hi-IN' : undefined,
          fallbackEnText:
            lang === 'ml-IN' ? 'Lesson 1. Arivinte Poonthottam.' : undefined,
        },
      ];

      // Read stanza-by-stanza so browsers never truncate long poems
      p.stanzas.forEach((stanza, sIdx) => {
        const isLast = sIdx === p.stanzas.length - 1;
        const byAuthor =
          isLast && p.author
            ? lang === 'hi-IN' || lang === 'ml-IN'
              ? ` ${p.author}.`
              : ` By ${p.author}.`
            : '';
        segs.push({
          id: 'poem',
          text: `${stanza.join(' ')}${byAuthor}`,
          lang,
          fallbackText: p.fallbackSpeechStanzas?.[sIdx]?.join(' '),
          fallbackLang: p.fallbackSpeechStanzas ? 'hi-IN' : undefined,
          fallbackEnText: p.fallbackEnStanzas?.[sIdx]?.join(' '),
        });
      });

      return segs;
    }

    if (isPaginatedBook(chapter)) {
      const storyOffset = chapter.getSetGo ? 1 : 0;
      if (chapter.getSetGo && currentPage === 0) {
        const g = chapter.getSetGo;
        return [
          {
            id: 'header',
            text: `${subjectName}, Chapter ${chapter.chapterNumber}: ${chapter.title}.`,
          },
          {
            id: 'getsetgo',
            text: `Get Set, Go! ${g.prompt}${g.paragraphs.length ? ` ${g.paragraphs.join(' ')}` : ''}${g.questions.length ? ` ${g.questions.join(' ')}` : ''}`,
          },
        ];
      }

      const cleanChapterTitle = chapter.title.replace(/\s*\([^)]*\)\s*/g, '').trim();
      const chapterIntroLine =
        chapter.subjectId === 'malayalam'
          ? `പാഠം ${chapter.chapterNumber}: ${cleanChapterTitle}.`
          : chapter.subjectId === 'hindi'
            ? `पाठ ${chapter.chapterNumber}: ${cleanChapterTitle}.`
            : `${subjectName}, Chapter ${chapter.chapterNumber}: ${cleanChapterTitle}.`;
      const stripPageLabel = (intro?: string) =>
        intro && /^(പേജ്|page|पृष्ठ|पेज)\s*\d+/i.test(intro.trim()) ? '' : (intro ?? '');

      if (currentPage === storyOffset && chapter.storyContent) {
        if (chapter.storyContent.narrationText) {
          return [
            { id: 'header', text: chapterIntroLine },
            { id: 'storyContent', text: chapter.storyContent.narrationText },
          ];
        }
        const segs: SpeechSegment[] = [{ id: 'header', text: chapterIntroLine }];
        const intro = stripPageLabel(chapter.storyContent.intro).trim();
        if (intro) {
          segs.push({ id: 'p-0', text: intro });
        }
        chapter.storyContent.paragraphs.forEach((p, idx) => {
          const clean = p.trim();
          if (clean) segs.push({ id: `p-${idx}`, text: clean });
        });
        if (chapter.storyContent.panels) {
          chapter.storyContent.panels.forEach((panel, pIdx) => {
            const text = panel.paragraphs.join(' ').trim();
            if (text) segs.push({ id: `panel-${pIdx}`, text });
          });
        }
        return segs;
      }

      const extraPage = chapter.extraPages?.[currentPage - storyOffset - 1];
      if (extraPage) {
        if (extraPage.narrationText) {
          return [{ id: 'storyContent', text: extraPage.narrationText }];
        }
        const authorSuffix = extraPage.author ? ` By ${extraPage.author}.` : '';
        const segs: SpeechSegment[] = [];
        const intro = stripPageLabel(extraPage.intro).trim();
        if (intro) {
          segs.push({ id: 'p-0', text: intro });
        }
        if (extraPage.panels) {
          extraPage.panels.forEach((panel, pIdx) => {
            const text = panel.paragraphs.join(' ').trim();
            if (text) segs.push({ id: `panel-${pIdx}`, text });
          });
        }
        extraPage.paragraphs.forEach((p, idx) => {
          const clean = p.trim();
          if (clean) {
            const isLast = idx === extraPage.paragraphs.length - 1;
            segs.push({ id: `p-${idx}`, text: isLast ? `${clean}${authorSuffix}` : clean });
          }
        });
        return segs;
      }
    }

    // Standard single-page chapter
    return [
      {
        id: 'header',
        text: `${subjectName}, Chapter ${chapter.chapterNumber}: ${chapter.title}. ${chapter.subtitle}.`,
      },
      {
        id: 'story',
        text: `Story Idea. ${chapter.storyIntro}`,
      },
      {
        id: 'keypoints',
        text: `Key Takeaways. ${chapter.keyPoints
          .map((point, idx) => `${idx + 1}. ${point}`)
          .join(' ')}`,
      },
      {
        id: 'examples',
        text: `Illustrated Examples. ${chapter.examples
          .map((ex) => `${ex.title}: ${ex.detail}.`)
          .join(' ')}`,
      },
      {
        id: 'funfact',
        text: `Fun Fact. ${chapter.funFact}`,
      },
    ];
  };

  const stopAudio = () => {
    ttsAbortRef.current += 1;
    if (audioElRef.current) {
      audioElRef.current.ontimeupdate = null;
      audioElRef.current.pause();
      audioElRef.current.currentTime = 0;
      audioElRef.current = null;
    }
    clearReadingHighlight();
    highlightCursorRef.current = 0;
    stopSpeaking();
    setIsSpeaking(false);
    setReadingSectionId(null);
    setActiveSongLine(null);
  };

  const playDynamicTtsLines = (
    chapter: LessonChapter,
    langCode: 'hi' | 'ml',
    items: Array<{ segmentId: string; text: string }>
  ) => {
    const apiRoot = APP_CONFIG.apiBaseUrl.replace(/\/+$/, '');
    const base = APP_CONFIG.ttsApiUrl || (apiRoot ? `${apiRoot}/api/tts` : '/api/tts');
    const token = ++ttsAbortRef.current;
    highlightCursorRef.current = 0;
    setIsSpeaking(true);

    const playAt = (idx: number) => {
      if (token !== ttsAbortRef.current) return;
      if (idx >= items.length) {
        audioElRef.current = null;
        clearReadingHighlight();
        highlightCursorRef.current = 0;
        setIsSpeaking(false);
        setReadingSectionId(null);
        return;
      }
      const currentItem = items[idx];
      setReadingSectionId(currentItem.segmentId);
      const url = `${base}?lang=${langCode}&text=${encodeURIComponent(currentItem.text)}`;
      const audio = new Audio(url);
      audioElRef.current = audio;
      audio.ontimeupdate = () => {
        if (token !== ttsAbortRef.current) return;
        if (audio.duration && Number.isFinite(audio.duration) && audio.duration > 0) {
          onWordProgress({
            segmentId: currentItem.segmentId,
            chunk: currentItem.text,
            progress: audio.currentTime / audio.duration,
          });
        }
      };
      audio.onended = () => {
        if (token !== ttsAbortRef.current) return;
        audio.ontimeupdate = null;
        playAt(idx + 1);
      };
      audio.onerror = () => {
        if (token !== ttsAbortRef.current) return;
        audio.ontimeupdate = null;
        // If /api/tts is unavailable (e.g. static Netlify Drop), fall back cleanly to Web Speech API
        if (idx === 0) {
          audioElRef.current = null;
          speakSegments(
            buildPageSegments(chapter, pageIndex),
            (segmentId) => {
              setReadingSectionId(segmentId);
            },
            () => {
              clearReadingHighlight();
              setIsSpeaking(false);
              setReadingSectionId(null);
            },
            onWordProgress
          );
          return;
        }
        playAt(idx + 1);
      };
      onWordProgress({
        segmentId: currentItem.segmentId,
        chunk: currentItem.text,
        progress: 0,
      });
      audio.play().catch(() => {
        if (token !== ttsAbortRef.current) return;
        audio.ontimeupdate = null;
        if (idx === 0) {
          audioElRef.current = null;
          speakSegments(
            buildPageSegments(chapter, pageIndex),
            (segmentId) => {
              setReadingSectionId(segmentId);
            },
            () => {
              clearReadingHighlight();
              setIsSpeaking(false);
              setReadingSectionId(null);
            },
            onWordProgress
          );
        }
      });
    };

    playAt(0);
  };

  const handleToggleListen = (chapter: LessonChapter) => {
    if (isSpeaking) {
      stopAudio();
      return;
    }

    // Dynamic streaming TTS (zero local MP3 files!) for Hindi & Malayalam (poems & story pages)
    if (chapter.subjectId === 'hindi' || chapter.subjectId === 'malayalam') {
      stopSpeaking();
      const langCode = chapter.subjectId === 'hindi' ? 'hi' : 'ml';
      let items: Array<{ segmentId: string; text: string }> = [];
      if (chapter.poemContent) {
        const cleanTitle = chapter.title.replace(/\s*\([^)]*\)\s*/g, '').trim();
        items = [
          {
            segmentId: 'header',
            text: `${chapter.poemContent.subtitle ? `${chapter.poemContent.subtitle}. ` : ''}${cleanTitle}.`,
          },
          ...chapter.poemContent.stanzas.flat().map((text) => ({ segmentId: 'poem', text })),
        ];
      } else {
        const segs = buildPageSegments(chapter, pageIndex);
        items = segs.flatMap((s) =>
          s.text
            .split(/(?<=[।.!?])\s+/)
            .map((l) => l.trim())
            .filter(Boolean)
            .map((text) => ({ segmentId: s.id, text }))
        );
      }
      if (items.length > 0) {
        playDynamicTtsLines(chapter, langCode, items);
        return;
      }
    }

    if (chapter.poemContent?.audioUrl) {
      stopSpeaking();
      const audio = new Audio(chapter.poemContent.audioUrl);
      audioElRef.current = audio;
      setIsSpeaking(true);
      setReadingSectionId('poem');
      sectionRefs.current.poem?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
      audio.onended = () => {
        if (audioElRef.current === audio) {
          audioElRef.current = null;
        }
        setIsSpeaking(false);
        setReadingSectionId(null);
      };
      audio.onerror = () => {
        if (audioElRef.current === audio) {
          audioElRef.current = null;
        }
        // Fallback to Web Speech API if the audio file cannot play
        speakSegments(
          buildPageSegments(chapter, pageIndex),
          (segmentId) => setReadingSectionId(segmentId),
          () => {
            setIsSpeaking(false);
            setReadingSectionId(null);
          }
        );
      };
      audio.play().catch(() => {
        // Fallback to Web Speech API if autoplay/play fails
        if (audioElRef.current === audio) {
          audioElRef.current = null;
        }
        speakSegments(
          buildPageSegments(chapter, pageIndex),
          (segmentId) => setReadingSectionId(segmentId),
          () => {
            setIsSpeaking(false);
            setReadingSectionId(null);
          }
        );
      });
      return;
    }

    if (chapter.poemContent?.isSong) {
      setIsSpeaking(true);
      setReadingSectionId('poem');
      singPoemLines(
        chapter.poemContent.stanzas,
        (lineKey) => {
          setActiveSongLine(lineKey);
        },
        () => {
          setIsSpeaking(false);
          setReadingSectionId(null);
          setActiveSongLine(null);
        }
      );
      return;
    }

    highlightCursorRef.current = 0;
    setIsSpeaking(true);
    playNaturalSegments(
      buildPageSegments(chapter, pageIndex),
      (segmentId) => {
        setReadingSectionId(segmentId);
        if (!segmentId) {
          clearReadingHighlight();
          highlightCursorRef.current = 0;
        }
      },
      () => {
        clearReadingHighlight();
        highlightCursorRef.current = 0;
        setIsSpeaking(false);
        setReadingSectionId(null);
      },
      onWordProgress
    );
  };

  // Track viewed pages and mark lesson complete once ALL pages of the chapter have been viewed
  useEffect(() => {
    if (!activeChapter) return;
    setVisitedPages((prev) => {
      if (prev.has(pageIndex)) return prev;
      const next = new Set(prev);
      next.add(pageIndex);
      return next;
    });
  }, [activeChapter?.id, pageIndex]);

  useEffect(() => {
    if (!activeChapter) return;
    const total = getTotalPages(activeChapter);
    if (
      total > 0 &&
      visitedPages.size >= total &&
      !student.completedChapterIds.includes(activeChapter.id) &&
      !autoCompletedRef.current.has(activeChapter.id)
    ) {
      autoCompletedRef.current.add(activeChapter.id);
      onCompleteChapter(
        activeChapter.id,
        activeChapter.subjectId,
        activeChapter.xpReward
      );
    }
  }, [activeChapter, visitedPages, student.completedChapterIds, onCompleteChapter]);

  const handleGoToPage = (nextPage: number) => {
    stopAudio();
    setPageIndex(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectChapter = (chapter: LessonChapter) => {
    stopAudio();
    setPageIndex(0);
    setVisitedPages(new Set([0]));
    setActiveChapterId(chapter.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackFromChapter = () => {
    stopAudio();
    setPageIndex(0);
    setVisitedPages(new Set([0]));
    setActiveChapterId(null);
  };

  const handleSaveNote = () => {
    if (!activeChapter || !noteDraft.trim()) return;
    onAddNote(activeChapter.id, activeChapter.title, noteDraft);
    setNoteDraft('');
  };

  if (activeChapter) {
    const isCompleted = student.completedChapterIds.includes(activeChapter.id);
    const subject = SUBJECTS.find((s) => s.id === activeChapter.subjectId);
    const chapterNotes = student.notes.filter((n) => n.chapterId === activeChapter.id);
    const poemMode = isPoem(activeChapter);
    const paginated = isPaginatedBook(activeChapter);
    const totalPages = getTotalPages(activeChapter);
    const pageLabels = getPageLabels(activeChapter);

    const storyOffset = activeChapter.getSetGo ? 1 : 0;
    const showGetSetGo =
      paginated && Boolean(activeChapter.getSetGo) && pageIndex === 0;
    const activeStoryPage =
      paginated && pageIndex === storyOffset
        ? activeChapter.storyContent
        : paginated && pageIndex > storyOffset
          ? activeChapter.extraPages?.[pageIndex - storyOffset - 1]
          : undefined;
    const activeInlineNotes =
      activeStoryPage?.inlineNotes ??
      (pageIndex === storyOffset ? activeChapter.wordMeanings : undefined);
    const activeInlineIndex = activeStoryPage?.inlineNotesAfterIndex ?? 3;
    const showStoryPage = Boolean(activeStoryPage);
    const showSummaryPage = !paginated && !poemMode;

    return (
      <div className="mx-auto w-full max-w-3xl px-5 pt-safe pb-28 sm:px-6 md:pt-8 animate-fade-up">
        {/* Top Navigation Bar */}
        <div className="flex items-center justify-between gap-2 py-3">
          <button
            type="button"
            onClick={handleBackFromChapter}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F7FA] px-3.5 py-2 text-xs font-bold text-[#374151] transition hover:bg-[#E8EEF5]"
          >
            <ArrowLeft className="h-4 w-4" />
            Chapters
          </button>

          <div className="flex items-center gap-1.5">
            {isCompleted ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF5EC] px-2.5 py-1.5 text-[11px] font-extrabold text-[#5B8E44]">
                <CheckCircle2 className="h-3.5 w-3.5" /> Done
              </span>
            ) : paginated && totalPages > 1 ? (
              <span className="rounded-full bg-[#F5F7FA] px-2.5 py-1.5 text-[11px] font-bold text-[#6B7280]">
                {Math.min(visitedPages.size, totalPages)}/{totalPages} pages
              </span>
            ) : null}
            <span
              style={{
                backgroundColor: subject?.bgColor ?? '#EEF5EC',
                color: subject?.accentColor ?? '#5B8E44',
              }}
              className="rounded-full px-3 py-1.5 text-[11px] font-extrabold whitespace-nowrap"
            >
              {[
                subject?.shortName,
                activeChapter.term?.replace('Ribbon Term ', 'Ribbon '),
                poemMode ? 'Poem' : `Ch ${activeChapter.chapterNumber}`,
              ]
                .filter(Boolean)
                .join(' · ')}
            </span>
          </div>
        </div>

        {/* Clickable Page Tabs for Storybook Chapters */}
        {paginated && totalPages > 1 && (
          <div className="mt-1 flex items-center gap-1.5 rounded-2xl bg-[#F5F6F8] p-1">
            {pageLabels.map((label, idx) => (
              <button
                key={label}
                type="button"
                onClick={() => handleGoToPage(idx)}
                className={`flex-1 rounded-xl py-2 text-[11px] font-extrabold transition sm:text-xs ${
                  pageIndex === idx
                    ? 'bg-white text-[#3B7FA6] shadow-sm'
                    : 'text-[#6B7280] hover:text-[#374151]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        {/* Compact Single-Row Chapter Header & Icon-Only Audio Button */}
        <div
          style={{ backgroundColor: subject?.bgColor ?? '#EEF5EC' }}
          className="mt-3 flex items-center gap-4 rounded-[24px] px-4 py-4 sm:px-5"
        >
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/90 text-3xl shadow-sm">
            {activeChapter.illustrationEmoji}
          </div>

          <div className="min-w-0 flex-1 text-left">
            <h1 className="truncate font-display text-[17px] font-extrabold leading-tight text-[#1F2937] sm:text-xl">
              {activeChapter.title}
            </h1>
            <p className="mt-1 flex items-center gap-2.5 truncate text-xs font-semibold text-[#5B6675] sm:text-sm">
              <span>{paginated ? pageLabels[pageIndex] : activeChapter.subtitle}</span>
              {!paginated && !poemMode && (
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {activeChapter.durationMin} min
                </span>
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleToggleListen(activeChapter)}
            aria-label={
              isSpeaking
                ? activeChapter.poemContent?.isSong
                  ? 'Stop Song'
                  : 'Stop Audio'
                : activeChapter.poemContent?.isSong
                  ? 'Play Song'
                  : 'Listen to Lesson'
            }
            title={
              isSpeaking
                ? 'Stop Audio'
                : activeChapter.poemContent?.isSong
                  ? 'Play Song ♪'
                  : 'Listen to This Page'
            }
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white shadow-sm transition active:scale-95 ${
              isSpeaking
                ? 'bg-[#D44F47] hover:bg-[#BE443D]'
                : 'bg-[#3B7FA6] hover:bg-[#2F6A8C]'
            }`}
          >
            {isSpeaking ? (
              <VolumeX className="h-5 w-5" />
            ) : (
              <Volume2 className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* POEM VIEW: Exact printed poem, inline note box & illustrations */}
        {poemMode && activeChapter.poemContent && (
          <div
            ref={(el) => {
              sectionRefs.current.poem = el;
            }}
            className={`mt-5 rounded-[26px] border p-5 transition-all duration-300 sm:p-6 animate-fade-up ${
              readingSectionId === 'poem'
                ? 'border-[#3B7FA6] bg-[#F4F9FD] ring-4 ring-[#3B7FA6]/12'
                : 'border-[#EEF2F6] bg-white'
            }`}
          >
            {readingSectionId === 'poem' && (
              <div className="mb-3 flex justify-end">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#3B7FA6] px-2.5 py-0.5 text-[10px] font-bold text-white animate-pulse">
                  <Volume2 className="h-3 w-3" /> Reading
                </span>
              </div>
            )}

            {activeChapter.poemContent.imageUrl &&
              activeChapter.poemContent.secondaryImageUrl &&
              (STORY_3D_MEDIA_MAP[activeChapter.poemContent.imageUrl] ? (
                <div className="mb-5">
                  <StoryHeroMedia
                    {...STORY_3D_MEDIA_MAP[activeChapter.poemContent.imageUrl]}
                    alt={activeChapter.poemContent.imageAlt ?? activeChapter.title}
                  />
                </div>
              ) : (
                <div className="mb-5 overflow-hidden rounded-2xl bg-[#FAF6EE] shadow-sm">
                  <img
                    src={activeChapter.poemContent.imageUrl}
                    alt={activeChapter.poemContent.imageAlt ?? activeChapter.title}
                    className="h-auto w-full object-cover"
                  />
                </div>
              ))}

            <div className="space-y-5 text-[16px] leading-[1.75] text-[#2D3748]">
              {activeChapter.poemContent.stanzas.map((stanza, sIdx) => (
                <div key={sIdx}>
                  {stanza.map((line, lIdx) => {
                    const isLineActive = activeSongLine === `${sIdx}-${lIdx}`;
                    return (
                      <p
                        key={lIdx}
                        className={`rounded-lg px-2 py-0.5 transition-all duration-200 ${
                          isLineActive
                            ? 'bg-[#EEF6F1] font-bold text-[#2F6A8C] scale-[1.01]'
                            : 'font-medium'
                        }`}
                      >
                        {isLineActive && (
                          <span className="mr-1.5 text-[#4E8A6E]">♪</span>
                        )}
                        {line}
                      </p>
                    );
                  })}
                  {sIdx === 1 &&
                    activeChapter.subjectId !== 'hindi' &&
                    activeChapter.poemContent?.inlineNotes &&
                    activeChapter.poemContent.inlineNotes.length > 0 && (
                      <div className="my-4 max-w-md rounded-xl border border-[#C6DCB8] bg-[#F7FBF3] px-3.5 py-2.5 text-[13px] leading-snug text-[#374151]">
                        {activeChapter.poemContent.inlineNotes.map((item) => (
                          <p key={item.term} className="my-0.5">
                            <span className="font-bold text-[#2F6A8C]">
                              {item.term}
                            </span>{' '}
                            {item.meaning}
                          </p>
                        ))}
                      </div>
                    )}
                </div>
              ))}
            </div>

            {activeChapter.poemContent.author && (
              <p className="mt-5 text-right text-[15px] font-medium italic text-[#374151]">
                {activeChapter.poemContent.author}
              </p>
            )}

            {activeChapter.poemContent.secondaryImageUrl ? (
              STORY_3D_MEDIA_MAP[activeChapter.poemContent.secondaryImageUrl] ? (
                <div className="mt-5">
                  <StoryHeroMedia
                    {...STORY_3D_MEDIA_MAP[activeChapter.poemContent.secondaryImageUrl]}
                    alt={activeChapter.poemContent.secondaryImageAlt ?? activeChapter.title}
                  />
                </div>
              ) : (
                <div className="mt-5 overflow-hidden rounded-2xl bg-[#FAF6EE] shadow-sm">
                  <img
                    src={activeChapter.poemContent.secondaryImageUrl}
                    alt={activeChapter.poemContent.secondaryImageAlt ?? activeChapter.title}
                    className="h-auto w-full object-cover"
                  />
                </div>
              )
            ) : (
              activeChapter.poemContent.imageUrl &&
              (STORY_3D_MEDIA_MAP[activeChapter.poemContent.imageUrl] ? (
                <div className="mt-5">
                  <StoryHeroMedia
                    {...STORY_3D_MEDIA_MAP[activeChapter.poemContent.imageUrl]}
                    alt={activeChapter.poemContent.imageAlt ?? activeChapter.title}
                  />
                </div>
              ) : (
                <div className="mt-5 overflow-hidden rounded-2xl bg-[#EEF5EC] shadow-sm">
                  <img
                    src={activeChapter.poemContent.imageUrl}
                    alt={activeChapter.poemContent.imageAlt ?? activeChapter.title}
                    className="h-auto w-full object-cover"
                  />
                </div>
              ))
            )}

            {activeChapter.subjectId === 'hindi' &&
              activeChapter.poemContent.inlineNotes &&
              activeChapter.poemContent.inlineNotes.length > 0 && (
                <div className="mt-5 rounded-xl border border-[#C6DCB8] bg-[#F7FBF3] px-4 py-3 text-[13px] leading-snug text-[#374151]">
                  <div className="grid grid-cols-1 gap-x-4 gap-y-1 sm:grid-cols-2">
                    {activeChapter.poemContent.inlineNotes.map((item) => (
                      <p key={item.term} className="my-0.5">
                        <span className="font-bold text-[#2F6A8C]">
                          {item.term}
                        </span>{' '}
                        {item.meaning}
                      </p>
                    ))}
                  </div>
                </div>
              )}
          </div>
        )}

        {/* PAGE 1: Get Set, Go! (Screenshot 1) */}
        {showGetSetGo && activeChapter.getSetGo && (
          <div
            key="page-1"
            ref={(el) => {
              sectionRefs.current.getsetgo = el;
            }}
            className={`mt-5 rounded-[26px] border p-5 transition-all duration-300 sm:p-6 animate-fade-up ${
              readingSectionId === 'getsetgo'
                ? 'border-[#C59227] bg-[#FFFBEF] ring-4 ring-[#E5B444]/20'
                : 'border-[#F5E7BD] bg-[#FFFDF6]'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3D26B] px-3.5 py-1 font-display text-xs font-extrabold text-[#5C4408]">
                Get Set, Go!
              </span>
              {readingSectionId === 'getsetgo' && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#C59227] px-2.5 py-0.5 text-[10px] font-bold text-white animate-pulse">
                  <Volume2 className="h-3 w-3" /> Reading
                </span>
              )}
            </div>

            <p className="mt-3.5 text-[15px] font-bold leading-snug text-[#1F2937]">
              {activeChapter.getSetGo.prompt}
            </p>
            {activeChapter.getSetGo.paragraphs.length > 0 && (
              <div className="mt-2.5 space-y-2.5 text-[15px] leading-[1.65] text-[#374151]">
                {activeChapter.getSetGo.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            )}

            {activeChapter.id === 'eng-c4-t1-exam' ? (
              <div className="mt-5">
                <SchoolPlaygroundScene />
              </div>
            ) : activeChapter.getSetGo.imageUrl &&
              WAY_TO_SCHOOL_SCENE_URLS.has(activeChapter.getSetGo.imageUrl) ? (
              <div className="mt-5">
                <WayToSchoolScene
                  imageUrl={activeChapter.getSetGo.imageUrl}
                  alt={activeChapter.getSetGo.imageAlt ?? activeChapter.title}
                />
              </div>
            ) : activeChapter.getSetGo.imageUrl &&
              STORY_3D_MEDIA_MAP[activeChapter.getSetGo.imageUrl] ? (
              <div className="mt-5">
                <StoryHeroMedia
                  {...STORY_3D_MEDIA_MAP[activeChapter.getSetGo.imageUrl]}
                  alt={activeChapter.getSetGo.imageAlt ?? activeChapter.title}
                />
              </div>
            ) : (
              activeChapter.getSetGo.imageUrl && (
                <div className="mt-5 overflow-hidden rounded-2xl bg-[#FAF4E1] shadow-sm">
                  <img
                    src={activeChapter.getSetGo.imageUrl}
                    alt={activeChapter.getSetGo.imageAlt ?? activeChapter.title}
                    className="h-auto w-full object-cover"
                  />
                </div>
              )
            )}

            {activeChapter.getSetGo.tableColumns &&
              activeChapter.getSetGo.tableColumns.length > 0 && (
                <div className="mt-5 overflow-x-auto border-t border-[#F3E7C2] pt-4">
                  <table className="w-full min-w-[300px] text-left text-xs sm:text-sm">
                    <thead>
                      <tr>
                        <th className="w-6 pb-2" />
                        {activeChapter.getSetGo.tableColumns.map((col) => (
                          <th
                            key={col}
                            className="pb-2 pr-3 font-display font-bold text-[#374151]"
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {Array.from(
                        { length: activeChapter.getSetGo.tableRows ?? 3 },
                        (_, rowIdx) => (
                          <tr key={rowIdx}>
                            <td className="py-2 pr-2 font-bold text-[#6B7280]">
                              {rowIdx + 1}.
                            </td>
                            {activeChapter.getSetGo!.tableColumns!.map((col) => (
                              <td key={col} className="py-2 pr-3">
                                <input
                                  type="text"
                                  aria-label={`${col} row ${rowIdx + 1}`}
                                  className="w-full border-b border-[#C5B994] bg-transparent py-1 text-xs text-[#1F2937] focus:border-[#3B7FA6] focus:outline-none sm:text-sm"
                                />
                              </td>
                            ))}
                          </tr>
                        )
                      )}
                    </tbody>
                  </table>
                </div>
              )}

            {activeChapter.getSetGo.questions.length > 0 && (
              <ul className="mt-5 space-y-2.5 border-t border-[#F3E7C2] pt-4">
                {activeChapter.getSetGo.questions.map((q, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-[15px] font-medium text-[#4B3F1D]"
                  >
                    <span className="mt-0.5 text-[#C59227]">✦</span>
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {/* PAGE 2+ : Story Reading (Exact image content only — no extra separate sections) */}
        {showStoryPage && activeStoryPage && (
          <div
            key={`page-${pageIndex + 1}`}
            ref={(el) => {
              sectionRefs.current.storyContent = el;
            }}
            className={`mt-5 rounded-[26px] border p-5 transition-all duration-300 sm:p-6 animate-fade-up ${
              readingSectionId === 'storyContent'
                ? 'border-[#3B7FA6] bg-[#F4F9FD] ring-4 ring-[#3B7FA6]/12'
                : 'border-[#EEF2F6] bg-white'
            }`}
          >
            {(activeStoryPage.intro || readingSectionId === 'storyContent') && (
              <div className="flex items-center justify-between gap-2">
                {activeStoryPage.intro ? (
                  <p className="text-[15px] font-medium italic text-[#4B5563]">
                    {activeStoryPage.intro}
                  </p>
                ) : (
                  <span />
                )}
                {readingSectionId === 'storyContent' && (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#3B7FA6] px-2.5 py-0.5 text-[10px] font-bold text-white animate-pulse">
                    <Volume2 className="h-3 w-3" /> Reading
                  </span>
                )}
              </div>
            )}

            {activeStoryPage.imageUrl &&
              (STORY_3D_MEDIA_MAP[activeStoryPage.imageUrl] ? (
                <div className="mt-4">
                  <StoryHeroMedia
                    {...STORY_3D_MEDIA_MAP[activeStoryPage.imageUrl]}
                    alt={activeStoryPage.imageAlt ?? activeChapter.title}
                  />
                </div>
              ) : EXAM_STORY_SCENE_URLS.has(activeStoryPage.imageUrl) ? (
                <div className="mt-4">
                  <ExamStoryScene
                    imageUrl={activeStoryPage.imageUrl}
                    alt={activeStoryPage.imageAlt ?? activeChapter.title}
                  />
                </div>
              ) : WAY_TO_SCHOOL_SCENE_URLS.has(activeStoryPage.imageUrl) ? (
                <div className="mt-4">
                  <WayToSchoolScene
                    imageUrl={activeStoryPage.imageUrl}
                    alt={activeStoryPage.imageAlt ?? activeChapter.title}
                  />
                </div>
              ) : (
                <div className="mt-4 overflow-hidden rounded-2xl bg-[#EEF5EC] shadow-sm">
                  <img
                    src={activeStoryPage.imageUrl}
                    alt={activeStoryPage.imageAlt ?? activeChapter.title}
                    className="h-auto w-full object-cover"
                  />
                </div>
              ))}

            {activeStoryPage.visualBlock &&
              (isSciT3Ch4VisualBlock(activeStoryPage.visualBlock) ? (
                <ScienceT3Ch4VisualBlock kind={activeStoryPage.visualBlock} />
              ) : isSciT3Ch3VisualBlock(activeStoryPage.visualBlock) ? (
                <ScienceT3Ch3VisualBlock kind={activeStoryPage.visualBlock} />
              ) : isSciT3Ch2VisualBlock(activeStoryPage.visualBlock) ? (
                <ScienceT3Ch2VisualBlock kind={activeStoryPage.visualBlock} />
              ) : isSciT3Ch1VisualBlock(activeStoryPage.visualBlock) ? (
                <ScienceT3Ch1VisualBlock kind={activeStoryPage.visualBlock} />
              ) : isSciT2Ch4VisualBlock(activeStoryPage.visualBlock) ? (
                <ScienceT2Ch4VisualBlock kind={activeStoryPage.visualBlock} />
              ) : isSciT2Ch3VisualBlock(activeStoryPage.visualBlock) ? (
                <ScienceT2Ch3VisualBlock kind={activeStoryPage.visualBlock} />
              ) : isSciT2Ch2VisualBlock(activeStoryPage.visualBlock) ? (
                <ScienceT2Ch2VisualBlock kind={activeStoryPage.visualBlock} />
              ) : isSciT2Ch1VisualBlock(activeStoryPage.visualBlock) ? (
                <ScienceT2Ch1VisualBlock kind={activeStoryPage.visualBlock} />
              ) : isSciCh5VisualBlock(activeStoryPage.visualBlock) ? (
                <ScienceCh5VisualBlock kind={activeStoryPage.visualBlock} />
              ) : isSciCh4VisualBlock(activeStoryPage.visualBlock) ? (
                <ScienceCh4VisualBlock kind={activeStoryPage.visualBlock} />
              ) : isSciCh3VisualBlock(activeStoryPage.visualBlock) ? (
                <ScienceCh3VisualBlock kind={activeStoryPage.visualBlock} />
              ) : isSciCh2VisualBlock(activeStoryPage.visualBlock) ? (
                <ScienceCh2VisualBlock kind={activeStoryPage.visualBlock} />
              ) : isSciCh1VisualBlock(activeStoryPage.visualBlock) ? (
                <ScienceCh1VisualBlock kind={activeStoryPage.visualBlock} />
              ) : isExtraVisualBlock(activeStoryPage.visualBlock) ? (
                <ComputerExtrasVisualBlock kind={activeStoryPage.visualBlock} />
              ) : isCh8VisualBlock(activeStoryPage.visualBlock) ? (
                <ComputerCh8VisualBlock kind={activeStoryPage.visualBlock} />
              ) : isCh7VisualBlock(activeStoryPage.visualBlock) ? (
                <ComputerCh7VisualBlock kind={activeStoryPage.visualBlock} />
              ) : isCh6VisualBlock(activeStoryPage.visualBlock) ? (
                <ComputerCh6VisualBlock kind={activeStoryPage.visualBlock} />
              ) : isCh5VisualBlock(activeStoryPage.visualBlock) ? (
                <ComputerCh5VisualBlock kind={activeStoryPage.visualBlock} />
              ) : isCh4VisualBlock(activeStoryPage.visualBlock) ? (
                <ComputerCh4VisualBlock kind={activeStoryPage.visualBlock} />
              ) : isCh3VisualBlock(activeStoryPage.visualBlock) ? (
                <ComputerCh3VisualBlock kind={activeStoryPage.visualBlock} />
              ) : isCh2VisualBlock(activeStoryPage.visualBlock) ? (
                <ComputerCh2VisualBlock
                  kind={activeStoryPage.visualBlock}
                  activeSegmentId={readingSectionId}
                  registerSectionRef={(id, el) => {
                    sectionRefs.current[id] = el;
                  }}
                />
              ) : (
                <ComputerVisualBlock
                  kind={activeStoryPage.visualBlock}
                  activeSegmentId={readingSectionId}
                  registerSectionRef={(id, el) => {
                    sectionRefs.current[id] = el;
                  }}
                />
              ))}

            {activeStoryPage.timeline && activeStoryPage.timeline.length > 0 ? (
              <div className="mt-4">
                <div className="mb-4 rounded-2xl bp-hero-gradient px-4 py-3 text-center text-white shadow-[0_8px_20px_rgba(103,75,232,0.25)]">
                  <p className="font-display text-base font-extrabold">
                    🕰️ Timeline of Storage Devices
                  </p>
                  <p className="mt-0.5 text-[11.5px] font-semibold text-white/90">
                    Follow the rainbow path from 1920s to Today — spot Who, Size &amp; Key Fact!
                  </p>
                </div>

                <div className="relative pl-4 sm:pl-5">
                  {/* Glowing vertical rainbow spine */}
                  <div
                    aria-hidden="true"
                    className="absolute top-3 bottom-3 left-[7px] w-1.5 rounded-full bg-[linear-gradient(180deg,#9C94F5_0%,#2B7FFF_22%,#249456_42%,#F5B400_62%,#F97A2B_82%,#6F52F5_100%)]"
                  />

                  <div className="space-y-3.5">
                    {activeStoryPage.timeline.map((item, idx) => (
                      <div key={`${item.year}-${item.device}`} className="relative flex items-start gap-3">
                        {/* Timeline dot */}
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: item.accentColor }}
                          className="absolute top-5 -left-[14px] h-4 w-4 rounded-full ring-4 ring-white shadow-sm sm:-left-[18px]"
                        />

                        {/* Colorful memory card */}
                        <div
                          ref={(el) => {
                            sectionRefs.current[`p-${idx + 1}`] = el;
                          }}
                          style={{
                            backgroundColor: item.bgColor,
                            animationDelay: `${idx * 40}ms`,
                          }}
                          className={`flex w-full flex-col gap-3 rounded-[24px] p-3.5 shadow-[0_6px_18px_rgba(31,34,66,0.08)] sm:flex-row sm:items-center sm:gap-4 sm:p-4 animate-fade-up ${
                            readingSectionId === `p-${idx + 1}` ? 'bp-reading-active' : ''
                          }`}
                        >
                          {item.imageUrl && (
                            <div className="flex h-20 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white p-1.5 shadow-sm sm:h-20 sm:w-24">
                              <img
                                src={item.imageUrl}
                                alt={item.device}
                                className="h-full w-full rounded-xl object-contain"
                              />
                            </div>
                          )}

                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                style={{ backgroundColor: item.accentColor }}
                                className="rounded-full px-2.5 py-0.5 font-display text-[11px] font-extrabold text-white shadow-sm"
                              >
                                {item.year}
                              </span>
                            </div>

                            <h3 className="mt-1.5 font-display text-[16px] font-extrabold leading-tight text-[#1F2242]">
                              {item.device}
                            </h3>

                            <span
                              style={{ backgroundColor: item.accentColor }}
                              className="mt-1.5 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-extrabold text-white shadow-sm"
                            >
                              {item.inventor}
                            </span>

                            <p className="mt-1.5 text-[12.5px] font-medium leading-snug text-[#2D3748]">
                              {item.detail
                                .split(/(\d+(?:\.\d+)?\s*(?:KB|MB|GB|TB))/g)
                                .map((part, pIdx) =>
                                  /^\d+(?:\.\d+)?\s*(?:KB|MB|GB|TB)$/.test(part) ? (
                                    <span
                                      key={pIdx}
                                      style={{ color: item.accentColor }}
                                      className="rounded-md bg-white/95 px-1.5 py-0.5 font-extrabold shadow-xs"
                                    >
                                      {part}
                                    </span>
                                  ) : (
                                    <span key={pIdx}>{part}</span>
                                  )
                                )}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : !activeStoryPage.visualBlock && activeStoryPage.paragraphs.length > 0 && (
              <div className="mt-5 space-y-3.5 text-[15.5px] leading-[1.75] text-[#2D3748]">
                {activeStoryPage.paragraphs.map((para, idx) => {
                  const colonIdx = para.indexOf(': “');
                  const speakerCandidate = colonIdx > 0 ? para.slice(0, colonIdx) : '';
                  const isDialogue =
                    colonIdx > 0 &&
                    /^[A-Z][A-Za-z\s’'-]{1,22}(?:\s*\([^)]+\))?$/.test(speakerCandidate);
                  const speaker = isDialogue ? speakerCandidate : null;
                  const dialogueText = isDialogue ? para.slice(colonIdx + 2) : null;

                  const headingMatch = !isDialogue
                    ? para.match(/^([A-Z0-9][A-Za-z0-9\s()’'&/–—-]{1,56}):(?:\s+(.*))?$/)
                    : null;
                  const headingLabel =
                    headingMatch && !headingMatch[1].includes('. ')
                      ? headingMatch[1]
                      : null;
                  const headingBody = headingLabel ? (headingMatch?.[2] ?? '') : '';
                  const isSectionHeading = Boolean(headingLabel);

                  return (
                    <div
                      key={idx}
                      ref={(el) => {
                        sectionRefs.current[`p-${idx}`] = el;
                      }}
                    >
                      {isDialogue && speaker && dialogueText ? (
                        <div className="rounded-2xl bg-[#F5F8FB] px-4 py-2.5 text-[15px] leading-relaxed text-[#1F2937]">
                          <span className="font-display font-extrabold text-[#3B7FA6]">
                            {speaker}:
                          </span>{' '}
                          <span>{dialogueText}</span>
                        </div>
                      ) : isSectionHeading && headingLabel ? (
                        <p>
                          <span className="font-display font-extrabold text-[#2E7D4F]">
                            {headingLabel}:
                          </span>
                          {headingBody ? ` ${headingBody}` : ''}
                        </p>
                      ) : (
                        <p>{para}</p>
                      )}
                      {idx === activeInlineIndex &&
                        activeInlineNotes &&
                        activeInlineNotes.length > 0 && (
                          <div className="my-3 w-full rounded-xl border border-[#C6DCB8] bg-[#F7FBF3] px-3.5 py-2.5 text-[13px] leading-snug text-[#374151]">
                            {activeInlineNotes.map((item) => (
                              <p key={item.term} className="my-0.5">
                                <span className="font-bold text-[#2F6A8C]">
                                  {item.term}
                                </span>{' '}
                                {item.meaning}
                              </p>
                            ))}
                          </div>
                        )}
                    </div>
                  );
                })}
              </div>
            )}

            {activeStoryPage.panels && activeStoryPage.panels.length > 0 && (
              <div className="mt-5 space-y-6">
                {activeStoryPage.panels.map((panel, pIdx) => {
                  const textFirst = activeChapter.subjectId === 'evs';
                  const isGkCard = activeChapter.subjectId === 'gk';
                  const imgEl = STORY_3D_MEDIA_MAP[panel.imageUrl] ? (
                    <StoryHeroMedia
                      {...STORY_3D_MEDIA_MAP[panel.imageUrl]}
                      alt={panel.imageAlt}
                    />
                  ) : EXAM_STORY_SCENE_URLS.has(panel.imageUrl) ? (
                    <ExamStoryScene imageUrl={panel.imageUrl} alt={panel.imageAlt} />
                  ) : WAY_TO_SCHOOL_SCENE_URLS.has(panel.imageUrl) ? (
                    <WayToSchoolScene imageUrl={panel.imageUrl} alt={panel.imageAlt} />
                  ) : isGkCard ? (
                    <div className="bg-[#FAF6EE]">
                      <img
                        src={panel.imageUrl}
                        alt={panel.imageAlt}
                        className="block h-auto w-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="overflow-hidden rounded-2xl bg-[#FAF6EE] shadow-sm">
                      <img
                        src={panel.imageUrl}
                        alt={panel.imageAlt}
                        className="h-auto w-full object-contain"
                      />
                    </div>
                  );
                  if (isGkCard) {
                    return (
                      <div
                        key={pIdx}
                        className="overflow-clip rounded-2xl border border-[#E6DFFF] bg-white shadow-[0_6px_18px_rgba(92,66,214,0.10)]"
                      >
                        {imgEl}
                        {panel.paragraphs.length > 0 && (
                          <div className="bp-hero-gradient flex min-h-[56px] flex-col items-center justify-center gap-1.5 px-5 py-3.5 text-center text-[15px] font-bold leading-snug text-white">
                            {panel.paragraphs.map((para, idx) => (
                              <p key={idx}>{para}</p>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  }
                  const txtEl = panel.paragraphs.length > 0 ? (
                    <div className="space-y-2 text-[15.5px] leading-[1.7] text-[#2D3748]">
                      {panel.paragraphs.map((para, idx) => {
                        const colonIdx = para.indexOf(': “');
                        const speakerCandidate = colonIdx > 0 ? para.slice(0, colonIdx) : '';
                        const isDialogue =
                          colonIdx > 0 &&
                          /^[A-Z][A-Za-z\s’'-]{1,22}(?:\s*\([^)]+\))?$/.test(speakerCandidate);
                        const speaker = isDialogue ? speakerCandidate : null;
                        const dialogueText = isDialogue ? para.slice(colonIdx + 2) : null;
                        const sectionColon = !isDialogue ? para.indexOf(':') : -1;
                        const hasHeading =
                          textFirst &&
                          sectionColon > 0 &&
                          sectionColon <= 36 &&
                          /^[A-Z][A-Z0-9\s&()'/-]*(?:\([A-Za-z0-9\s'-]+\))?$/.test(
                            para.slice(0, sectionColon).trim()
                          );
                        return isDialogue && speaker && dialogueText ? (
                          <div
                            key={idx}
                            className="rounded-2xl bg-[#F5F8FB] px-4 py-2.5 text-[15px] leading-relaxed text-[#1F2937]"
                          >
                            <span className="font-display font-extrabold text-[#3B7FA6]">
                              {speaker}:
                            </span>{' '}
                            <span>{dialogueText}</span>
                          </div>
                        ) : hasHeading ? (
                          <div key={idx} className="space-y-1">
                            <span className="block font-display text-sm font-extrabold tracking-wide text-[#4E8A6E]">
                              {para.slice(0, sectionColon)}
                            </span>
                            {renderEvsBody(para.slice(sectionColon + 1).trim())}
                          </div>
                        ) : textFirst ? (
                          <div key={idx}>{renderEvsBody(para)}</div>
                        ) : (
                          <p key={idx}>{para}</p>
                        );
                      })}
                    </div>
                  ) : null;
                  return (
                    <div
                      key={pIdx}
                      className={
                        textFirst
                          ? 'space-y-3 rounded-2xl border border-[#EEF2F6] bg-white p-4'
                          : 'space-y-3'
                      }
                    >
                      {textFirst ? (
                        <>
                          {txtEl}
                          {imgEl}
                        </>
                      ) : (
                        <>
                          {imgEl}
                          {txtEl}
                        </>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {activeStoryPage.paragraphs.length === 0 &&
              activeInlineNotes &&
              activeInlineNotes.length > 0 && (
                <div className="mt-5 w-full rounded-xl border border-[#C6DCB8] bg-[#F7FBF3] px-3.5 py-2.5 text-[13px] leading-snug text-[#374151]">
                  {activeInlineNotes.map((item) => (
                    <p key={item.term} className="my-0.5">
                      <span className="font-bold text-[#2F6A8C]">
                        {item.term}
                      </span>{' '}
                      {item.meaning}
                    </p>
                  ))}
                </div>
              )}

            {activeStoryPage.author && (
              <p className="mt-5 text-right text-[15px] font-medium italic text-[#374151]">
                {activeStoryPage.author}
              </p>
            )}
          </div>
        )}

        {/* PAGE 3 (or single page for non-storybook chapters): Summary, Notes & Quiz */}
        {showSummaryPage && (
          <div key="page-summary" className="animate-fade-up">
            {!paginated && (
              <div
                ref={(el) => {
                  sectionRefs.current.story = el;
                }}
                className={`mt-5 rounded-2xl border p-5 transition-all duration-300 ${
                  readingSectionId === 'story'
                    ? 'border-[#3B7FA6] bg-[#F2F8FC] ring-4 ring-[#3B7FA6]/12'
                    : 'border-[#EEF2F6] bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-base font-extrabold text-[#1F2937]">
                    Story Idea
                  </h2>
                  {readingSectionId === 'story' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#3B7FA6] px-2.5 py-0.5 text-[10px] font-bold text-white animate-pulse">
                      <Volume2 className="h-3 w-3" /> Reading
                    </span>
                  )}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {activeChapter.storyIntro}
                </p>
              </div>
            )}

            {/* Key Points */}
            <div
              ref={(el) => {
                sectionRefs.current.keypoints = el;
              }}
              className={`mt-4 rounded-2xl border p-5 transition-all duration-300 ${
                readingSectionId === 'keypoints'
                  ? 'border-[#3B7FA6] bg-[#F2F8FC] ring-4 ring-[#3B7FA6]/12'
                  : 'border-[#EEF2F6] bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-extrabold text-[#1F2937]">
                  Key Takeaways
                </h2>
                {readingSectionId === 'keypoints' && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#3B7FA6] px-2.5 py-0.5 text-[10px] font-bold text-white animate-pulse">
                    <Volume2 className="h-3 w-3" /> Reading
                  </span>
                )}
              </div>
              <ul className="mt-3 space-y-2.5">
                {activeChapter.keyPoints.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#374151]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EEF5EC] text-[11px] font-extrabold text-[#5B8E44]">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Examples */}
            <div
              ref={(el) => {
                sectionRefs.current.examples = el;
              }}
              className={`mt-4 rounded-2xl p-2 -mx-2 transition-all duration-300 ${
                readingSectionId === 'examples'
                  ? 'bg-[#F2F8FC] ring-2 ring-[#3B7FA6]/40'
                  : ''
              }`}
            >
              <div className="mb-2.5 flex items-center justify-between gap-2 px-1">
                <h2 className="font-display text-base font-extrabold text-[#1F2937]">
                  Illustrated Examples
                </h2>
                {readingSectionId === 'examples' && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#3B7FA6] px-2.5 py-0.5 text-[10px] font-bold text-white animate-pulse">
                    <Volume2 className="h-3 w-3" /> Reading
                  </span>
                )}
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {activeChapter.examples.map((ex) => (
                  <div
                    key={ex.title}
                    className="rounded-2xl border border-[#EEF2F6] bg-[#FAFBFD] p-4 text-center"
                  >
                    <div className="text-3xl">{ex.visualEmoji}</div>
                    <p className="mt-2 font-display text-sm font-extrabold text-[#1F2937]">
                      {ex.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#6B7280]">{ex.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Fun Fact */}
            <div
              ref={(el) => {
                sectionRefs.current.funfact = el;
              }}
              className={`mt-4 flex items-start gap-3 rounded-2xl bg-[#FDF7E3] p-4 transition-all duration-300 ${
                readingSectionId === 'funfact'
                  ? 'ring-4 ring-[#E5B444]/40'
                  : 'ring-1 ring-[#F5E7BD]'
              }`}
            >
              <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-[#C59227]" />
              <div className="flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-xs font-extrabold tracking-wide text-[#9A6E14] uppercase">
                    Fun Fact
                  </p>
                  {readingSectionId === 'funfact' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#C59227] px-2.5 py-0.5 text-[10px] font-bold text-white animate-pulse">
                      <Volume2 className="h-3 w-3" /> Reading
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-sm font-medium text-[#5C4818]">
                  {activeChapter.funFact}
                </p>
              </div>
            </div>

            {/* Personal Notes */}
            <div className="mt-5 rounded-2xl border border-[#EEF2F6] bg-white p-5">
              <div className="flex items-center gap-2">
                <NotebookPen className="h-4 w-4 text-[#695FB8]" />
                <h2 className="font-display text-base font-extrabold text-[#1F2937]">
                  My Personal Notes
                </h2>
              </div>
              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSaveNote();
                  }}
                  placeholder="Write something you want to remember..."
                  className="flex-1 rounded-xl border border-[#E5EAF0] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#3B7FA6] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleSaveNote}
                  className="rounded-xl bg-[#695FB8] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#584EA3] active:scale-95"
                >
                  Save
                </button>
              </div>

              {chapterNotes.length > 0 && (
                <div className="mt-3 space-y-2">
                  {chapterNotes.map((note) => (
                    <div
                      key={note.id}
                      className="flex items-start justify-between gap-2 rounded-xl bg-[#F6F5FC] p-3 text-xs text-[#374151]"
                    >
                      <p className="leading-relaxed">{note.content}</p>
                      <button
                        type="button"
                        onClick={() => onDeleteNote(note.id)}
                        aria-label="Delete note"
                        className="shrink-0 text-[#9CA3AF] hover:text-[#D44F47]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Complete / Practice Actions */}
            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                disabled={isCompleted}
                onClick={() =>
                  onCompleteChapter(
                    activeChapter.id,
                    activeChapter.subjectId,
                    activeChapter.xpReward
                  )
                }
                className={`flex items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-extrabold transition ${
                  isCompleted
                    ? 'bg-[#EEF5EC] text-[#5B8E44]'
                    : 'bg-[#73A557] text-white shadow-sm hover:bg-[#629048] active:scale-[0.98]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {isCompleted
                  ? 'Chapter Completed!'
                  : `Mark Complete (+${activeChapter.xpReward} XP)`}
              </button>

              <button
                type="button"
                onClick={onStartQuiz}
                className="flex items-center justify-center gap-2 rounded-2xl bg-[#3B7FA6] py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#2F6A8C] active:scale-[0.98]"
              >
                <Sparkles className="h-4 w-4" />
                Practice Quiz
              </button>
            </div>
          </div>
        )}

        {/* Bottom Previous / Next Page Bar for Storybook Chapters */}
        {paginated && totalPages > 1 && (
          <div className="mt-6 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={pageIndex === 0}
              onClick={() => handleGoToPage(pageIndex - 1)}
              className={`inline-flex items-center gap-1.5 rounded-2xl px-4 py-3 text-sm font-extrabold transition ${
                pageIndex === 0
                  ? 'bg-[#F5F7FA] text-[#CBD5E1] cursor-not-allowed'
                  : 'bg-[#F1F5F9] text-[#374151] hover:bg-[#E4EBF2] active:scale-95'
              }`}
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>

            <div className="flex items-center gap-1.5" aria-hidden="true">
              {pageLabels.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleGoToPage(idx)}
                  aria-label={`Go to page ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    pageIndex === idx ? 'w-6 bg-[#3B7FA6]' : 'w-2 bg-[#D1DBE6]'
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              disabled={pageIndex === totalPages - 1}
              onClick={() => handleGoToPage(pageIndex + 1)}
              className={`inline-flex items-center gap-1.5 rounded-2xl px-5 py-3 text-sm font-extrabold transition ${
                pageIndex === totalPages - 1
                  ? 'bg-[#F5F7FA] text-[#CBD5E1] cursor-not-allowed'
                  : 'bg-[#3B7FA6] text-white shadow-sm hover:bg-[#2F6A8C] active:scale-95'
              }`}
            >
              Next Page
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-4xl px-5 pt-safe pb-28 sm:px-6 md:pt-8 animate-fade-up">
      {/* Header */}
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
            Learn · Class {student.classLevel} ICSE
          </h1>
          <p className="text-xs font-medium text-[#6B7280]">
            Textbook chapters, illustrated lessons & audio narration
          </p>
        </div>
      </div>

      {/* Subject filter pills (only subjects that have chapters in this class) */}
      {availableSubjectItems.length > 0 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {availableSubjectItems.map((subj) => (
            <button
              key={subj.id}
              type="button"
              onClick={() => {
                setSelectedSubject(subj.id);
              }}
              style={
                effectiveSubject === subj.id
                  ? { backgroundColor: subj.accentColor, color: '#FFFFFF' }
                  : undefined
              }
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition active:scale-95 ${
                effectiveSubject === subj.id
                  ? 'shadow-[0_6px_14px_rgba(92,66,214,0.22)]'
                  : 'border border-[#E8E2FC] bg-white text-[#53587A] hover:bg-[#F3EEFF]'
              }`}
            >
              <span>{subj.emoji}</span>
              {subj.shortName}
            </button>
          ))}
          {availableSubjectItems.length > 1 && (
            <button
              type="button"
              onClick={() => {
                setSelectedSubject('all');
              }}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-extrabold transition active:scale-95 ${
                effectiveSubject === 'all'
                  ? 'bp-hero-gradient text-white shadow-[0_6px_14px_rgba(111,82,245,0.28)]'
                  : 'border border-[#E8E2FC] bg-white text-[#53587A] hover:bg-[#F3EEFF]'
              }`}
            >
              All Subjects
            </button>
          )}
        </div>
      )}

      {/* Term / Ribbon filter pills (only terms/ribbons present for this class & subject) */}
      {effectiveSubject !== 'all' && availableTerms.length > 0 && (
        <div className="mt-2 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {availableTerms.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => {
                setSelectedTerm(term);
              }}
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

      {/* Chapters grid */}
      {chapters.length === 0 ? (
        <div className="mt-4 rounded-[22px] border border-dashed border-[#DCE3EC] bg-[#FAFBFD] p-8 text-center">
          <p className="font-display text-sm font-bold text-[#374151]">
            No {availableSubjectItems.length === 0 || effectiveSubject === 'all' ? '' : `${availableSubjectItems.find((s) => s.id === effectiveSubject)?.shortName ?? effectiveSubject} `}chapters in Class {student.classLevel} yet!
          </p>
          <p className="mt-1 text-xs text-[#6B7280]">
            Upload chapter pages for Class {student.classLevel} in Admin and they will appear right here.
          </p>
        </div>
      ) : (
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {chapters.map((chapter) => {
          const subject = SUBJECTS.find((s) => s.id === chapter.subjectId);
          const done = student.completedChapterIds.includes(chapter.id);
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => handleSelectChapter(chapter)}
              style={{ borderColor: `${subject?.accentColor ?? '#6F52F5'}28` }}
              className="group flex items-center gap-4 rounded-[26px] border-2 bg-white p-4 text-left shadow-[0_6px_20px_rgba(92,66,214,0.07)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(92,66,214,0.14)] active:scale-[0.99]"
            >
              <div
                style={{ backgroundColor: subject?.bgColor ?? '#EEF5EC' }}
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl shadow-inner transition-transform group-hover:scale-110 group-hover:-rotate-3"
              >
                {chapter.illustrationEmoji}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    style={{ color: subject?.accentColor ?? '#3B7FA6' }}
                    className="text-[11px] font-extrabold uppercase tracking-wide"
                  >
                    {chapter.kind === 'poem'
                      ? `${subject?.shortName} · Poem`
                      : chapter.kind === 'extra'
                        ? `${subject?.shortName} · Bonus`
                        : `${subject?.shortName} · Ch ${chapter.chapterNumber}`}
                  </span>
                  {chapter.term && (
                    <span className="rounded-full bg-[#EEF6F1] px-2 py-0.5 text-[10px] font-bold text-[#4E8A6E]">
                      {chapter.term}
                    </span>
                  )}
                  {done && (
                    <span className="inline-flex items-center gap-0.5 rounded-full bg-[#EEF5EC] px-2 py-0.5 text-[10px] font-bold text-[#5B8E44]">
                      <CheckCircle2 className="h-3 w-3" /> Done
                    </span>
                  )}
                </div>
                <h2 className="mt-0.5 truncate font-display text-[15px] font-extrabold text-[#1F2937]">
                  {chapter.title}
                </h2>
                <p className="truncate text-xs text-[#6B7280]">{chapter.subtitle}</p>
                <div className="mt-1.5 flex items-center gap-3 text-[11px] font-semibold text-[#8B98A9]">
                  <span className="inline-flex items-center gap-1">
                    <BookOpen className="h-3 w-3" /> {chapter.durationMin} min
                  </span>
                  <span>+{chapter.xpReward} XP</span>
                </div>
              </div>

              <ChevronRight className="h-5 w-5 shrink-0 text-[#CBD5E1] transition-transform group-hover:translate-x-0.5 group-hover:text-[#3B7FA6]" />
            </button>
          );
        })}
      </div>
      )}
    </div>
  );
}
