import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  FileQuestion,
  Layers,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { AdminEasyChapterForm } from './AdminEasyChapterForm';
import {
  createAcademicItem,
  deleteAcademicItem,
  updateAcademicItem,
  type AcademicCatalog,
  type AcademicEntity,
} from '../services/apiClient';

interface AdminAcademicManagerProps {
  catalog: AcademicCatalog | null;
  initialEntity?: AcademicEntity;
  onRefresh: () => void;
  onFlash: (msg: string) => void;
  onError: (msg: string) => void;
}

type RefType =
  | 'academic_year'
  | 'class'
  | 'subject'
  | 'textbook'
  | 'chapter'
  | 'topic'
  | 'lesson'
  | 'quiz'
  | 'exam';

interface FieldSpec {
  key: string;
  label: string;
  type:
    | 'text'
    | 'number'
    | 'checkbox'
    | 'select'
    | 'textarea'
    | 'ref'
    | 'options4'
    | 'lines'
    | 'lesson_content'
    | 'answer_text';
  refType?: RefType;
  options?: { value: string; label: string }[];
  required?: boolean;
  defaultValue?: string | number | boolean;
  placeholder?: string;
}

interface EntityConfig {
  key: AcademicEntity;
  label: string;
  group: 'books' | 'content' | 'assessments' | 'setup';
  catalogKey: keyof AcademicCatalog;
  fields: FieldSpec[];
  parentNeeded?: { entity: AcademicEntity; label: string; catalogKey: keyof AcademicCatalog };
}

const showGroupsBar = false; // Hidden for now per user request — expose again when needed

