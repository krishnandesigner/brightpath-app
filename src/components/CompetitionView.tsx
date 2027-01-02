import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Eye,
  FileText,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { type TermLabel } from '../data/chapter1Activities';
import {
  generatePracticeExam,
  getSelectableChapters,
  type ExamBuilderSubject,
  type GkPaperFormat,
} from '../data/examGenerator';
import {
  EXAM_TERMS,
  SCHOOL_EXAM_PAPERS,
  type ExamQuestionBlock,
  type ExamTerm,
  type UnifiedExamPaper,
} from '../data/examPapers';
import type { PublishedChapterRecord } from '../services/apiClient';
import type { StudentState } from '../types/domain';

interface CompetitionViewProps {
  student: StudentState;
  extraDbChapters?: PublishedChapterRecord[];
  excludedBuiltInIds?: string[];
  onBack: () => void;
  onToggleJoin: (competitionId: string) => void;
  onFinishExam?: (
    subjectId: 'english' | 'hindi' | 'malayalam' | 'evs' | 'science' | 'computer' | 'gk',
    sourceId: string,
    score: number,
    total: number,
    xp: number,
    details?: {
      chapterTitle?: string;
      chapterContext?: string;
      activityTitle?: string;
      activitySubtitle?: string;
      emoji?: string;
      bgColor?: string;
      accentColor?: string;
    }
  ) => void;
}