const ENTITY_CONFIGS: EntityConfig[] = [
  {
    key: 'chapters',
    label: 'Chapters',
    group: 'books',
    catalogKey: 'chapters',
    parentNeeded: { entity: 'textbooks', label: 'Textbook', catalogKey: 'textbooks' },
    fields: [
      { key: 'textbook_id', label: 'Textbook', type: 'ref', refType: 'textbook', required: true },
      {
        key: 'term',
        label: 'Term / Ribbon',
        type: 'select',
        defaultValue: 'Ribbon Term 1',
        options: [
          { value: 'Ribbon Term 1', label: 'Ribbon Term 1' },
          { value: 'Ribbon Term 2', label: 'Ribbon Term 2' },
          { value: 'Ribbon Term 3', label: 'Ribbon Term 3' },
          { value: 'Term 1', label: 'Term 1' },
          { value: 'Term 2', label: 'Term 2' },
          { value: 'Term 3', label: 'Term 3' },
        ],
      },
      { key: 'chapter_number', label: 'Chapter Number', type: 'number', defaultValue: 1, required: true },
      {
        key: 'kind',
        label: 'Type',
        type: 'select',
        defaultValue: 'chapter',
        options: [
          { value: 'chapter', label: 'Chapter / Prose' },
          { value: 'poem', label: 'Poem / Rhyme' },
        ],
      },
      { key: 'title', label: 'Chapter Title', type: 'text', required: true, placeholder: 'e.g. The Magic Lake' },
      { key: 'subtitle', label: 'Short Description / Subtitle', type: 'text', placeholder: 'e.g. Story & Grammar activities' },
      { key: 'emoji', label: 'Icon Emoji', type: 'text', defaultValue: '📖' },
      { key: 'sort_order', label: 'Display Order', type: 'number', defaultValue: 1 },
      { key: 'is_published', label: 'Published (visible to students)', type: 'checkbox', defaultValue: true },
    ],
  },
  {
    key: 'topics',
    label: 'Topics',
    group: 'books',
    catalogKey: 'topics',
    parentNeeded: { entity: 'chapters', label: 'Chapter', catalogKey: 'chapters' },
    fields: [
      { key: 'chapter_id', label: 'Chapter', type: 'ref', refType: 'chapter', required: true },
      { key: 'title', label: 'Topic Title', type: 'text', required: true, placeholder: 'e.g. Nouns & Verbs' },
      { key: 'summary', label: 'Summary', type: 'textarea', placeholder: 'Brief summary of what students learn' },
      { key: 'sort_order', label: 'Display Order', type: 'number', defaultValue: 1 },
    ],
  },
  {
    key: 'textbooks',
    label: 'Textbooks',
    group: 'books',
    catalogKey: 'textbooks',
    fields: [
      { key: 'subject_id', label: 'Subject', type: 'ref', refType: 'subject', required: true },
      { key: 'class_id', label: 'Class', type: 'ref', refType: 'class', required: true },
      { key: 'title', label: 'Textbook Title', type: 'text', required: true, placeholder: 'e.g. Ribbon English – Term 1' },
      { key: 'publisher', label: 'Publisher', type: 'text', placeholder: 'e.g. Orient BlackSwan' },
      { key: 'is_active', label: 'Active Textbook', type: 'checkbox', defaultValue: true },
    ],
  },
  {
    key: 'textbook_editions',
    label: 'Editions',
    group: 'books',
    catalogKey: 'textbookEditions',
    parentNeeded: { entity: 'textbooks', label: 'Textbook', catalogKey: 'textbooks' },
    fields: [
      { key: 'textbook_id', label: 'Textbook', type: 'ref', refType: 'textbook', required: true },
      { key: 'edition_label', label: 'Edition Name', type: 'text', required: true, placeholder: 'e.g. 2026 Revised Edition' },
      { key: 'published_year', label: 'Published Year', type: 'number', defaultValue: 2026 },
      { key: 'is_current', label: 'Current Edition', type: 'checkbox', defaultValue: true },
    ],
  },
  {
    key: 'lessons',
    label: 'Lessons',
    group: 'content',
    catalogKey: 'lessons',
    parentNeeded: { entity: 'chapters', label: 'Chapter', catalogKey: 'chapters' },
    fields: [
      { key: 'chapter_id', label: 'Chapter', type: 'ref', refType: 'chapter', required: true },
      { key: 'topic_id', label: 'Topic (optional)', type: 'ref', refType: 'topic' },
      { key: 'title', label: 'Lesson Title', type: 'text', required: true, placeholder: 'e.g. Page 1 – Story Reading' },
      { key: 'content_json', label: 'Lesson Content', type: 'lesson_content' },
      { key: 'duration_min', label: 'Duration (minutes)', type: 'number', defaultValue: 10 },
      { key: 'xp_reward', label: 'XP Reward', type: 'number', defaultValue: 30 },
      { key: 'is_published', label: 'Published (visible to students)', type: 'checkbox', defaultValue: true },
    ],
  },
  {
    key: 'learning_resources',
    label: 'Images & Audio',
    group: 'content',
    catalogKey: 'learningResources',
    parentNeeded: { entity: 'lessons', label: 'Lesson', catalogKey: 'lessons' },
    fields: [
      { key: 'lesson_id', label: 'Lesson', type: 'ref', refType: 'lesson', required: true },
      {
        key: 'resource_type',
        label: 'Resource Type',
        type: 'select',
        defaultValue: 'image',
        options: [
          { value: 'image', label: 'Image (JPG / PNG / WebP)' },
          { value: 'audio', label: 'Audio (MP3 / M4A)' },
          { value: 'pdf', label: 'PDF Worksheet' },
          { value: 'link', label: 'External Link' },
        ],
      },
      { key: 'label', label: 'Caption / Label', type: 'text', placeholder: 'e.g. Story illustration page 1' },
      { key: 'url', label: 'File Path or URL', type: 'text', required: true, placeholder: '/images/my-image.jpg or https://...' },
      { key: 'sort_order', label: 'Display Order', type: 'number', defaultValue: 1 },
    ],
  },
  {
    key: 'quizzes',
    label: 'Quizzes',
    group: 'assessments',
    catalogKey: 'quizzes',
    parentNeeded: { entity: 'chapters', label: 'Chapter', catalogKey: 'chapters' },
    fields: [
      { key: 'chapter_id', label: 'Chapter', type: 'ref', refType: 'chapter', required: true },
      { key: 'badge', label: 'Section Badge', type: 'text', defaultValue: 'A', placeholder: 'A, B, Grammar...' },
      { key: 'title', label: 'Quiz Title', type: 'text', required: true, placeholder: 'e.g. Reading Comprehension' },
      { key: 'subtitle', label: 'Subtitle', type: 'text', placeholder: 'e.g. Answer questions from the story' },
      {
        key: 'quiz_type',
        label: 'Quiz Format',
        type: 'select',
        defaultValue: 'mcq',
        options: [
          { value: 'mcq', label: 'Multiple Choice (MCQ)' },
          { value: 'match', label: 'Match the Pairs' },
          { value: 'fill_blank', label: 'Fill in the Blanks' },
        ],
      },
      { key: 'sort_order', label: 'Display Order', type: 'number', defaultValue: 1 },
      { key: 'is_published', label: 'Published', type: 'checkbox', defaultValue: true },
    ],
  },
  {
    key: 'quiz_questions',
    label: 'Quiz Questions',
    group: 'assessments',
    catalogKey: 'quizQuestions',
    parentNeeded: { entity: 'quizzes', label: 'Quiz', catalogKey: 'quizzes' },
    fields: [
      { key: 'quiz_id', label: 'Quiz', type: 'ref', refType: 'quiz', required: true },
      { key: 'prompt', label: 'Question', type: 'textarea', required: true, placeholder: 'Type the question here...' },
      { key: 'options_json', label: 'Answer Options', type: 'options4' },
      { key: 'explanation', label: 'Explanation (shown after answer)', type: 'textarea', placeholder: 'Optional short explanation' },
      { key: 'image_url', label: 'Image Path (optional)', type: 'text', placeholder: '/images/example.jpg' },
      { key: 'xp', label: 'XP Points', type: 'number', defaultValue: 10 },
      { key: 'sort_order', label: 'Question Order', type: 'number', defaultValue: 1 },
    ],
  },
  {
    key: 'exams',
    label: 'Exams',
    group: 'assessments',
    catalogKey: 'exams',
    fields: [
      { key: 'title', label: 'Exam Title', type: 'text', required: true, placeholder: 'e.g. First Mid Semester Exam' },
      { key: 'school_name', label: 'School Heading', type: 'text', defaultValue: 'Darsana CMI International School' },
      { key: 'subject_id', label: 'Subject', type: 'ref', refType: 'subject', required: true },
      { key: 'class_id', label: 'Class', type: 'ref', refType: 'class', required: true },
      {
        key: 'term',
        label: 'Term',
        type: 'select',
        defaultValue: 'Term 1',
        options: [
          { value: 'Term 1', label: 'Term 1' },
          { value: 'Term 2', label: 'Term 2' },
          { value: 'Term 3', label: 'Term 3' },
        ],
      },
      { key: 'total_marks', label: 'Total Marks', type: 'number', defaultValue: 25 },
      { key: 'duration_minutes', label: 'Duration (minutes)', type: 'number', defaultValue: 60 },
      { key: 'instructions_json', label: 'Instructions (one per line)', type: 'lines', placeholder: 'Read carefully before answering.\nWrite neatly.' },
      { key: 'is_published', label: 'Published', type: 'checkbox', defaultValue: true },
    ],
  },
  {
    key: 'exam_questions',
    label: 'Exam Questions',
    group: 'assessments',
    catalogKey: 'examQuestions',
    parentNeeded: { entity: 'exams', label: 'Exam', catalogKey: 'exams' },
    fields: [
      { key: 'exam_id', label: 'Exam Paper', type: 'ref', refType: 'exam', required: true },
      {
        key: 'section',
        label: 'Section',
        type: 'select',
        defaultValue: 'A',
        options: [
          { value: 'A', label: 'Section A (Comprehension)' },
          { value: 'B', label: 'Section B (Grammar)' },
          { value: 'C', label: 'Section C (Literature)' },
        ],
      },
      {
        key: 'question_type',
        label: 'Question Type',
        type: 'select',
        defaultValue: 'short',
        options: [
          { value: 'short', label: 'Short Answer' },
          { value: 'mcq', label: 'Multiple Choice' },
          { value: 'tf', label: 'True / False' },
          { value: 'fill_blank', label: 'Fill in the Blank' },
        ],
      },
      { key: 'prompt', label: 'Question Prompt', type: 'textarea', required: true, placeholder: 'Enter question...' },
      { key: 'answer_json', label: 'Model Answer', type: 'answer_text', placeholder: 'Enter expected answer...' },
      { key: 'marks', label: 'Marks', type: 'number', defaultValue: 1 },
      { key: 'sort_order', label: 'Order', type: 'number', defaultValue: 1 },
    ],
  },
  {
    key: 'academic_years',
    label: 'Academic Years',
    group: 'setup',
    catalogKey: 'academicYears',
    fields: [
      { key: 'name', label: 'Academic Year', type: 'text', required: true, placeholder: 'e.g. 2027–28' },
      { key: 'start_date', label: 'Start Date', type: 'text', defaultValue: '2026-06-01' },
      { key: 'end_date', label: 'End Date', type: 'text', defaultValue: '2027-03-31' },
      { key: 'is_active', label: 'Active Year', type: 'checkbox', defaultValue: true },
    ],
  },
  {
    key: 'classes',
    label: 'Classes',
    group: 'setup',
    catalogKey: 'classes',
    fields: [
      { key: 'level', label: 'Class Number (1–12)', type: 'number', required: true, defaultValue: 4 },
      { key: 'name', label: 'Display Name', type: 'text', required: true, placeholder: 'e.g. Class 6' },
      { key: 'section', label: 'Section', type: 'text', defaultValue: 'A' },
      { key: 'academic_year_id', label: 'Academic Year', type: 'ref', refType: 'academic_year' },
      { key: 'is_active', label: 'Active Class', type: 'checkbox', defaultValue: true },
    ],
  },
  {
    key: 'subjects',
    label: 'Subjects',
    group: 'setup',
    catalogKey: 'subjects',
    fields: [
      { key: 'slug', label: 'Short Key (lowercase)', type: 'text', required: true, placeholder: 'e.g. gk' },
      { key: 'name', label: 'Subject Name', type: 'text', required: true, placeholder: 'e.g. General Knowledge' },
      { key: 'emoji', label: 'Emoji Icon', type: 'text', defaultValue: '📚' },
      { key: 'bg_color', label: 'Pastel BG Color', type: 'text', defaultValue: '#EEF5EC' },
      { key: 'accent_color', label: 'Accent Color', type: 'text', defaultValue: '#139B72' },
      { key: 'is_active', label: 'Active Subject', type: 'checkbox', defaultValue: true },
    ],
  },
];

function safeParseArray(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.map(String);
  if (typeof raw === 'string' && raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch {
      return [];
    }
  }
  return [];
}

function safeParseObject(raw: unknown): Record<string, unknown> {
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) return raw as Record<string, unknown>;
  if (typeof raw === 'string' && raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }
  return {};
}

export function AdminAcademicManager({
  catalog,
  initialEntity = 'chapters',
  onRefresh,
  onFlash,
  onError,
}: AdminAcademicManagerProps) {
  const [selectedEntity, setSelectedEntity] = useState<AcademicEntity>(initialEntity);
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [formState, setFormState] = useState<Record<string, unknown>>({});

  // Friendly structured inputs for Options / Lesson Content / Answer
  const [mcqOpts, setMcqOpts] = useState<string[]>(['', '', '', '']);
  const [mcqCorrectIdx, setMcqCorrectIdx] = useState(0);
  const [lessonStory, setLessonStory] = useState('');
  const [lessonKeyPoints, setLessonKeyPoints] = useState('');
  const [lessonImageUrl, setLessonImageUrl] = useState('');
  const [lessonAudioUrl, setLessonAudioUrl] = useState('');
  const [answerText, setAnswerText] = useState('');
  const [linesText, setLinesText] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setSelectedEntity(initialEntity);
  }, [initialEntity]);

  const activeConfig = useMemo(
    () => ENTITY_CONFIGS.find((c) => c.key === selectedEntity) ?? ENTITY_CONFIGS[0],
    [selectedEntity]
  );

  // Build readable lookup options for every foreign key from the live DB catalog
  const refOptionsMap = useMemo(() => {
    const years = catalog?.academicYears ?? [];
    const classes = catalog?.classes ?? [];
    const subjects = catalog?.subjects ?? [];
    const textbooks = catalog?.textbooks ?? [];
    const chapters = catalog?.chapters ?? [];
    const topics = catalog?.topics ?? [];
    const lessons = catalog?.lessons ?? [];
    const quizzes = catalog?.quizzes ?? [];
    const exams = catalog?.exams ?? [];

    const subjectById = new Map(subjects.map((s) => [String(s.id), s]));
    const classById = new Map(classes.map((c) => [String(c.id), c]));
    const textbookById = new Map(textbooks.map((t) => [String(t.id), t]));
    const chapterById = new Map(chapters.map((c) => [String(c.id), c]));

    const map: Record<RefType, { value: string; label: string }[]> = {
      academic_year: years.map((y) => ({ value: String(y.id), label: String(y.name) })),
      class: classes.map((c) => ({
        value: String(c.id),
        label: `${String(c.name)} ${String(c.section ?? '')}`.trim(),
      })),
      subject: subjects.map((s) => ({
        value: String(s.id),
        label: `${String(s.emoji ?? '📚')} ${String(s.name)}`,
      })),
      textbook: textbooks.map((t) => {
        const sub = subjectById.get(String(t.subject_id));
        const cls = classById.get(String(t.class_id));
        const extra = [sub?.name, cls?.name].filter(Boolean).join(' · ');
        return {
          value: String(t.id),
          label: extra ? `${String(t.title)} (${extra})` : String(t.title),
        };
      }),
      chapter: chapters.map((c) => {
        const tb = textbookById.get(String(c.textbook_id));
        return {
          value: String(c.id),
          label: `Ch ${String(c.chapter_number ?? '')}: ${String(c.title)}${tb ? ` — ${String(tb.title)}` : ''}`,
        };
      }),
      topic: topics.map((t) => {
        const ch = chapterById.get(String(t.chapter_id));
        return {
          value: String(t.id),
          label: `${String(t.title)}${ch ? ` (${String(ch.title)})` : ''}`,
        };
      }),
      lesson: lessons.map((l) => {
        const ch = chapterById.get(String(l.chapter_id));
        return {
          value: String(l.id),
          label: `${String(l.title)}${ch ? ` (${String(ch.title)})` : ''}`,
        };
      }),
      quiz: quizzes.map((q) => {
        const ch = chapterById.get(String(q.chapter_id));
        return {
          value: String(q.id),
          label: `${String(q.title)}${ch ? ` (${String(ch.title)})` : ''}`,
        };
      }),
      exam: exams.map((e) => ({
        value: String(e.id),
        label: `${String(e.title)} (${String(e.term ?? 'Term 1')})`,
      })),
    };

    return { map, textbookById, chapterById, subjectById, classById };
  }, [catalog]);

  const resetForm = (cfg = activeConfig) => {
    const defaults: Record<string, unknown> = {};
    for (const f of cfg.fields) {
      if (f.type === 'ref' && f.refType) {
        defaults[f.key] = f.required ? (refOptionsMap.map[f.refType][0]?.value ?? '') : '';
      } else if (f.type === 'checkbox') {
        defaults[f.key] = Boolean(f.defaultValue);
      } else if (f.type === 'options4' || f.type === 'lesson_content' || f.type === 'answer_text' || f.type === 'lines') {
        defaults[f.key] = '';
      } else {
        defaults[f.key] = f.defaultValue ?? '';
      }
    }
    setFormState(defaults);
    setMcqOpts(['', '', '', '']);
    setMcqCorrectIdx(0);
    setLessonStory('');
    setLessonKeyPoints('');
    setLessonImageUrl('');
    setLessonAudioUrl('');
    setAnswerText('');
    setLinesText('');
    setEditingItemId(null);
  };

  useEffect(() => {
    resetForm(activeConfig);
    setSearchTerm('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedEntity]);

  const handleEdit = (row: Record<string, unknown>) => {
    const next: Record<string, unknown> = {};
    for (const f of activeConfig.fields) {
      const val = row[f.key];
      if (f.type === 'checkbox') {
        next[f.key] = Boolean(val);
      } else if (f.type === 'options4') {
        const opts = safeParseArray(val);
        setMcqOpts([opts[0] ?? '', opts[1] ?? '', opts[2] ?? '', opts[3] ?? '']);
        setMcqCorrectIdx(Number(row.correct_index ?? 0));
      } else if (f.type === 'lesson_content') {
        const obj = safeParseObject(val);
        setLessonStory(String(obj.storyText ?? obj.body ?? ''));
        setLessonKeyPoints(
          Array.isArray(obj.keyPoints) ? obj.keyPoints.map(String).join('\n') : ''
        );
        setLessonImageUrl(String(obj.imageUrl ?? ''));
        setLessonAudioUrl(String(obj.audioUrl ?? ''));
      } else if (f.type === 'answer_text') {
        const obj = safeParseObject(val);
        setAnswerText(String(obj.modelAnswer ?? val ?? ''));
      } else if (f.type === 'lines') {
        setLinesText(safeParseArray(val).join('\n'));
      } else {
        next[f.key] = val ?? '';
      }
    }
    setFormState(next);
    setEditingItemId(String(row.id));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload: Record<string, unknown> = {};
      for (const f of activeConfig.fields) {
        if (f.type === 'options4') {
          const clean = mcqOpts.map((o) => o.trim()).filter(Boolean);
          if (clean.length < 2) {
            onError('Please enter at least 2 answer options.');
            setSaving(false);
            return;
          }
          payload.options_json = JSON.stringify(clean);
          payload.correct_index = Math.min(mcqCorrectIdx, clean.length - 1);
        } else if (f.type === 'lesson_content') {
          payload.content_json = JSON.stringify({
            storyText: lessonStory.trim(),
            keyPoints: lessonKeyPoints
              .split('\n')
              .map((l) => l.trim())
              .filter(Boolean),
            imageUrl: lessonImageUrl.trim() || null,
            audioUrl: lessonAudioUrl.trim() || null,
          });
        } else if (f.type === 'answer_text') {
          payload.answer_json = JSON.stringify({ modelAnswer: answerText.trim() });
        } else if (f.type === 'lines') {
          payload[f.key] = JSON.stringify(
            linesText
              .split('\n')
              .map((l) => l.trim())
              .filter(Boolean)
          );
        } else if (f.type === 'checkbox') {
          payload[f.key] = Boolean(formState[f.key]);
        } else if (f.type === 'number') {
          payload[f.key] = formState[f.key] === '' ? null : Number(formState[f.key]);
        } else {
          payload[f.key] = formState[f.key] === '' ? null : formState[f.key];
        }
      }

      const res = editingItemId
        ? await updateAcademicItem(activeConfig.key, editingItemId, payload)
        : await createAcademicItem(activeConfig.key, payload);

      if (res.error) {
        onError(res.error);
      } else {
        onFlash(
          `${activeConfig.label.replace(/s$/, '')} ${editingItemId ? 'updated' : 'saved'} to database!`
        );
        resetForm();
        onRefresh();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await deleteAcademicItem(activeConfig.key, id);
    if (res.error) onError(res.error);
    else {
      onFlash('Deleted from database.');
      onRefresh();
    }
  };

  const rows = useMemo(() => {
    const list = (catalog?.[activeConfig.catalogKey] ?? []) as Record<string, unknown>[];
    const q = searchTerm.trim().toLowerCase();
    if (!q) return list;
    return list.filter((row) =>
      String(row.title ?? row.name ?? row.edition_label ?? row.prompt ?? row.label ?? '')
        .toLowerCase()
        .includes(q)
    );
  }, [activeConfig.catalogKey, catalog, searchTerm]);

  const missingParent =
    activeConfig.parentNeeded &&
    ((catalog?.[activeConfig.parentNeeded.catalogKey] ?? []).length === 0);

  const renderParentSubtitle = (row: Record<string, unknown>) => {
    if (row.textbook_id) {
      const tb = refOptionsMap.textbookById.get(String(row.textbook_id));
      return `${tb ? String(tb.title) : ''}${row.term ? ` · ${String(row.term)}` : ''}${row.chapter_number ? ` · Ch ${String(row.chapter_number)}` : ''}`;
    }
    if (row.chapter_id) {
      const ch = refOptionsMap.chapterById.get(String(row.chapter_id));
      return ch ? `Chapter: ${String(ch.title)}` : '';
    }
    if (row.subject_id || row.class_id) {
      const sub = row.subject_id ? refOptionsMap.subjectById.get(String(row.subject_id)) : null;
      const cls = row.class_id ? refOptionsMap.classById.get(String(row.class_id)) : null;
      return [sub?.name, cls?.name, row.term].filter(Boolean).join(' · ');
    }
    if (row.slug) return `Key: ${String(row.slug)}`;
    if (row.start_date) return `${String(row.start_date)} → ${String(row.end_date ?? '')}`;
    return `ID: ${String(row.id)}`;
  };

  return (
    <div className="space-y-6">
      {showGroupsBar && null}
      {selectedEntity !== 'chapters' && (
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setSelectedEntity('chapters')}
            className="rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-bold text-[#374151] hover:bg-[#F3F6F8]"
          >
            ← Back to Chapters
          </button>
        </div>
      )}

      {/* Dedicated Easy Chapter Upload Experience vs Standard Academic Form */}
      {selectedEntity === 'chapters' ? (
        <AdminEasyChapterForm
          catalog={catalog}
          onRefresh={onRefresh}
          onFlash={onFlash}
          onError={onError}
        />
      ) : (
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Left: Add / Edit Form */}
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-[#E6EBEE] bg-white p-5 shadow-[0_2px_10px_rgba(17,24,39,0.03)] sm:p-6 xl:col-span-5"
        >
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-[#111827]">
              {activeConfig.group === 'assessments' ? (
                <FileQuestion className="h-4 w-4 text-[#139B72]" />
              ) : activeConfig.group === 'content' ? (
                <Sparkles className="h-4 w-4 text-[#139B72]" />
              ) : (
                <BookOpen className="h-4 w-4 text-[#139B72]" />
              )}
              {editingItemId
                ? `Edit ${activeConfig.label.replace(/s$/, '')}`
                : `Add New ${activeConfig.label.replace(/s$/, '')}`}
            </h2>
            {editingItemId && (
              <button
                type="button"
                onClick={() => resetForm()}
                className="text-xs font-bold text-[#6B7280] hover:text-[#111827]"
              >
                Cancel Edit
              </button>
            )}
          </div>

          {missingParent && activeConfig.parentNeeded && (
            <div className="flex items-start gap-2.5 rounded-xl border border-[#F3D9A4] bg-[#FEF9E6] p-3 text-xs text-[#7A5B14]">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p className="font-bold">
                  Please add a {activeConfig.parentNeeded.label} first.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedEntity(activeConfig.parentNeeded!.entity)}
                  className="mt-1 font-extrabold text-[#139B72] underline"
                >
                  Go to {activeConfig.parentNeeded.label}s →
                </button>
              </div>
            </div>
          )}

          <div className="space-y-3">
            {activeConfig.fields.map((f) => {
              if (f.type === 'checkbox') {
                return (
                  <label
                    key={f.key}
                    className="flex cursor-pointer items-center gap-2.5 rounded-xl bg-[#F7F9FA] px-3.5 py-2.5 text-xs font-bold text-[#374151]"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(formState[f.key])}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, [f.key]: e.target.checked }))
                      }
                      className="h-4 w-4 rounded accent-[#139B72]"
                    />
                    {f.label}
                  </label>
                );
              }

              if (f.type === 'ref' && f.refType) {
                const opts = refOptionsMap.map[f.refType];
                return (
                  <div key={f.key}>
                    <label className="mb-1 block text-[11px] font-bold text-[#4B5563]">
                      {f.label} {f.required && <span className="text-[#C53030]">*</span>}
                    </label>
                    <select
                      required={f.required}
                      value={String(formState[f.key] ?? '')}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, [f.key]: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#DCE3EC] bg-[#FAFCFD] px-3 py-2.5 text-xs font-semibold text-[#111827] focus:border-[#139B72] focus:outline-none"
                    >
                      <option value="">
                        {f.required ? `Select ${f.label}...` : 'None (Optional)'}
                      </option>
                      {opts.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              }

              if (f.type === 'select') {
                return (
                  <div key={f.key}>
                    <label className="mb-1 block text-[11px] font-bold text-[#4B5563]">
                      {f.label}
                    </label>
                    <select
                      value={String(formState[f.key] ?? '')}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, [f.key]: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#DCE3EC] bg-[#FAFCFD] px-3 py-2.5 text-xs font-semibold text-[#111827] focus:border-[#139B72] focus:outline-none"
                    >
                      {f.options?.map((o) => (
                        <option key={o.value} value={o.value}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              }

              if (f.type === 'options4') {
                return (
                  <div key={f.key} className="space-y-2 rounded-xl border border-[#E6EBEE] bg-[#FAFCFD] p-3">
                    <label className="block text-[11px] font-bold text-[#4B5563]">
                      Answer Options &amp; Correct Choice *
                    </label>
                    {['A', 'B', 'C', 'D'].map((ltr, idx) => (
                      <div key={ltr} className="flex items-center gap-2">
                        <input
                          type="radio"
                          name="mcqCorrect"
                          checked={mcqCorrectIdx === idx}
                          onChange={() => setMcqCorrectIdx(idx)}
                          title={`Mark Option ${ltr} as correct`}
                          className="h-4 w-4 accent-[#139B72]"
                        />
                        <span className="w-4 text-xs font-extrabold text-[#6B7280]">{ltr}</span>
                        <input
                          type="text"
                          value={mcqOpts[idx] ?? ''}
                          onChange={(e) => {
                            const copy = [...mcqOpts];
                            copy[idx] = e.target.value;
                            setMcqOpts(copy);
                          }}
                          placeholder={`Option ${ltr}${idx < 2 ? ' (required)' : ' (optional)'}`}
                          className="flex-1 rounded-lg border border-[#DCE3EC] bg-white px-3 py-1.5 text-xs font-semibold focus:border-[#139B72] focus:outline-none"
                        />
                      </div>
                    ))}
                    <p className="text-[10px] font-medium text-[#6B7280]">
                      Select the circle next to the correct answer.
                    </p>
                  </div>
                );
              }

              if (f.type === 'lesson_content') {
                return (
                  <div key={f.key} className="space-y-2.5 rounded-xl border border-[#E6EBEE] bg-[#FAFCFD] p-3">
                    <div>
                      <label className="mb-1 block text-[11px] font-bold text-[#4B5563]">
                        Lesson Story / Reading Text
                      </label>
                      <textarea
                        rows={4}
                        value={lessonStory}
                        onChange={(e) => setLessonStory(e.target.value)}
                        placeholder="Type or paste the chapter / poem text..."
                        className="w-full rounded-lg border border-[#DCE3EC] bg-white px-3 py-2 text-xs font-medium focus:border-[#139B72] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-bold text-[#4B5563]">
                        Key Points (one per line)
                      </label>
                      <textarea
                        rows={2}
                        value={lessonKeyPoints}
                        onChange={(e) => setLessonKeyPoints(e.target.value)}
                        placeholder={'Point 1\nPoint 2'}
                        className="w-full rounded-lg border border-[#DCE3EC] bg-white px-3 py-2 text-xs font-medium focus:border-[#139B72] focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <input
                        type="text"
                        value={lessonImageUrl}
                        onChange={(e) => setLessonImageUrl(e.target.value)}
                        placeholder="Image URL (optional)"
                        className="rounded-lg border border-[#DCE3EC] bg-white px-3 py-1.5 text-xs focus:border-[#139B72] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={lessonAudioUrl}
                        onChange={(e) => setLessonAudioUrl(e.target.value)}
                        placeholder="Audio URL (optional)"
                        className="rounded-lg border border-[#DCE3EC] bg-white px-3 py-1.5 text-xs focus:border-[#139B72] focus:outline-none"
                      />
                    </div>
                  </div>
                );
              }

              if (f.type === 'answer_text') {
                return (
                  <div key={f.key}>
                    <label className="mb-1 block text-[11px] font-bold text-[#4B5563]">
                      {f.label}
                    </label>
                    <textarea
                      rows={2}
                      value={answerText}
                      onChange={(e) => setAnswerText(e.target.value)}
                      placeholder={f.placeholder}
                      className="w-full rounded-xl border border-[#DCE3EC] bg-[#FAFCFD] px-3 py-2 text-xs font-medium focus:border-[#139B72] focus:outline-none"
                    />
                  </div>
                );
              }

              if (f.type === 'lines') {
                return (
                  <div key={f.key}>
                    <label className="mb-1 block text-[11px] font-bold text-[#4B5563]">
                      {f.label}
                    </label>
                    <textarea
                      rows={3}
                      value={linesText}
                      onChange={(e) => setLinesText(e.target.value)}
                      placeholder={f.placeholder}
                      className="w-full rounded-xl border border-[#DCE3EC] bg-[#FAFCFD] px-3 py-2 text-xs font-medium focus:border-[#139B72] focus:outline-none"
                    />
                  </div>
                );
              }

              if (f.type === 'textarea') {
                return (
                  <div key={f.key}>
                    <label className="mb-1 block text-[11px] font-bold text-[#4B5563]">
                      {f.label} {f.required && <span className="text-[#C53030]">*</span>}
                    </label>
                    <textarea
                      rows={3}
                      required={f.required}
                      placeholder={f.placeholder}
                      value={String(formState[f.key] ?? '')}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, [f.key]: e.target.value }))
                      }
                      className="w-full rounded-xl border border-[#DCE3EC] bg-[#FAFCFD] px-3 py-2 text-xs font-semibold focus:border-[#139B72] focus:outline-none"
                    />
                  </div>
                );
              }

              return (
                <div key={f.key}>
                  <label className="mb-1 block text-[11px] font-bold text-[#4B5563]">
                    {f.label} {f.required && <span className="text-[#C53030]">*</span>}
                  </label>
                  <input
                    type={f.type}
                    required={f.required}
                    placeholder={f.placeholder}
                    value={String(formState[f.key] ?? '')}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, [f.key]: e.target.value }))
                    }
                    className="w-full rounded-xl border border-[#DCE3EC] bg-[#FAFCFD] px-3 py-2.5 text-xs font-semibold text-[#111827] focus:border-[#139B72] focus:outline-none"
                  />
                </div>
              );
            })}
          </div>

          <button
            type="submit"
            disabled={saving || Boolean(missingParent)}
            className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#139B72] px-4 py-3 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0F8360] disabled:opacity-50"
          >
            <Plus className="h-4 w-4" />
            {saving
              ? 'Saving...'
              : editingItemId
                ? `Save Changes`
                : `Add ${activeConfig.label.replace(/s$/, '')}`}
          </button>
        </form>

        {/* Right: Existing Records Table / List */}
        <div className="flex flex-col overflow-hidden rounded-2xl border border-[#E6EBEE] bg-white shadow-[0_2px_10px_rgba(17,24,39,0.03)] xl:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF2F5] px-5 py-4">
            <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#111827]">
              <Layers className="h-4 w-4 text-[#139B72]" />
              Saved {activeConfig.label} ({rows.length})
            </h3>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#9CA3AF]" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={`Search ${activeConfig.label.toLowerCase()}...`}
                className="w-52 rounded-xl border border-[#E2E8F0] bg-[#FAFCFD] py-1.5 pr-3 pl-8 text-xs font-medium focus:border-[#139B72] focus:outline-none"
              />
            </div>
          </div>

          {rows.length === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center p-10 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF8F2] text-[#139B72]">
                <BookOpen className="h-6 w-6" />
              </div>
              <p className="mt-3 font-display text-sm font-bold text-[#111827]">
                No {activeConfig.label.toLowerCase()} added yet
              </p>
              <p className="mt-1 max-w-xs text-xs text-[#6B7280]">
                Use the form on the left to add your first{' '}
                {activeConfig.label.replace(/s$/, '').toLowerCase()} directly into the central
                database.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#F1F5F8] overflow-y-auto">
              {rows.map((row) => {
                const title = String(
                  row.title ??
                    row.name ??
                    row.edition_label ??
                    row.prompt ??
                    row.label ??
                    row.id
                );
                const isPublished =
                  row.is_published !== undefined
                    ? Boolean(row.is_published)
                    : row.is_active !== undefined
                      ? Boolean(row.is_active)
                      : row.is_current !== undefined
                        ? Boolean(row.is_current)
                        : null;
                return (
                  <div
                    key={String(row.id)}
                    className="flex items-center justify-between gap-3 px-5 py-3.5 transition hover:bg-[#FAFCFD]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      {row.emoji ? (
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F4F7F9] text-lg">
                          {String(row.emoji)}
                        </span>
                      ) : null}
                      <div className="min-w-0">
                        <p className="truncate text-xs font-extrabold text-[#111827]">
                          {title}
                        </p>
                        <p className="truncate text-[11px] font-medium text-[#6B7280]">
                          {renderParentSubtitle(row)}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {isPublished !== null && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                            isPublished
                              ? 'bg-[#EAF8F2] text-[#0F6E50]'
                              : 'bg-[#F3F4F6] text-[#6B7280]'
                          }`}
                        >
                          {isPublished ? 'Active' : 'Draft'}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => handleEdit(row)}
                        className="rounded-lg bg-[#EAF8F2] px-2.5 py-1 text-[11px] font-bold text-[#0F6E50] hover:bg-[#D5F0E5]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(String(row.id))}
                        className="rounded-lg bg-[#FEF2F2] p-1.5 text-[#C53030] hover:bg-[#FDE2E2]"
                        aria-label="Delete item"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
      )}
    </div>
  );
}