function formatTimer(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

const SHOW_SCHOOL_EXAM_PAPER = false;

export function CompetitionView({
  student,
  extraDbChapters = [],
  excludedBuiltInIds = [],
  onBack,
  onFinishExam,
}: CompetitionViewProps) {
  const [tab, setTab] = useState<'school' | 'create'>(
    SHOW_SCHOOL_EXAM_PAPER ? 'school' : 'create'
  );
  const [selectedSchoolSubject, setSelectedSchoolSubject] = useState<
    'English' | 'Hindi' | 'Malayalam' | 'EVS' | 'Science' | 'Computer' | 'GK'
  >('English');
  const [selectedSchoolTerm, setSelectedSchoolTerm] = useState<ExamTerm>('Term 1');

  // Create Exam Builder state
  const [builderSubject, setBuilderSubject] = useState<ExamBuilderSubject>('English');
  const [gkFormat, setGkFormat] = useState<GkPaperFormat>('auto');
  const [activeRibbonTab, setActiveRibbonTab] = useState<string>('');
  const [selectedChapterIds, setSelectedChapterIds] = useState<string[]>([]);
  const [builderError, setBuilderError] = useState<string | null>(null);

  // Active Paper Runner state
  const [activePaper, setActivePaper] = useState<UnifiedExamPaper | null>(null);
  const [paperMode, setPaperMode] = useState<'take' | 'view'>('take');
  const [lastBuilderSelection, setLastBuilderSelection] = useState<{
    subject: ExamBuilderSubject;
    chapterIds: string[];
    gkFormat?: GkPaperFormat;
  } | null>(null);

  const dbExamPapers = useMemo<UnifiedExamPaper[]>(() => {
    return extraDbChapters
      .filter((ch) => (ch.examQuestions?.length ?? 0) > 0)
      .map((ch) => {
        const qs = ch.examQuestions ?? [];
        const totalMarks = qs.reduce((sum, q) => sum + (q.marks || 1), 0);
        const mappedTerm: ExamTerm =
          ch.term === 'Term 2' ? 'Term 2' : ch.term === 'Term 3' ? 'Term 3' : 'Term 1';
        return {
          id: `db-exam-${ch.id}`,
          source: 'school',
          term: mappedTerm,
          schoolName: 'BrightPath ICSE',
          title: `${ch.title} — Practice Paper`,
          subject: ch.subjectName,
          subjectColor: '#4E8A6E',
          subjectBg: '#EEF6F1',
          classLabel: `Class ${ch.classLevel}`,
          totalMarks,
          durationMinutes: 30,
          instructions: ['Answer all questions carefully.'],
          sections: [
            {
              id: 'A',
              heading: 'SECTION A',
              subheading: `${ch.title} Questions`,
              blocks: qs.flatMap((q, idx): ExamQuestionBlock[] => {
                if (Array.isArray(q.options) && q.options.length >= 2) {
                  const correctIdx = Math.max(
                    0,
                    Math.min(q.options.length - 1, q.correctIndex ?? 0)
                  );
                  return [
                    {
                      kind: 'mcq-group',
                      id: q.id || `db-eq-mcq-${ch.id}-${idx}`,
                      numberLabel: `${idx + 1}.`,
                      prompt: q.prompt,
                      marks: q.marks || 1,
                      marksLabel: `[${q.marks || 1}]`,
                      items: [
                        {
                          id: `${q.id || `db-eq-${ch.id}-${idx}`}-item`,
                          label: '',
                          prompt: '',
                          options: q.options,
                          correctIndex: correctIdx,
                          explanation: q.modelAnswer || q.options[correctIdx] || '',
                        },
                      ],
                    },
                  ];
                }
                return [
                  {
                    kind: 'written',
                    id: q.id || `db-eq-${ch.id}-${idx}`,
                    numberLabel: `${idx + 1}.`,
                    prompt: q.prompt,
                    marks: q.marks || 1,
                    marksLabel: `[${q.marks || 1}]`,
                    modelAnswer: q.modelAnswer || '',
                  },
                ];
              }),
            },
          ],
        };
      });
  }, [extraDbChapters]);

  const baseSchoolPapers = Number(student.classLevel) === 4 ? SCHOOL_EXAM_PAPERS : [];

  const allSchoolPapers = useMemo(
    () => [...baseSchoolPapers, ...dbExamPapers],
    [baseSchoolPapers, dbExamPapers]
  );

  const matchesSchoolSubject = (paperSubject: string, filter: string) => {
    if (filter === 'All') return true;
    return paperSubject.toLowerCase().includes(filter.toLowerCase());
  };

  const ALL_SCHOOL_SUBJECTS = ['English', 'Hindi', 'Malayalam', 'EVS', 'Science', 'Computer', 'GK'] as const;
  const availableSchoolSubjects = useMemo(
    () =>
      ALL_SCHOOL_SUBJECTS.filter((subj) =>
        allSchoolPapers.some((p) => matchesSchoolSubject(p.subject, subj))
      ),
    [allSchoolPapers]
  );

  const effectiveSchoolSubject = availableSchoolSubjects.includes(selectedSchoolSubject)
    ? selectedSchoolSubject
    : (availableSchoolSubjects[0] ?? null);

  const availableSchoolTerms = useMemo(
    () =>
      effectiveSchoolSubject
        ? EXAM_TERMS.filter((term) =>
            allSchoolPapers.some(
              (p) =>
                p.term === term &&
                matchesSchoolSubject(p.subject, effectiveSchoolSubject)
            )
          )
        : [],
    [allSchoolPapers, effectiveSchoolSubject]
  );

  const effectiveSchoolTerm =
    effectiveSchoolSubject && availableSchoolTerms.includes(selectedSchoolTerm)
      ? selectedSchoolTerm
      : (availableSchoolTerms[0] ?? null);

  const termPapers = useMemo(
    () =>
      effectiveSchoolSubject && effectiveSchoolTerm
        ? allSchoolPapers.filter(
            (p) =>
              p.term === effectiveSchoolTerm &&
              matchesSchoolSubject(p.subject, effectiveSchoolSubject)
          )
        : [],
    [allSchoolPapers, effectiveSchoolTerm, effectiveSchoolSubject]
  );

  const ALL_BUILDER_SUBJECTS: ExamBuilderSubject[] = [
    'English',
    'Hindi',
    'Malayalam',
    'EVS',
    'Science',
    'Computer',
    'GK',
  ];

  const availableBuilderSubjects = useMemo(
    () =>
      ALL_BUILDER_SUBJECTS.filter((subj) => {
        const hasBuiltIn = getSelectableChapters(subj, student.classLevel).some(
          (c) => !excludedBuiltInIds.includes(c.id)
        );
        const hasDb = extraDbChapters.some(
          (ch) => (ch.subjectSlug || '').toLowerCase() === subj.toLowerCase()
        );
        return hasBuiltIn || hasDb;
      }),
    [student.classLevel, excludedBuiltInIds, extraDbChapters]
  );

  const effectiveBuilderSubject: ExamBuilderSubject | null =
    availableBuilderSubjects.includes(builderSubject)
      ? builderSubject
      : (availableBuilderSubjects[0] ?? null);

  const allSubjectChapters = useMemo(() => {
    if (!effectiveBuilderSubject) return [];
    const builtIn = getSelectableChapters(effectiveBuilderSubject, student.classLevel).filter(
      (c) => !excludedBuiltInIds.includes(c.id)
    );
    const dbMatching = extraDbChapters
      .filter((ch) => {
        const slug = (ch.subjectSlug || '').toLowerCase();
        return slug === effectiveBuilderSubject.toLowerCase();
      })
      .map((ch) => ({
        id: ch.id,
        subject: effectiveBuilderSubject,
        term: ch.ribbon
          ? ((ch.ribbon === 'Ribbon 2'
              ? 'Ribbon Term 2'
              : ch.ribbon === 'Ribbon 3'
                ? 'Ribbon Term 3'
                : 'Ribbon Term 1') as TermLabel)
          : ch.term?.trim() || undefined,
        chapterNumber: ch.chapterNumber,
        kind: ch.kind,
        title: ch.title,
        emoji: ch.emoji || '🌱',
        questionCount:
          (ch.activities ?? []).reduce((s, a) => s + (a.questions?.length ?? 0), 0) +
          (ch.examQuestions?.length ?? 0),
        meaningCount: ch.wordMeanings?.length ?? 0,
      }));
    return [...builtIn, ...dbMatching];
  }, [effectiveBuilderSubject, extraDbChapters, student.classLevel, excludedBuiltInIds]);

  const availableBuilderTerms = useMemo(
    () =>
      Array.from(
        new Set(
          allSubjectChapters
            .map((ch) => ch.term?.trim())
            .filter((t): t is string => Boolean(t))
        )
      ).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })),
    [allSubjectChapters]
  );

  const effectiveBuilderTerm =
    availableBuilderTerms.length > 0 && availableBuilderTerms.includes(activeRibbonTab)
      ? activeRibbonTab
      : (availableBuilderTerms[0] ?? '');

  const visibleChapters = useMemo(() => {
    if (availableBuilderTerms.length === 0) return allSubjectChapters;
    return allSubjectChapters.filter(
      (ch) => !ch.term?.trim() || ch.term.trim() === effectiveBuilderTerm
    );
  }, [allSubjectChapters, availableBuilderTerms, effectiveBuilderTerm]);

  const toggleChapter = (id: string) => {
    setBuilderError(null);
    setSelectedChapterIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSelectAllVisible = () => {
    setBuilderError(null);
    const ids = visibleChapters.map((c) => c.id);
    setSelectedChapterIds((prev) => Array.from(new Set([...prev, ...ids])));
  };

  const handleClearVisible = () => {
    const visibleSet = new Set(visibleChapters.map((c) => c.id));
    setSelectedChapterIds((prev) => prev.filter((id) => !visibleSet.has(id)));
  };

  const handleCreateExam = () => {
    if (selectedChapterIds.length === 0) {
      setBuilderError('Please select at least one chapter or poem to create an exam.');
      return;
    }
    setBuilderError(null);
    const dbSelected = extraDbChapters.filter((ch) => selectedChapterIds.includes(ch.id));
    let generated: UnifiedExamPaper;
    if (dbSelected.length > 0 && selectedChapterIds.every((id) => dbSelected.some((d) => d.id === id))) {
      // Build a complete 3-section exam directly from uploaded DB chapters!
      const mcqs = dbSelected.flatMap((ch) =>
        (ch.activities ?? []).flatMap((a) =>
          (a.questions ?? []).map((q, qi) => ({
            id: q.id || `${ch.id}-q${qi}`,
            label: `${String.fromCharCode(97 + (qi % 26))}.`,
            prompt: q.prompt,
            options: q.options,
            correctIndex: q.correctIndex,
            explanation: q.explanation || '',
            sourceTag: ch.title,
          }))
        )
      );
      const written = dbSelected.flatMap((ch) =>
        (ch.examQuestions ?? []).map((eq, idx) => ({
          kind: 'written' as const,
          id: eq.id || `${ch.id}-w${idx}`,
          numberLabel: `${idx + 1}.`,
          prompt: eq.prompt,
          marks: eq.marks || 2,
          marksLabel: `[${eq.marks || 2}]`,
          modelAnswer: eq.modelAnswer || '',
          sourceTag: ch.title,
        }))
      );
      const meanings = dbSelected.flatMap((ch) =>
        (ch.wordMeanings ?? []).map((m, i) => ({
          id: `${ch.id}-m${i}`,
          label: `${String.fromCharCode(97 + (i % 26))}.`,
          word: m.term,
          modelAnswer: m.meaning,
          sourceTag: ch.title,
        }))
      );
      const totalMarks =
        mcqs.length +
        written.reduce((s, w) => s + w.marks, 0) +
        meanings.length;
      generated = {
        id: `gen-db-${Date.now()}`,
        source: 'generated',
        schoolName: 'BrightPath Practice Exam',
        title: `${builderSubject} Practice Examination`,
        subject: builderSubject,
        subjectColor:
          builderSubject === 'EVS'
            ? '#4E8A6E'
            : builderSubject === 'Science'
              ? '#059669'
              : builderSubject === 'Computer'
                ? '#0284C7'
                : builderSubject === 'GK'
                  ? '#B45309'
                  : '#3B7FA6',
        subjectBg:
          builderSubject === 'EVS'
            ? '#EEF6EC'
            : builderSubject === 'Science'
              ? '#ECFDF5'
              : builderSubject === 'Computer'
                ? '#E6F4FF'
                : builderSubject === 'GK'
                  ? '#FEF7E6'
                  : '#E9F3FA',
        classLabel: `Class ${dbSelected[0].classLevel}`,
        totalMarks: Math.max(1, totalMarks),
        durationMinutes: 45,
        instructions: ['All questions are compulsory.', 'Read each question carefully.'],
        chapterSummary: dbSelected.map((d) => d.title).join(', '),
        sections: [
          ...(mcqs.length > 0
            ? [
                {
                  id: 'A' as const,
                  heading: 'SECTION A',
                  subheading: 'Choose the Correct Answer',
                  blocks: [
                    {
                      kind: 'mcq-group' as const,
                      id: 'db-gen-mcq',
                      numberLabel: '1.',
                      prompt: 'Select the best answer for each question.',
                      marks: mcqs.length,
                      marksLabel: '[1 mark each]',
                      items: mcqs,
                    },
                  ],
                },
              ]
            : []),
          ...(written.length > 0
            ? [
                {
                  id: 'B' as const,
                  heading: 'SECTION B',
                  subheading: 'Answer the Following Questions',
                  blocks: written,
                },
              ]
            : []),
          ...(meanings.length > 0
            ? [
                {
                  id: 'C' as const,
                  heading: 'SECTION C',
                  subheading: 'Word Meanings',
                  blocks: [
                    {
                      kind: 'meaning-group' as const,
                      id: 'db-gen-meanings',
                      numberLabel: `${written.length + 2}.`,
                      prompt: 'Write the meaning of the following words:',
                      marks: meanings.length,
                      marksLabel: '[1 mark each]',
                      items: meanings,
                    },
                  ],
                },
              ]
            : []),
        ],
      };
    } else {
      generated = generatePracticeExam(
        effectiveBuilderSubject ?? builderSubject,
        selectedChapterIds,
        { gkFormat }
      );
    }
    setLastBuilderSelection({
      subject: effectiveBuilderSubject ?? builderSubject,
      chapterIds: [...selectedChapterIds],
      gkFormat,
    });
    setPaperMode('take');
    setActivePaper(generated);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRegenerateFresh = () => {
    if (!lastBuilderSelection) return;
    const generated = generatePracticeExam(
      lastBuilderSelection.subject,
      lastBuilderSelection.chapterIds,
      { gkFormat: lastBuilderSelection.gkFormat ?? 'auto' }
    );
    setPaperMode('take');
    setActivePaper(generated);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (activePaper) {
    return (
      <UnifiedExamRunner
        key={activePaper.id}
        paper={activePaper}
        initialMode={paperMode}
        onFinishExam={onFinishExam}
        onBack={() => setActivePaper(null)}
        onRegenerate={
          activePaper.source === 'generated' && lastBuilderSelection
            ? handleRegenerateFresh
            : undefined
        }
      />
    );
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-5 pt-safe pb-28 sm:px-6 md:pt-8 animate-fade-up">
      {/* Header */}
      <div className="flex items-center gap-3 py-3">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to dashboard"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FA] text-[#374151] hover:bg-[#E8EEF5]"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="font-display text-xl font-extrabold text-[#1F2937]">Exam</h1>
          <p className="text-xs font-medium text-[#6B7280]">
            {SHOW_SCHOOL_EXAM_PAPER
              ? 'School exam papers & custom practice tests'
              : 'Create custom practice exams from your chapters'}
          </p>
        </div>
      </div>

      {/* Two Separate Tabs */}
      {SHOW_SCHOOL_EXAM_PAPER && (
        <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-2xl bg-[#F5F6F8] p-1">
          <button
            type="button"
            onClick={() => setTab('school')}
            className={`rounded-xl py-2.5 text-xs font-extrabold transition ${
              tab === 'school'
                ? 'bg-white text-[#1F2937] shadow-sm'
                : 'text-[#6B7280] hover:text-[#374151]'
            }`}
          >
            School Exam Paper
          </button>
          <button
            type="button"
            onClick={() => setTab('create')}
            className={`rounded-xl py-2.5 text-xs font-extrabold transition ${
              tab === 'create'
                ? 'bg-white text-[#1F2937] shadow-sm'
                : 'text-[#6B7280] hover:text-[#374151]'
            }`}
          >
            Create Exam
          </button>
        </div>
      )}

      {/* TAB 1: SCHOOL EXAM PAPER */}
      {SHOW_SCHOOL_EXAM_PAPER && tab === 'school' && (
        <div className="mt-4 space-y-4">
          {/* Subject & Term Pill Tabs (only subjects/terms with papers in this class) */}
          {availableSchoolSubjects.length > 0 && (
            <div className="space-y-4 rounded-[22px] border border-[#EEF2F6] bg-white p-4 shadow-[0_3px_14px_rgba(31,41,55,0.03)]">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                  1. Select Subject
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {availableSchoolSubjects.map((subj) => {
                    const active = effectiveSchoolSubject === subj;
                    const count = allSchoolPapers.filter((p) =>
                      matchesSchoolSubject(p.subject, subj)
                    ).length;
                    const emoji =
                      subj === 'English'
                        ? '📖'
                        : subj === 'Hindi'
                          ? '🪔'
                          : subj === 'Malayalam'
                            ? '🌺'
                            : subj === 'Science'
                              ? '🔬'
                              : subj === 'Computer'
                                ? '💻'
                                : subj === 'GK'
                                  ? '🌍'
                                  : '🌱';
                    return (
                      <button
                        key={subj}
                        type="button"
                        onClick={() => setSelectedSchoolSubject(subj)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                          active
                            ? subj === 'Hindi'
                              ? 'bg-[#C46A2C] text-white shadow-sm'
                              : subj === 'Malayalam'
                                ? 'bg-[#7A739C] text-white shadow-sm'
                                : subj === 'Science'
                                  ? 'bg-[#059669] text-white shadow-sm'
                                  : subj === 'Computer'
                                    ? 'bg-[#0284C7] text-white shadow-sm'
                                    : subj === 'GK'
                                      ? 'bg-[#B45309] text-white shadow-sm'
                                      : 'bg-[#4E8A6E] text-white shadow-sm'
                            : 'bg-[#F5F7FA] text-[#4B5563] hover:bg-[#E9EFF5]'
                        }`}
                      >
                        <span>{emoji}</span>
                        <span>{subj}</span>
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                            active ? 'bg-white/25 text-white' : 'bg-white text-[#4B5563]'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {availableSchoolTerms.length > 0 && (
                <div className="border-t border-[#F1F5F9] pt-3.5">
                  <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                    2. Select Term
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {availableSchoolTerms.map((term) => {
                      const active = effectiveSchoolTerm === term;
                      const count = allSchoolPapers.filter(
                        (p) =>
                          p.term === term &&
                          effectiveSchoolSubject !== null &&
                          matchesSchoolSubject(p.subject, effectiveSchoolSubject)
                      ).length;
                      return (
                        <button
                          key={term}
                          type="button"
                          onClick={() => setSelectedSchoolTerm(term)}
                          className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                            active
                              ? 'bg-[#3B7FA6] text-white shadow-sm'
                              : 'bg-[#F5F7FA] text-[#4B5563] hover:bg-[#E9EFF5]'
                          }`}
                        >
                          <span>{term}</span>
                          <span
                            className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                              active ? 'bg-white/25 text-white' : 'bg-white text-[#3B7FA6]'
                            }`}
                          >
                            {count} Paper{count > 1 ? 's' : ''}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Term Exam Paper Cards */}
          {termPapers.length === 0 ? (
            <div className="rounded-[22px] border border-dashed border-[#DCE3EC] bg-[#FAFBFD] p-8 text-center">
              <FileText className="mx-auto h-8 w-8 text-[#CBD5E1]" />
              <p className="mt-2 font-display text-sm font-bold text-[#374151]">
                {effectiveSchoolSubject && effectiveSchoolTerm
                  ? `${effectiveSchoolSubject} · ${effectiveSchoolTerm} paper not added yet`
                  : `No exam papers added for Class ${student.classLevel} yet`}
              </p>
              <p className="mt-1 text-xs text-[#8B98A9]">
                Once your {selectedSchoolTerm} school exam paper is uploaded, it will appear right here automatically.
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {termPapers.map((paper) => (
                <div
                  key={paper.id}
                  className="rounded-[24px] border border-[#EEF2F6] bg-white p-5 shadow-[0_3px_14px_rgba(31,41,55,0.03)]"
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      style={{ backgroundColor: paper.subjectBg, color: paper.subjectColor }}
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
                    >
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          style={{
                            backgroundColor: paper.subjectBg,
                            color: paper.subjectColor,
                          }}
                          className="rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase"
                        >
                          {paper.subject}
                        </span>
                        <span className="rounded-full bg-[#F3F4F6] px-2.5 py-0.5 text-[10px] font-bold text-[#4B5563]">
                          {paper.classLabel}
                        </span>
                        <span className="rounded-full bg-[#FEF9E6] px-2.5 py-0.5 text-[10px] font-bold text-[#9A884A]">
                          {paper.term}
                        </span>
                      </div>
                      <h2 className="mt-1.5 font-display text-base font-extrabold leading-snug text-[#1F2937]">
                        {paper.title}
                      </h2>
                      <p className="mt-0.5 text-[11.5px] font-medium text-[#6B7280]">
                        {paper.schoolName}
                      </p>
                      <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[11.5px] font-bold text-[#4B5563]">
                        <span className="inline-flex items-center gap-1">
                          <Trophy className="h-3.5 w-3.5 text-[#D99B26]" />
                          Marks: {paper.totalMarks}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-[#3B7FA6]" />
                          Time: {paper.durationMinutes === 60 ? '1 hr' : `${paper.durationMinutes} min`}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#F1F5F9] pt-3.5">
                    <button
                      type="button"
                      onClick={() => {
                        setPaperMode('take');
                        setActivePaper(paper);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#3B7FA6] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#316B8C] active:scale-[0.98]"
                    >
                      <Play className="h-3.5 w-3.5" /> Start Exam
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPaperMode('view');
                        setActivePaper(paper);
                      }}
                      className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#F5F7FA] px-4 py-2.5 text-xs font-extrabold text-[#374151] transition hover:bg-[#E8EEF5] active:scale-[0.98]"
                    >
                      <Eye className="h-3.5 w-3.5" /> View Paper
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: CREATE EXAM */}
      {tab === 'create' && (
        <div className="mt-4 space-y-4">
          {/* Subject Picker (only subjects with chapters in this class) */}
          <div className="rounded-[22px] border border-[#EEF2F6] bg-white p-4 shadow-[0_3px_14px_rgba(31,41,55,0.03)]">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
              1. Select Subject
            </p>
            {availableBuilderSubjects.length === 0 ? (
              <p className="mt-2 text-xs font-medium text-[#6B7280]">
                No chapters added for Class {student.classLevel} yet.
              </p>
            ) : (
            <div className="mt-2.5 flex flex-wrap gap-2">
              {availableBuilderSubjects.map((subj) => {
                const active = effectiveBuilderSubject === subj;
                return (
                  <button
                    key={subj}
                    type="button"
                    onClick={() => {
                      setBuilderSubject(subj);
                      setSelectedChapterIds([]);
                      setBuilderError(null);
                    }}
                    className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition ${
                      active
                        ? subj === 'Hindi'
                          ? 'bg-[#C46A2C] text-white shadow-sm'
                          : subj === 'Malayalam'
                            ? 'bg-[#7A739C] text-white shadow-sm'
                            : subj === 'Science'
                              ? 'bg-[#059669] text-white shadow-sm'
                              : subj === 'Computer'
                                ? 'bg-[#0284C7] text-white shadow-sm'
                                : subj === 'GK'
                                  ? 'bg-[#B45309] text-white shadow-sm'
                                  : 'bg-[#4E8A6E] text-white shadow-sm'
                        : 'bg-[#F5F7FA] text-[#4B5563] hover:bg-[#E9EFF5]'
                    }`}
                  >
                    <span>
                      {subj === 'English'
                        ? '📖'
                        : subj === 'Hindi'
                          ? '🪔'
                          : subj === 'Malayalam'
                            ? '🌺'
                            : subj === 'Science'
                              ? '🔬'
                              : subj === 'Computer'
                                ? '💻'
                                : subj === 'GK'
                                  ? '🌍'
                                  : '🌱'}
                    </span>
                    {subj}
                  </button>
                );
              })}
            </div>
            )}
          </div>

          {/* Chapter Selection */}
          <div className="rounded-[22px] border border-[#EEF2F6] bg-white p-4 shadow-[0_3px_14px_rgba(31,41,55,0.03)]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                2. Select Units, Rhymes & Chapters
              </p>
              <div className="flex items-center gap-2 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={handleSelectAllVisible}
                  className="text-[#3B7FA6] hover:underline"
                >
                  Select All
                </button>
                <span className="text-[#CBD5E1]">|</span>
                <button
                  type="button"
                  onClick={handleClearVisible}
                  className="text-[#6B7280] hover:underline"
                >
                  Clear
                </button>
              </div>
            </div>

            {/* Term / Ribbon Tabs (only terms/ribbons present for this class & subject) */}
            {availableBuilderTerms.length > 0 && (
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                {availableBuilderTerms.map((term) => {
                  const isTab = effectiveBuilderTerm === term;
                  const countSelectedInTerm = allSubjectChapters.filter(
                    (c) => c.term?.trim() === term && selectedChapterIds.includes(c.id)
                  ).length;
                  return (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setActiveRibbonTab(term)}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-bold transition ${
                        isTab
                          ? 'bg-[#4E8A6E] text-white shadow-sm'
                          : 'bg-[#EEF6F1] text-[#4E8A6E] hover:bg-[#E0EFE6]'
                      }`}
                    >
                      {term.replace('Ribbon Term ', 'Ribbon ')}
                      {countSelectedInTerm > 0 && (
                        <span
                          className={`rounded-full px-1.5 py-0.2 text-[10px] font-extrabold ${
                            isTab
                              ? 'bg-white/25 text-white'
                              : 'bg-[#4E8A6E] text-white'
                          }`}
                        >
                          {countSelectedInTerm}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Chapter List */}
            <div className="mt-3 space-y-2">
              {visibleChapters.map((ch) => {
                const checked = selectedChapterIds.includes(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => toggleChapter(ch.id)}
                    className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition ${
                      checked
                        ? 'border-[#4E8A6E] bg-[#F2F8F4]'
                        : 'border-[#EEF2F6] bg-[#FAFBFD] hover:border-[#D5E1EC]'
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border text-white transition ${
                        checked
                          ? 'border-[#4E8A6E] bg-[#4E8A6E]'
                          : 'border-[#CBD5E1] bg-white'
                      }`}
                    >
                      {checked && <Check className="h-3.5 w-3.5" />}
                    </span>

                    <span className="text-xl">{ch.emoji}</span>

                    <div className="min-w-0 flex-1">
                      <p className="truncate font-display text-sm font-extrabold text-[#1F2937]">
                        {ch.kind === 'poem'
                          ? `Poem · ${ch.title}`
                          : `Ch ${ch.chapterNumber} · ${ch.title}`}
                      </p>
                      <p className="text-[11px] font-medium text-[#6B7280]">
                        {ch.questionCount} Qs
                        {ch.meaningCount > 0 ? ` · ${ch.meaningCount} meanings` : ''}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Summary Strip */}
            {selectedChapterIds.length > 0 && (
              <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-[#F1F5F9] pt-3">
                {selectedChapterIds.map((id) => {
                  const ch = allSubjectChapters.find((c) => c.id === id);
                  if (!ch) return null;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => toggleChapter(id)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#EEF6F1] px-2.5 py-1 text-[11px] font-bold text-[#2E6B47]"
                    >
                      {ch.title} ×
                    </button>
                  );
                })}
              </div>
            )}

            {builderError && (
              <p className="mt-3 rounded-xl bg-[#FEF2F2] px-3 py-2 text-xs font-bold text-[#D44F47]">
                {builderError}
              </p>
            )}
          </div>

          {/* GK Textbook Test Paper Format Picker */}
          {effectiveBuilderSubject === 'GK' && (
            <div className="rounded-[22px] border border-[#FDE68A] bg-[#FFFBEB]/80 p-4 space-y-2.5">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#92400E]">
                3. Textbook Test Paper Format
              </p>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'auto', label: 'Auto Mix (1 & 2)' },
                    { id: 'paper-1', label: 'Test Paper 1' },
                    { id: 'paper-2', label: 'Test Paper 2' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setGkFormat(opt.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      gkFormat === opt.id
                        ? 'bg-[#B45309] text-white shadow-sm'
                        : 'border border-[#FDE68A] bg-white text-[#92400E] hover:bg-[#FEF3C7]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              <p className="text-[11.5px] font-medium leading-relaxed text-[#78350F]">
                <strong>Test Paper 1:</strong> A. Tick options (3 choices) · B. Identify
                images · C. Match the following · D. Fill in the blanks.
                <br />
                <strong>Test Paper 2:</strong> A. Tick options (3 choices) · B. Name the
                following · C. True / False · D. Identify images.
              </p>
            </div>
          )}

          {/* Paper Pattern Info & Create Button */}
          {effectiveBuilderSubject !== 'GK' && (
            <div className="rounded-[22px] border border-[#EEF2F6] bg-[#FEF9E6]/65 p-4 text-xs text-[#5C4E22]">
              <p className="font-display font-extrabold text-[#3D351E]">
                Auto-Generated Exam Pattern
              </p>
              <p className="mt-1 font-medium leading-relaxed">
                Mirrors your school sample paper: <strong>Section A</strong> (Extract &
                Comprehension), <strong>Section B</strong> (Grammar, Punctuation & Ordering),
                <strong> Section C</strong> (Literature, True/False & Word Meanings) — fresh
                questions every time you create an exam.
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={handleCreateExam}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#3B7FA6] py-3.5 font-display text-sm font-extrabold text-white shadow-md transition hover:bg-[#316B8C] active:scale-[0.99]"
          >
            <Sparkles className="h-4 w-4" />
            Create Exam
            {selectedChapterIds.length > 0 ? ` (${selectedChapterIds.length} Selected)` : ''}
          </button>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Unified Interactive Exam Paper Runner                                     */
/* -------------------------------------------------------------------------- */

function UnifiedExamRunner({
  paper,
  initialMode,
  onBack,
  onRegenerate,
  onFinishExam,
}: {
  paper: UnifiedExamPaper;
  initialMode: 'take' | 'view';
  onBack: () => void;
  onRegenerate?: () => void;
  onFinishExam?: (
    subjectId: 'english' | 'hindi' | 'malayalam' | 'evs' | 'science' | 'computer' | 'gk',
    sourceId: string,
    score: number,
    total: number,
    xp: number,
    details?: {
      chapterTitle?: string;
      chapterContext?: string;
      activityTitle?: string;
      activitySubtitle?: string;
      emoji?: string;
      bgColor?: string;
      accentColor?: string;
    }
  ) => void;
}) {
  const [secondsLeft, setSecondsLeft] = useState(paper.durationMinutes * 60);
  const [paused, setPaused] = useState(initialMode === 'view');
  const [submitted, setSubmitted] = useState(initialMode === 'view');
  const [showAnswers, setShowAnswers] = useState(initialMode === 'view');

  const [textAnswers, setTextAnswers] = useState<Record<string, string>>({});
  const [typeAnswers, setTypeAnswers] = useState<Record<string, 'S' | 'Q' | 'P'>>({});
  const [punctAnswers, setPunctAnswers] = useState<Record<string, '.' | '?'>>({});
  const [alphaOrders, setAlphaOrders] = useState<Record<string, string[]>>({});
  const [tfAnswers, setTfAnswers] = useState<Record<string, boolean>>({});
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  const [matchAnswers, setMatchAnswers] = useState<Record<string, string>>({});
  const [selfScores, setSelfScores] = useState<Record<string, boolean>>({});
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});

  const normalizeTextAns = (val: string) =>
    val
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  const isTextAnswerCorrect = (
    raw: string | undefined,
    modelAnswer: string,
    acceptedAnswers?: string[]
  ) => {
    const clean = normalizeTextAns(raw ?? '');
    if (!clean) return false;
    const candidates = [modelAnswer, ...(acceptedAnswers ?? [])].map(normalizeTextAns);
    return candidates.some((c) => c.length > 0 && c === clean);
  };

  const isSelfCheckOnlySubject = /hindi|malayalam|हिन्दी|മലയാളം/i.test(paper.subject);

  useEffect(() => {
    if (submitted || paused || initialMode === 'view') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setSubmitted(true);
          setShowAnswers(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [submitted, paused, initialMode]);

  const evaluation = useMemo(() => {
    let autoCorrect = 0;
    let autoTotal = 0;
    let writtenTotal = 0;
    let writtenSelfPassed = 0;

    const sectionStats = paper.sections.map((sec) => {
      let secAutoC = 0;
      let secAutoT = 0;
      let secWrittenT = 0;

      for (const block of sec.blocks) {
        if (block.kind === 'type-punct') {
          for (const g of block.groups ?? []) {
            for (const item of g.items) {
              secAutoT += 1;
              const ok =
                typeAnswers[item.id] === item.expectedType &&
                (item.expectedPunct === 'none' ||
                  punctAnswers[item.id] === item.expectedPunct);
              if (ok) secAutoC += 1;
            }
          }
        } else if (block.kind === 'alpha-order') {
          secAutoT += 1;
          const userOrder = alphaOrders[block.id] ?? [];
          const ok =
            userOrder.length === block.correctOrder.length &&
            userOrder.every((w, i) => w === block.correctOrder[i]);
          if (ok) secAutoC += 1;
        } else if (block.kind === 'true-false') {
          for (const item of block.items) {
            secAutoT += 1;
            if (tfAnswers[item.id] === item.answer) secAutoC += 1;
          }
        } else if (block.kind === 'mcq-group') {
          for (const item of block.items) {
            secAutoT += 1;
            if (mcqAnswers[item.id] === item.correctIndex) secAutoC += 1;
          }
        } else if (block.kind === 'image-identify') {
          for (const item of block.items) {
            secAutoT += 1;
            if (isTextAnswerCorrect(textAnswers[item.id], item.modelAnswer, item.acceptedAnswers)) {
              secAutoC += 1;
            }
          }
        } else if (block.kind === 'match-pairs') {
          for (const pair of block.pairs) {
            secAutoT += 1;
            const chosenKey = matchAnswers[pair.id];
            const chosenText = block.shuffledRight.find((r) => r.key === chosenKey)?.text;
            if (chosenText && chosenText === pair.right) secAutoC += 1;
          }
        } else if (block.kind === 'short-answer-group') {
          for (const item of block.items) {
            secAutoT += 1;
            if (isTextAnswerCorrect(textAnswers[item.id], item.modelAnswer, item.acceptedAnswers)) {
              secAutoC += 1;
            }
          }
        } else if (block.kind === 'written') {
          secWrittenT += 1;
          writtenTotal += 1;
          if (selfScores[block.id]) writtenSelfPassed += 1;
        } else if (block.kind === 'subjects') {
          secWrittenT += block.items.length;
          writtenTotal += block.items.length;
          for (const it of block.items) {
            if (selfScores[it.id]) writtenSelfPassed += 1;
          }
        } else if (block.kind === 'meaning-group') {
          secWrittenT += block.items.length;
          writtenTotal += block.items.length;
          for (const it of block.items) {
            if (selfScores[it.id]) writtenSelfPassed += 1;
          }
        }
      }

      autoCorrect += secAutoC;
      autoTotal += secAutoT;
      return {
        id: sec.id,
        heading: sec.heading,
        autoCorrect: secAutoC,
        autoTotal: secAutoT,
        writtenTotal: secWrittenT,
      };
    });

    const combinedCorrect = isSelfCheckOnlySubject
      ? autoCorrect + writtenSelfPassed
      : autoCorrect;
    const combinedTotal = isSelfCheckOnlySubject
      ? autoTotal + writtenTotal
      : autoTotal;
    const pct =
      combinedTotal > 0 ? Math.round((combinedCorrect / combinedTotal) * 100) : 0;
    const band =
      pct >= 90
        ? 'Outstanding! 🌟'
        : pct >= 75
          ? 'Great Job! 🎉'
          : pct >= 50
            ? 'Good Effort! Keep Practising'
            : 'Let’s Review & Try Again';

    return {
      autoCorrect,
      autoTotal,
      writtenTotal,
      writtenSelfPassed,
      combinedCorrect,
      combinedTotal,
      pct,
      band,
      sectionStats,
    };
  }, [
    paper,
    isSelfCheckOnlySubject,
    typeAnswers,
    punctAnswers,
    alphaOrders,
    tfAnswers,
    mcqAnswers,
    matchAnswers,
    textAnswers,
    selfScores,
  ]);

  const handleSubmit = () => {
    if (!submitted && initialMode === 'take' && onFinishExam) {
      const subLower = paper.subject.toLowerCase();
      const subId: 'english' | 'hindi' | 'malayalam' | 'evs' | 'science' | 'computer' | 'gk' = subLower.includes('hindi')
        ? 'hindi'
        : subLower.includes('malayalam')
          ? 'malayalam'
          : subLower.includes('evs')
            ? 'evs'
            : subLower.includes('science')
              ? 'science'
              : subLower.includes('computer')
                ? 'computer'
                : subLower.includes('gk')
                  ? 'gk'
                  : 'english';
      const scoreVal = isSelfCheckOnlySubject
        ? evaluation.combinedCorrect
        : evaluation.autoCorrect;
      const totalVal = isSelfCheckOnlySubject
        ? evaluation.combinedTotal
        : evaluation.autoTotal;
      if (totalVal > 0) {
        onFinishExam(subId, paper.id, scoreVal, totalVal, scoreVal * 10, {
          chapterTitle: paper.title,
          chapterContext: [
            paper.subject.toUpperCase(),
            paper.term?.toUpperCase(),
            paper.classLabel.toUpperCase(),
          ]
            .filter(Boolean)
            .join(' · '),
          activityTitle: paper.title,
          activitySubtitle: `${paper.schoolName} · ${paper.totalMarks} marks`,
          emoji: '📝',
          bgColor: paper.subjectBg || '#EEF0FC',
          accentColor: paper.subjectColor || '#4C55C6',
        });
      }
    }
    setSubmitted(true);
    setShowAnswers(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setTextAnswers({});
    setTypeAnswers({});
    setPunctAnswers({});
    setAlphaOrders({});
    setTfAnswers({});
    setMcqAnswers({});
    setSelfScores({});
    setRevealedAnswers({});
    setSecondsLeft(paper.durationMinutes * 60);
    setPaused(false);
    setSubmitted(false);
    setShowAnswers(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSelfCheck = (keyId: string) => {
    if (!submitted || initialMode !== 'take') return null;
    const marked = selfScores[keyId];
    return (
      <div className="mt-1.5 flex items-center gap-1.5">
        <span className="text-[11px] font-bold text-[#6B7280]">Self-check:</span>
        <button
          type="button"
          onClick={() => setSelfScores((prev) => ({ ...prev, [keyId]: true }))}
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold transition ${
            marked === true
              ? 'bg-[#4E8A6E] text-white'
              : 'bg-white text-[#4E8A6E] border border-[#C6DCB8]'
          }`}
        >
          ✓ Correct
        </button>
        <button
          type="button"
          onClick={() => setSelfScores((prev) => ({ ...prev, [keyId]: false }))}
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold transition ${
            marked === false
              ? 'bg-[#D44F47] text-white'
              : 'bg-white text-[#D44F47] border border-[#F2C5C2]'
          }`}
        >
          × Review
        </button>
      </div>
    );
  };

  const renderCheckboxSelfCheck = (
    keyId: string,
    modelAnswer: string,
    answerLabel = 'Answer'
  ) => {
    const isRevealed = Boolean(revealedAnswers[keyId]) || (submitted && showAnswers);
    const marked = selfScores[keyId];
    return (
      <div className="mt-2 space-y-2 rounded-xl border border-[#E2ECE6] bg-[#F8FBF9] p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          {!submitted && (
            <button
              type="button"
              onClick={() =>
                setRevealedAnswers((prev) => ({ ...prev, [keyId]: !prev[keyId] }))
              }
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#C6DCB8] bg-white px-3 py-1.5 text-xs font-bold text-[#2E6B47] transition hover:bg-[#EEF6F1]"
            >
              <Eye className="h-3.5 w-3.5" />
              {isRevealed ? 'Hide Answer' : 'Show Answer'}
            </button>
          )}
          <span className="text-[11px] font-semibold text-[#6B7280]">
            No typing needed — check your answer below
          </span>
        </div>

        {isRevealed && (
          <div className="rounded-lg bg-[#EEF6F1] px-3 py-2 text-xs font-semibold text-[#1F4E33]">
            <strong>{answerLabel}:</strong> {modelAnswer}
          </div>
        )}

        {initialMode === 'take' && (
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <label
              onClick={() => setSelfScores((prev) => ({ ...prev, [keyId]: true }))}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                marked === true
                  ? 'border-[#4E8A6E] bg-[#4E8A6E] text-white'
                  : 'border-[#C6DCB8] bg-white text-[#2E6B47] hover:bg-[#EEF6F1]'
              }`}
            >
              <span
                className={`flex h-4 w-4 items-center justify-center rounded border ${
                  marked === true
                    ? 'border-white bg-white/20 text-white'
                    : 'border-[#8CB89C] bg-white text-transparent'
                }`}
              >
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              Correct
            </label>
            <label
              onClick={() => setSelfScores((prev) => ({ ...prev, [keyId]: false }))}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                marked === false
                  ? 'border-[#D44F47] bg-[#D44F47] text-white'
                  : 'border-[#F2C5C2] bg-white text-[#B43C35] hover:bg-[#FEF2F2]'
              }`}
            >
              <span
                className={`flex h-4 w-4 items-center justify-center rounded border ${
                  marked === false
                    ? 'border-white bg-white/20 text-white'
                    : 'border-[#E5A39F] bg-white text-transparent'
                }`}
              >
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
              Wrong / Review
            </label>
          </div>
        )}
      </div>
    );
  };

  const renderBlock = (block: ExamQuestionBlock) => {
    if (block.kind === 'written') {
      return (
        <div key={block.id} className="space-y-1.5">
          <div className="flex items-start justify-between gap-2 text-sm font-semibold text-[#1F2937]">
            <p>
              <span className="mr-1.5 font-extrabold text-[#3B7FA6]">
                {block.numberLabel}
              </span>
              {block.prompt}
            </p>
            <span className="shrink-0 text-xs font-bold text-[#6B7280]">
              {block.marksLabel}
            </span>
          </div>
          {isSelfCheckOnlySubject ? (
            renderCheckboxSelfCheck(block.id, block.modelAnswer, 'Model answer')
          ) : !submitted ? (
            <textarea
              rows={2}
              value={textAnswers[block.id] ?? ''}
              onChange={(e) =>
                setTextAnswers((prev) => ({ ...prev, [block.id]: e.target.value }))
              }
              placeholder={block.placeholder ?? 'Write your answer here...'}
              className="w-full rounded-xl border border-[#DCE3EC] bg-[#FAFBFD] px-3 py-2 text-sm text-[#1F2937] focus:border-[#3B7FA6] focus:outline-none"
            />
          ) : (
            <div className="space-y-1.5">
              {textAnswers[block.id] && (
                <p className="rounded-xl bg-[#F5F7FA] px-3 py-2 text-xs font-medium text-[#374151]">
                  <strong>Your answer:</strong> {textAnswers[block.id]}
                </p>
              )}
              {showAnswers && (
                <div className="rounded-xl bg-[#EEF6F1] px-3 py-2 text-xs font-semibold text-[#2E6B47]">
                  <p>
                    <strong>Model answer:</strong> {block.modelAnswer}
                  </p>
                  {renderSelfCheck(block.id)}
                </div>
              )}
            </div>
          )}
        </div>
      );
    }

    if (block.kind === 'subjects') {
      return (
        <div key={block.id} className="space-y-2.5">
          <div className="flex items-start justify-between gap-2 text-sm font-bold text-[#1F2937]">
            <p>
              <span className="mr-1.5 text-[#3B7FA6]">{block.numberLabel}</span>
              {block.prompt}
            </p>
            <span className="shrink-0 text-xs font-bold text-[#6B7280]">
              {block.marksLabel}
            </span>
          </div>
          {block.items.map((item) => (
            <div key={item.id} className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-sm text-[#1F2937]">
                <span className="font-extrabold text-[#3B7FA6]">{item.label}</span>
                {isSelfCheckOnlySubject ? (
                  <span className="rounded bg-[#F5F7FA] px-2 py-0.5 font-semibold text-[#6B7280]">
                    ________
                  </span>
                ) : !submitted ? (
                  <input
                    type="text"
                    value={textAnswers[item.id] ?? ''}
                    onChange={(e) =>
                      setTextAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))
                    }
                    placeholder="subject..."
                    className="w-40 border-b border-[#94A3B8] bg-[#FAFBFD] px-2 py-1 text-sm font-semibold text-[#1F2937] focus:border-[#3B7FA6] focus:outline-none"
                  />
                ) : (
                  <span className="rounded bg-[#F5F7FA] px-2 py-0.5 font-bold text-[#3B7FA6]">
                    {textAnswers[item.id] || '________'}
                  </span>
                )}
                <span>{item.sentenceAfter}</span>
              </div>
              {isSelfCheckOnlySubject
                ? renderCheckboxSelfCheck(item.id, item.modelAnswer, 'Answer')
                : submitted &&
                  showAnswers && (
                    <div className="pl-5 text-xs font-semibold text-[#2E6B47]">
                      <p>Sample answers: {item.modelAnswer}</p>
                      {renderSelfCheck(item.id)}
                    </div>
                  )}
            </div>
          ))}
        </div>
      );
    }

    if (block.kind === 'type-punct') {
      return (
        <div key={block.id} className="space-y-3 border-t border-[#F1F5F9] pt-4">
          <div className="flex items-start justify-between gap-2 text-sm font-bold text-[#1F2937]">
            <p>
              <span className="mr-1.5 text-[#3B7FA6]">{block.numberLabel}</span>
              {block.prompt}
            </p>
            <span className="shrink-0 text-xs font-bold text-[#6B7280]">
              {block.marksLabel}
            </span>
          </div>
          {(block.groups ?? []).map((grp, gIdx) => (
            <div key={grp.groupLabel ?? gIdx} className="space-y-2">
              {grp.groupLabel && (
                <p className="text-xs font-extrabold text-[#6B7280]">{grp.groupLabel}</p>
              )}
              {grp.items.map((item) => {
                const pickedType = typeAnswers[item.id];
                const pickedPunct = punctAnswers[item.id];
                const needsPunct = pickedType === 'S' || pickedType === 'Q';
                const isCorrect =
                  pickedType === item.expectedType &&
                  (item.expectedPunct === 'none' || pickedPunct === item.expectedPunct);
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border p-3.5 transition ${
                      submitted && initialMode === 'take'
                        ? isCorrect
                          ? 'border-[#C6DCB8] bg-[#F7FBF3]'
                          : 'border-[#F2C5C2] bg-[#FEF5F4]'
                        : 'border-[#EEF2F6] bg-[#FAFBFD]'
                    }`}
                  >
                    <p className="text-sm font-semibold text-[#1F2937]">
                      <span className="mr-1.5 font-extrabold text-[#3B7FA6]">
                        {item.label}
                      </span>
                      {item.text}
                      {pickedPunct && pickedType !== 'P' ? (
                        <span className="font-extrabold text-[#3B7FA6]">
                          {pickedPunct}
                        </span>
                      ) : null}
                    </p>
                    {!submitted && (
                      <div className="mt-2.5 flex flex-wrap items-center gap-2">
                        {block.choices.map((c) => {
                          const label =
                            c === 'S'
                              ? 'S (Statement / Sentence)'
                              : c === 'Q'
                                ? 'Q (Question)'
                                : 'P (Phrase)';
                          const active = pickedType === c;
                          return (
                            <button
                              key={c}
                              type="button"
                              onClick={() => {
                                setTypeAnswers((prev) => ({ ...prev, [item.id]: c }));
                                if (c === 'P') {
                                  setPunctAnswers((prev) => {
                                    const copy = { ...prev };
                                    delete copy[item.id];
                                    return copy;
                                  });
                                }
                              }}
                              className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                                active
                                  ? 'bg-[#3B7FA6] text-white shadow-sm'
                                  : 'border border-[#DCE3EC] bg-white text-[#4B5563] hover:bg-[#EEF4F8]'
                              }`}
                            >
                              {label}
                            </button>
                          );
                        })}
                        {needsPunct && (
                          <div className="ml-auto flex items-center gap-1.5">
                            <span className="text-[11px] font-bold text-[#6B7280]">
                              End:
                            </span>
                            {(['.', '?'] as const).map((p) => (
                              <button
                                key={p}
                                type="button"
                                onClick={() =>
                                  setPunctAnswers((prev) => ({ ...prev, [item.id]: p }))
                                }
                                className={`h-7 w-7 rounded-full text-sm font-extrabold transition ${
                                  pickedPunct === p
                                    ? 'bg-[#4E8A6E] text-white'
                                    : 'border border-[#DCE3EC] bg-white text-[#374151] hover:bg-[#EEF6F1]'
                                }`}
                              >
                                {p}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                    {submitted && showAnswers && (
                      <div className="mt-2 flex items-start gap-1.5 text-xs font-semibold text-[#2E6B47]">
                        {initialMode === 'take' && !isCorrect ? (
                          <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D44F47]" />
                        ) : (
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4E8A6E]" />
                        )}
                        <span>
                          Answer: <strong>{item.expectedType}</strong> —{' '}
                          {item.correctSentence}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      );
    }

    if (block.kind === 'alpha-order') {
      const userOrder = alphaOrders[block.id] ?? [];
      const remaining = block.words.filter((w) => !userOrder.includes(w));
      const isOk =
        userOrder.length === block.correctOrder.length &&
        userOrder.every((w, i) => w === block.correctOrder[i]);

      return (
        <div key={block.id} className="space-y-2.5 border-t border-[#F1F5F9] pt-4">
          <div className="flex items-start justify-between gap-2 text-sm font-bold text-[#1F2937]">
            <p>
              <span className="mr-1.5 text-[#3B7FA6]">{block.numberLabel}</span>
              {block.prompt}
            </p>
            <span className="shrink-0 text-xs font-bold text-[#6B7280]">
              {block.marksLabel}
            </span>
          </div>
          <p className="text-xs font-medium text-[#6B7280]">
            Words: {block.words.join(', ')}
          </p>
          {!submitted && (
            <>
              <div className="flex flex-wrap gap-2">
                {remaining.map((word) => (
                  <button
                    key={word}
                    type="button"
                    onClick={() =>
                      setAlphaOrders((prev) => ({
                        ...prev,
                        [block.id]: [...(prev[block.id] ?? []), word],
                      }))
                    }
                    className="rounded-full border border-[#DCE3EC] bg-[#FAFBFD] px-3.5 py-1.5 text-xs font-bold text-[#374151] hover:border-[#3B7FA6] hover:bg-[#EDF5FA]"
                  >
                    + {word}
                  </button>
                ))}
              </div>
              {userOrder.length > 0 && (
                <div className="rounded-2xl bg-[#EEF6F1] p-3">
                  <div className="mb-1.5 flex items-center justify-between">
                    <span className="text-[11px] font-extrabold text-[#4E8A6E]">
                      Your order (tap to remove):
                    </span>
                    <button
                      type="button"
                      onClick={() => setAlphaOrders((prev) => ({ ...prev, [block.id]: [] }))}
                      className="text-[11px] font-bold text-[#6B7280] underline"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {userOrder.map((word, idx) => (
                      <button
                        key={word}
                        type="button"
                        onClick={() =>
                          setAlphaOrders((prev) => ({
                            ...prev,
                            [block.id]: (prev[block.id] ?? []).filter((w) => w !== word),
                          }))
                        }
                        className="rounded-full bg-[#4E8A6E] px-3 py-1 text-xs font-bold text-white"
                      >
                        {idx + 1}. {word} ×
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
          {submitted && (
            <div className="space-y-1.5 text-xs font-semibold">
              {userOrder.length > 0 && (
                <p
                  className={`rounded-xl px-3 py-2 ${
                    isOk
                      ? 'bg-[#EEF6F1] text-[#2E6B47]'
                      : 'bg-[#FEF5F4] text-[#B43D36]'
                  }`}
                >
                  <strong>Your order:</strong> {userOrder.join(', ')}
                </p>
              )}
              {showAnswers && (
                <p className="rounded-xl bg-[#EEF6F1] px-3 py-2 text-[#2E6B47]">
                  <strong>Correct order:</strong> {block.correctOrder.join(', ')}
                </p>
              )}
            </div>
          )}
        </div>
      );
    }

    if (block.kind === 'mcq-group') {
      return (
        <div key={block.id} className="space-y-3 border-t border-[#F1F5F9] pt-4 first:border-t-0 first:pt-0">
          <div className="flex items-start justify-between gap-2 text-sm font-bold text-[#1F2937]">
            <p>
              <span className="mr-1.5 text-[#3B7FA6]">{block.numberLabel}</span>
              {block.prompt}
            </p>
            <span className="shrink-0 text-xs font-bold text-[#6B7280]">
              {block.marksLabel}
            </span>
          </div>
          <div className="space-y-3">
            {block.items.map((item) => {
              const picked = mcqAnswers[item.id];
              const isCorrect = picked === item.correctIndex;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border p-3.5 ${
                    submitted && initialMode === 'take'
                      ? isCorrect
                        ? 'border-[#C6DCB8] bg-[#F7FBF3]'
                        : 'border-[#F2C5C2] bg-[#FEF5F4]'
                      : 'border-[#EEF2F6] bg-[#FAFBFD]'
                  }`}
                >
                  <p className="text-sm font-semibold text-[#1F2937]">
                    <span className="mr-1.5 font-extrabold text-[#3B7FA6]">
                      {item.label}
                    </span>
                    {item.prompt}
                  </p>
                  {item.imageUrl && (
                    <div className="my-2.5 flex justify-center overflow-hidden rounded-xl bg-white p-1.5">
                      <img
                        src={item.imageUrl}
                        alt={item.prompt}
                        className="h-auto max-h-[160px] w-auto max-w-full rounded-lg object-contain"
                      />
                    </div>
                  )}
                  {block.tickStyle ? (
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {item.options.map((opt, oIdx) => {
                        const letter = String.fromCharCode(97 + oIdx);
                        let cls =
                          'border border-[#DCE3EC] bg-white text-[#374151] hover:border-[#B45309] hover:bg-[#FFFBEB]';
                        if (submitted && showAnswers) {
                          if (oIdx === item.correctIndex) {
                            cls = 'border-[#4E8A6E] bg-[#EEF8F1] text-[#166534]';
                          } else if (oIdx === picked && initialMode === 'take') {
                            cls = 'border-[#D44F47] bg-[#FEF2F2] text-[#B91C1C]';
                          } else {
                            cls = 'border-[#E5EBF1] bg-[#F5F7FA] text-[#9CA3AF]';
                          }
                        } else if (picked === oIdx) {
                          cls = 'border-[#B45309] bg-[#FEF3C7] text-[#78350F] shadow-xs';
                        }
                        const showTick =
                          (submitted && showAnswers && oIdx === item.correctIndex) ||
                          (!submitted && picked === oIdx) ||
                          (submitted && showAnswers && oIdx === picked && initialMode === 'take');
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={submitted}
                            onClick={() =>
                              setMcqAnswers((prev) => ({ ...prev, [item.id]: oIdx }))
                            }
                            className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-bold transition ${cls}`}
                          >
                            <span className="font-extrabold">({letter})</span>
                            <span>{opt}</span>
                            <span
                              className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] font-black ${
                                submitted && showAnswers && oIdx === item.correctIndex
                                  ? 'border-[#4E8A6E] bg-[#4E8A6E] text-white'
                                  : submitted &&
                                      showAnswers &&
                                      oIdx === picked &&
                                      oIdx !== item.correctIndex &&
                                      initialMode === 'take'
                                    ? 'border-[#D44F47] bg-[#D44F47] text-white'
                                    : picked === oIdx
                                      ? 'border-[#B45309] bg-[#B45309] text-white'
                                      : 'border-[#CBD5E1] bg-white text-transparent'
                              }`}
                            >
                              {showTick ? '✓' : ''}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                      {item.options.map((opt, oIdx) => {
                        let cls =
                          'border border-[#DCE3EC] bg-white text-[#374151] hover:border-[#3B7FA6] hover:bg-[#EDF5FA]';
                        if (submitted && showAnswers) {
                          if (oIdx === item.correctIndex) {
                            cls = 'border-[#4E8A6E] bg-[#4E8A6E] text-white';
                          } else if (oIdx === picked && initialMode === 'take') {
                            cls = 'border-[#D44F47] bg-[#D44F47] text-white';
                          } else {
                            cls = 'border-[#E5EBF1] bg-[#F5F7FA] text-[#9CA3AF]';
                          }
                        } else if (picked === oIdx) {
                          cls = 'border-[#3B7FA6] bg-[#3B7FA6] text-white shadow-sm';
                        }
                        return (
                          <button
                            key={opt}
                            type="button"
                            disabled={submitted}
                            onClick={() =>
                              setMcqAnswers((prev) => ({ ...prev, [item.id]: oIdx }))
                            }
                            className={`rounded-xl px-3 py-2 text-left text-xs font-bold transition ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  )}
                  {submitted && showAnswers && (
                    <p className="mt-2 text-xs font-semibold text-[#2E6B47]">
                      {item.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (block.kind === 'true-false') {
      return (
        <div key={block.id} className="space-y-2.5 border-t border-[#F1F5F9] pt-4">
          <div className="flex items-start justify-between gap-2 text-sm font-bold text-[#1F2937]">
            <p>
              <span className="mr-1.5 text-[#3B7FA6]">{block.numberLabel}</span>
              {block.prompt}
            </p>
            <span className="shrink-0 text-xs font-bold text-[#6B7280]">
              {block.marksLabel}
            </span>
          </div>
          <div className="space-y-2.5">
            {block.items.map((item) => {
              const picked = tfAnswers[item.id];
              const isCorrect = picked === item.answer;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border p-3.5 ${
                    submitted && initialMode === 'take'
                      ? isCorrect
                        ? 'border-[#C6DCB8] bg-[#F7FBF3]'
                        : 'border-[#F2C5C2] bg-[#FEF5F4]'
                      : 'border-[#EEF2F6] bg-[#FAFBFD]'
                  }`}
                >
                  <p className="text-sm font-semibold text-[#1F2937]">
                    <span className="mr-1.5 font-extrabold text-[#3B7FA6]">
                      {item.label}
                    </span>
                    {item.statement}
                  </p>
                  {!submitted && (
                    <div className="mt-2 flex gap-2">
                      {[true, false].map((val) => (
                        <button
                          key={String(val)}
                          type="button"
                          onClick={() =>
                            setTfAnswers((prev) => ({ ...prev, [item.id]: val }))
                          }
                          className={`rounded-full px-4 py-1 text-xs font-bold transition ${
                            picked === val
                              ? 'bg-[#3B7FA6] text-white shadow-sm'
                              : 'border border-[#DCE3EC] bg-white text-[#4B5563] hover:bg-[#EEF4F8]'
                          }`}
                        >
                          {paper.subject === 'Hindi'
                            ? val
                              ? 'हाँ'
                              : 'नहीं'
                            : val
                              ? 'True'
                              : 'False'}
                        </button>
                      ))}
                    </div>
                  )}
                  {submitted && showAnswers && (
                    <p className="mt-2 text-xs font-semibold text-[#2E6B47]">
                      {item.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (block.kind === 'image-identify') {
      return (
        <div key={block.id} className="space-y-3">
          <div className="flex items-start justify-between gap-2 text-sm font-bold text-[#1F2937]">
            <p>
              <span className="mr-1.5 text-[#B45309]">{block.numberLabel}</span>
              {block.prompt}
            </p>
            <span className="shrink-0 text-xs font-bold text-[#6B7280]">
              {block.marksLabel}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {block.items.map((item) => {
              const userVal = textAnswers[item.id] ?? '';
              const correct = isTextAnswerCorrect(
                userVal,
                item.modelAnswer,
                item.acceptedAnswers
              );
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border p-2 transition ${
                    submitted && initialMode === 'take'
                      ? correct
                        ? 'border-[#C6DCB8] bg-[#F7FBF3]'
                        : 'border-[#F2C5C2] bg-[#FEF5F4]'
                      : 'border-[#E6EBEE] bg-[#FAFBFD]'
                  }`}
                >
                  <div className="relative overflow-hidden rounded-xl bg-white">
                    <span className="absolute top-1.5 left-1.5 z-10 flex h-5 w-5 items-center justify-center rounded-full bg-white/95 text-[10px] font-extrabold text-[#1F2937] shadow-xs">
                      {item.label}
                    </span>
                    <img
                      src={item.imageUrl}
                      alt={`Identify image ${item.label}`}
                      className="aspect-square w-full object-cover"
                    />
                  </div>
                  {!submitted ? (
                    <input
                      type="text"
                      value={userVal}
                      onChange={(e) =>
                        setTextAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))
                      }
                      placeholder="Write name..."
                      className="mt-2 w-full border-b-2 border-[#CBD5E1] bg-transparent px-1 py-1 text-center text-xs font-bold text-[#1F2937] focus:border-[#B45309] focus:outline-none"
                    />
                  ) : (
                    <div className="mt-2 space-y-0.5 text-center text-[11px]">
                      {initialMode === 'take' && (
                        <p className={correct ? 'font-bold text-[#166534]' : 'font-bold text-[#B91C1C]'}>
                          {userVal || '—'} {correct ? '✓' : '✗'}
                        </p>
                      )}
                      {showAnswers && (
                        <p className="font-extrabold text-[#2E6B47]">{item.modelAnswer}</p>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (block.kind === 'match-pairs') {
      return (
        <div key={block.id} className="space-y-3">
          <div className="flex items-start justify-between gap-2 text-sm font-bold text-[#1F2937]">
            <p>
              <span className="mr-1.5 text-[#B45309]">{block.numberLabel}</span>
              {block.prompt}
            </p>
            <span className="shrink-0 text-xs font-bold text-[#6B7280]">
              {block.marksLabel}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {/* Column A (numbered 1..5 with dropdown selector) */}
            <div className="space-y-2">
              <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                Column A
              </p>
              {block.pairs.map((pair) => {
                const chosenKey = matchAnswers[pair.id] ?? '';
                const correctKey =
                  block.shuffledRight.find((r) => r.text === pair.right)?.key ?? '';
                const isRight = chosenKey !== '' && chosenKey === correctKey;
                return (
                  <div
                    key={pair.id}
                    className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs ${
                      submitted && initialMode === 'take'
                        ? isRight
                          ? 'border-[#C6DCB8] bg-[#F7FBF3]'
                          : 'border-[#F2C5C2] bg-[#FEF5F4]'
                        : 'border-[#EEF2F6] bg-[#FAFBFD]'
                    }`}
                  >
                    <span className="font-bold text-[#1F2937]">
                      <span className="mr-1.5 text-[#B45309]">{pair.leftLabel}</span>
                      {pair.left}
                    </span>
                    {!submitted ? (
                      <select
                        value={chosenKey}
                        onChange={(e) =>
                          setMatchAnswers((prev) => ({
                            ...prev,
                            [pair.id]: e.target.value,
                          }))
                        }
                        aria-label={`Match for ${pair.left}`}
                        className="shrink-0 rounded-lg border border-[#DCE3EC] bg-white px-2 py-1 text-xs font-extrabold text-[#1F2937] focus:border-[#B45309] focus:outline-none"
                      >
                        <option value="">—</option>
                        {block.shuffledRight.map((r) => (
                          <option key={r.key} value={r.key}>
                            {r.key})
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span className="shrink-0 inline-flex items-center gap-1 font-extrabold">
                        {initialMode === 'take' && (
                          <span className={isRight ? 'text-[#166534]' : 'text-[#B91C1C]'}>
                            {chosenKey ? `${chosenKey})` : '—'} {isRight ? '✓' : '✗'}
                          </span>
                        )}
                        {showAnswers && (!isRight || initialMode === 'view') && (
                          <span className="rounded bg-[#EEF8F1] px-1.5 py-0.5 text-[10.5px] text-[#166534]">
                            {correctKey})
                          </span>
                        )}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Column B (shuffled a..e) */}
            <div className="space-y-2">
              <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                Column B
              </p>
              {block.shuffledRight.map((opt) => (
                <div
                  key={opt.key}
                  className="rounded-xl border border-[#EEF2F6] bg-white px-3 py-2 text-xs font-semibold text-[#374151]"
                >
                  <span className="mr-1.5 font-extrabold text-[#4E8A6E]">
                    {opt.key})
                  </span>
                  {opt.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    if (block.kind === 'short-answer-group') {
      return (
        <div key={block.id} className="space-y-2.5">
          <div className="flex items-start justify-between gap-2 text-sm font-bold text-[#1F2937]">
            <p>
              <span className="mr-1.5 text-[#B45309]">{block.numberLabel}</span>
              {block.prompt}
            </p>
            <span className="shrink-0 text-xs font-bold text-[#6B7280]">
              {block.marksLabel}
            </span>
          </div>
          <div className="space-y-2.5">
            {block.items.map((item) => {
              const userVal = textAnswers[item.id] ?? '';
              const correct = isTextAnswerCorrect(
                userVal,
                item.modelAnswer,
                item.acceptedAnswers
              );
              const blankParts =
                block.layout === 'blanks' ? item.prompt.split(/_{2,}/) : null;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border p-3 text-sm ${
                    submitted && initialMode === 'take'
                      ? correct
                        ? 'border-[#C6DCB8] bg-[#F7FBF3]'
                        : 'border-[#F2C5C2] bg-[#FEF5F4]'
                      : 'border-[#EEF2F6] bg-[#FAFBFD]'
                  }`}
                >
                  {block.layout === 'blanks' && blankParts && blankParts.length >= 2 ? (
                    <p className="flex flex-wrap items-center gap-1.5 font-semibold text-[#1F2937]">
                      <span className="font-extrabold text-[#B45309]">{item.label}</span>
                      <span>{blankParts[0]}</span>
                      {!submitted ? (
                        <input
                          type="text"
                          value={userVal}
                          onChange={(e) =>
                            setTextAnswers((prev) => ({
                              ...prev,
                              [item.id]: e.target.value,
                            }))
                          }
                          placeholder="________"
                          className="min-w-[120px] flex-1 max-w-[200px] border-b-2 border-[#B45309]/60 bg-white px-2 py-0.5 text-center text-xs font-bold text-[#1F2937] focus:border-[#B45309] focus:outline-none"
                        />
                      ) : (
                        <span
                          className={`rounded px-2 py-0.5 text-xs font-extrabold ${
                            initialMode === 'take'
                              ? correct
                                ? 'bg-[#DCFCE7] text-[#166534]'
                                : 'bg-[#FEE2E2] text-[#B91C1C]'
                              : 'border-b-2 border-[#CBD5E1] px-4 text-[#9CA3AF]'
                          }`}
                        >
                          {initialMode === 'take' ? userVal || '—' : '________'}
                        </span>
                      )}
                      <span>{blankParts.slice(1).join('____')}</span>
                    </p>
                  ) : (
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <p className="font-semibold text-[#1F2937]">
                        <span className="mr-1.5 font-extrabold text-[#B45309]">
                          {item.label}
                        </span>
                        {item.prompt}
                      </p>
                      {!submitted ? (
                        <input
                          type="text"
                          value={userVal}
                          onChange={(e) =>
                            setTextAnswers((prev) => ({
                              ...prev,
                              [item.id]: e.target.value,
                            }))
                          }
                          placeholder="Write answer..."
                          className="w-full shrink-0 border-b-2 border-[#CBD5E1] bg-transparent px-1 py-1 text-xs font-bold text-[#1F2937] focus:border-[#B45309] focus:outline-none sm:w-52"
                        />
                      ) : (
                        initialMode === 'take' && (
                          <span
                            className={`shrink-0 text-xs font-extrabold ${
                              correct ? 'text-[#166534]' : 'text-[#B91C1C]'
                            }`}
                          >
                            {userVal || '—'} {correct ? '✓' : '✗'}
                          </span>
                        )
                      )}
                    </div>
                  )}
                  {submitted && showAnswers && (
                    <p className="mt-1.5 text-xs font-semibold text-[#2E6B47]">
                      <strong>Answer:</strong> {item.modelAnswer}
                      {item.explanation ? ` · ${item.explanation}` : ''}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (block.kind === 'meaning-group') {
      return (
        <div key={block.id} className="space-y-2.5 border-t border-[#F1F5F9] pt-4">
          <div className="flex items-start justify-between gap-2 text-sm font-bold text-[#1F2937]">
            <p>
              <span className="mr-1.5 text-[#3B7FA6]">{block.numberLabel}</span>
              {block.prompt}
            </p>
            <span className="shrink-0 text-xs font-bold text-[#6B7280]">
              {block.marksLabel}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {block.items.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-[#EEF2F6] bg-[#FAFBFD] p-3"
              >
                <p className="text-sm font-extrabold text-[#1F2937]">
                  <span className="mr-1.5 text-[#3B7FA6]">{item.label}</span>
                  {item.word}
                </p>
                {isSelfCheckOnlySubject ? (
                  renderCheckboxSelfCheck(item.id, item.modelAnswer, 'Meaning')
                ) : !submitted ? (
                  <input
                    type="text"
                    value={textAnswers[item.id] ?? ''}
                    onChange={(e) =>
                      setTextAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))
                    }
                    placeholder="Write meaning..."
                    className="mt-1.5 w-full rounded-lg border border-[#DCE3EC] bg-white px-2.5 py-1.5 text-xs text-[#1F2937] focus:border-[#3B7FA6] focus:outline-none"
                  />
                ) : (
                  <div className="mt-1.5 space-y-1 text-xs">
                    {textAnswers[item.id] && (
                      <p className="text-[#4B5563]">
                        <strong>You:</strong> {textAnswers[item.id]}
                      </p>
                    )}
                    {showAnswers && (
                      <div className="font-semibold text-[#2E6B47]">
                        <p>
                          <strong>Meaning:</strong> {item.modelAnswer}
                        </p>
                        {renderSelfCheck(item.id)}
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="mx-auto w-full max-w-3xl px-5 pt-safe pb-28 sm:px-6 md:pt-8 animate-fade-up">
      {/* Sticky Top Action Bar */}
      <div className="sticky top-0 z-20 -mx-5 mb-4 flex items-center justify-between gap-2 border-b border-[#EEF2F6] bg-white/95 px-5 py-3 backdrop-blur sm:-mx-6 sm:px-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#F5F7FA] px-3 py-1.5 text-xs font-bold text-[#374151] hover:bg-[#E8EEF5]"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Exams
        </button>

        {initialMode === 'take' && !submitted && (
          <div className="flex items-center gap-1.5">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold ${
                secondsLeft < 300
                  ? 'bg-[#FEF2F2] text-[#D44F47]'
                  : 'bg-[#EEF6F1] text-[#4E8A6E]'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              {formatTimer(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume timer' : 'Pause timer'}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F5F7FA] text-[#374151] hover:bg-[#E8EEF5]"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>
          </div>
        )}

        {!submitted ? (
          <button
            type="button"
            onClick={handleSubmit}
            className="rounded-full bg-[#3B7FA6] px-4 py-1.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#316B8C]"
          >
            Submit
          </button>
        ) : (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowAnswers((s) => !s)}
              className="rounded-full bg-[#EEF6F1] px-3 py-1.5 text-xs font-extrabold text-[#4E8A6E]"
            >
              {showAnswers ? 'Hide Key' : 'Answer Key'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 rounded-full bg-[#F5F7FA] px-3 py-1.5 text-xs font-bold text-[#374151]"
            >
              <RotateCcw className="h-3 w-3" /> Retry
            </button>
          </div>
        )}
      </div>

      {/* Results & Performance Dashboard on Submit */}
      {submitted && initialMode === 'take' && (
        <div className="mb-5 rounded-[24px] border border-[#C6DCB8] bg-[#F7FBF3] p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#4E8A6E]">
                Results & Performance
              </p>
              <h2 className="mt-0.5 font-display text-lg font-extrabold text-[#1F2937]">
                {evaluation.band}
              </h2>
            </div>
            <div className="rounded-2xl bg-white px-4 py-2 text-center shadow-sm">
              <p className="font-display text-2xl font-extrabold text-[#4E8A6E]">
                {evaluation.pct}%
              </p>
              <p className="text-[10px] font-bold text-[#6B7280]">
                {isSelfCheckOnlySubject
                  ? `${evaluation.combinedCorrect}/${evaluation.combinedTotal} Total`
                  : `${evaluation.autoCorrect}/${evaluation.autoTotal} Auto`}
              </p>
            </div>
          </div>

          <div className="mt-3.5 h-2.5 w-full overflow-hidden rounded-full bg-[#E1EFE4]">
            <div
              style={{ width: `${evaluation.pct}%` }}
              className="h-full rounded-full bg-[#4E8A6E] transition-all duration-500"
            />
          </div>

          {/* Section Breakdown */}
          <div className="mt-4 grid grid-cols-3 gap-2">
            {evaluation.sectionStats.map((st) => (
              <div
                key={st.id}
                className="rounded-xl bg-white/90 px-2.5 py-2 text-center"
              >
                <p className="text-[10px] font-extrabold text-[#6B7280]">{st.heading}</p>
                <p className="mt-0.5 font-display text-sm font-extrabold text-[#1F2937]">
                  {st.autoTotal > 0 ? `${st.autoCorrect}/${st.autoTotal}` : 'Written'}
                </p>
                {st.writtenTotal > 0 && (
                  <p className="text-[9.5px] font-semibold text-[#6B7280]">
                    +{st.writtenTotal} self-check
                  </p>
                )}
              </div>
            ))}
          </div>

          {evaluation.writtenTotal > 0 && (
            <p className="mt-3 text-xs font-semibold text-[#2E6B47]">
              Written self-check completed: {evaluation.writtenSelfPassed} /{' '}
              {evaluation.writtenTotal} marked correct below.
            </p>
          )}

          {onRegenerate && (
            <button
              type="button"
              onClick={onRegenerate}
              className="mt-3.5 inline-flex w-full items-center justify-center gap-1.5 rounded-2xl bg-[#3B7FA6] py-2.5 text-xs font-extrabold text-white hover:bg-[#316B8C]"
            >
              <Sparkles className="h-3.5 w-3.5" /> Generate Fresh Exam Paper
            </button>
          )}
        </div>
      )}

      {/* Official / Generated Paper Header */}
      <div className="rounded-[24px] border border-[#E5E9F0] bg-white p-5 text-center shadow-[0_3px_14px_rgba(31,41,55,0.03)]">
        <p className="font-display text-sm font-extrabold tracking-wide text-[#1F2937] sm:text-base">
          {paper.schoolName}
        </p>
        <p className="mt-0.5 text-xs font-bold text-[#4B5563]">{paper.title}</p>
        {paper.chapterSummary && (
          <p className="mt-1 text-[11px] font-semibold text-[#6B7280]">
            Scope: {paper.chapterSummary}
          </p>
        )}
        <div className="mt-3 flex items-center justify-between border-t border-[#EEF2F6] pt-3 text-left text-xs font-bold text-[#374151]">
          <div>
            <p>Subject: {paper.subject}</p>
            <p className="mt-0.5">{paper.classLabel}</p>
          </div>
          <div className="text-right">
            <p>Marks: {paper.totalMarks}</p>
            <p className="mt-0.5">
              Time:{' '}
              {paper.durationMinutes >= 60 && paper.durationMinutes % 60 === 0
                ? `${paper.durationMinutes / 60} hr`
                : `${paper.durationMinutes} min`}
            </p>
          </div>
        </div>

        {/* General Instructions */}
        {paper.instructions.length > 0 && (
          <div className="mt-3 border-t border-[#EEF2F6] pt-3 text-left">
            <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#6B7280]">
              General Instructions
            </p>
            <ul className="mt-1 space-y-0.5 text-[11.5px] font-medium text-[#4B5563]">
              {paper.instructions.map((ins, i) => (
                <li key={i}>• {ins}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Exam Sections */}
      {paper.sections.map((section) => (
        <section
          key={section.id}
          className="mt-5 space-y-4 rounded-[24px] border border-[#EEF2F6] bg-white p-5 shadow-[0_3px_14px_rgba(31,41,55,0.03)]"
        >
          <div className="text-center">
            <h2 className="font-display text-sm font-extrabold tracking-wider text-[#1F2937]">
              {section.heading}
            </h2>
            {section.subheading && (
              <p className="text-xs font-bold text-[#6B7280]">{section.subheading}</p>
            )}
          </div>

          {section.instruction && (
            <p className="text-xs font-bold text-[#374151]">{section.instruction}</p>
          )}

          {section.extract && (
            <div className="rounded-2xl bg-[#FEF9E6] p-4 font-serif text-[14.5px] leading-relaxed text-[#3D351E]">
              {section.extract.sourceChapter && (
                <p className="mb-2 font-sans text-[10.5px] font-extrabold uppercase tracking-wide text-[#9A884A]">
                  From: {section.extract.sourceChapter}
                </p>
              )}
              {section.extract.isPoem && section.extract.stanzas ? (
                <div className="space-y-3">
                  {section.extract.stanzas.map((stanza, sIdx) => (
                    <div key={sIdx}>
                      {stanza.map((line, lIdx) => (
                        <p key={lIdx}>{line}</p>
                      ))}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {(section.extract.paragraphs ?? []).map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="space-y-4">{section.blocks.map(renderBlock)}</div>
        </section>
      ))}

      {!submitted && (
        <button
          type="button"
          onClick={handleSubmit}
          className="mt-5 w-full rounded-2xl bg-[#3B7FA6] py-3.5 font-display text-sm font-extrabold text-white shadow-md transition hover:bg-[#316B8C] active:scale-[0.99]"
        >
          Submit Exam Paper
        </button>
      )}
    </div>
  );
}
