import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ImagePlus,
  Loader2,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { ClassLevel } from '../config/appConfig';
import { ALL_ACTIVITY_QUESTION_MAPS } from '../data/challengeQuestionPool';
import { PRACTICE_CHAPTERS } from '../data/chapter1Activities';
import { LESSON_CHAPTERS, SUBJECTS } from '../data/syllabusData';
import {
  createEasyChapter,
  deleteAcademicItem,
  extractChapterWithAi,
  fetchAiStatus,
  fetchPublishedChapters,
  hideBuiltinChapter,
  updateEasyChapter,
  uploadChapterImage,
  type AcademicCatalog,
  type ExtractedExamQuestion,
  type ExtractedQuizActivity,
  type ExtractedWordMeaning,
  type PublishedChapterRecord,
} from '../services/apiClient';
import { cropNormalizedBox } from '../utils/cropIllustration';

type TargetModuleKey = 'learn' | 'practice' | 'challenge' | 'exam' | 'ai-tutor';

interface AdminEasyChapterFormProps {
  catalog: AcademicCatalog | null;
  onRefresh: () => void;
  onFlash: (msg: string) => void;
  onError: (msg: string) => void;
}

const TERM_OPTIONS = ['Term 1', 'Term 2', 'Term 3'];
const RIBBON_OPTIONS: { value: string; label: string }[] = [
  { value: '', label: 'None' },
  { value: 'Ribbon 1', label: 'Ribbon 1' },
  { value: 'Ribbon 2', label: 'Ribbon 2' },
  { value: 'Ribbon 3', label: 'Ribbon 3' },
];

const TARGET_AREAS: { key: TargetModuleKey; label: string; color: string; bg: string }[] = [
  { key: 'learn', label: 'Learn', color: '#2F6F4E', bg: '#EAF8F2' },
  { key: 'practice', label: 'Practice', color: '#B45309', bg: '#FEF3C7' },
  { key: 'challenge', label: 'Challenge', color: '#0F766E', bg: '#CCFBF1' },
  { key: 'exam', label: 'Exam', color: '#4338CA', bg: '#E0E7FF' },
  { key: 'ai-tutor', label: 'AI Tutor', color: '#BE185D', bg: '#FCE7F3' },
];

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read image file'));
    reader.readAsDataURL(file);
  });
}

function safeParseJsonArray(raw: unknown): string[] {
  if (Array.isArray(raw)) return raw.map(String);
  if (typeof raw === 'string' && raw.trim()) {
    try {
      const p = JSON.parse(raw);
      return Array.isArray(p) ? p.map(String) : [];
    } catch {
      return [];
    }
  }
  return [];
}

export function AdminEasyChapterForm({
  catalog,
  onRefresh,
  onFlash,
  onError,
}: AdminEasyChapterFormProps) {
  const subjects = useMemo(() => catalog?.subjects ?? [], [catalog]);
  const chapters = useMemo(() => catalog?.chapters ?? [], [catalog]);

  const [aiStatus, setAiStatus] = useState<{ configured: boolean; model: string }>({
    configured: false,
    model: 'gemini-3.5-flash-lite',
  });
  const [publishedMap, setPublishedMap] = useState<Map<string, PublishedChapterRecord>>(
    () => new Map()
  );
  const [hiddenBuiltinIds, setHiddenBuiltinIds] = useState<string[]>([]);
  const [lastSavedSummary, setLastSavedSummary] = useState<{
    title: string;
    hasText: boolean;
    crops: number;
    quizQs: number;
    examQs: number;
    areas: string[];
  } | null>(null);

  const loadPublishedMeta = () => {
    fetchPublishedChapters().then((res) => {
      setPublishedMap(new Map(res.chapters.map((c) => [c.id, c])));
      setHiddenBuiltinIds(res.hiddenBuiltinIds);
    });
  };

  useEffect(() => {
    fetchAiStatus().then(setAiStatus);
    loadPublishedMeta();
  }, [chapters.length]);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingBuiltinId, setEditingBuiltinId] = useState<string | null>(null);
  const [subjectId, setSubjectId] = useState<string>('');
  const [classLevel, setClassLevel] = useState<ClassLevel | ''>('');
  const [chapterNumber, setChapterNumber] = useState<string>('');
  const [term, setTerm] = useState<string>('None');
  const [ribbon, setRibbon] = useState<string>('');
  const [kind, setKind] = useState<'chapter' | 'poem'>('chapter');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [storyText, setStoryText] = useState('');
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [activityImageUrls, setActivityImageUrls] = useState<string[]>([]);
  const [targetModules, setTargetModules] = useState<TargetModuleKey[]>([
    'learn',
    'practice',
    'challenge',
    'exam',
    'ai-tutor',
  ]);
  const [isPublished, setIsPublished] = useState(true);

  // Extracted rich content (populated by AI Extract — editable before publishing)
  const [croppedIllustrations, setCroppedIllustrations] = useState<
    { label: string; url: string }[]
  >([]);
  const [wordMeanings, setWordMeanings] = useState<ExtractedWordMeaning[]>([]);
  const [activities, setActivities] = useState<ExtractedQuizActivity[]>([]);
  const [examQuestions, setExamQuestions] = useState<ExtractedExamQuestion[]>([]);

  const [uploading, setUploading] = useState(false);
  const [uploadingActivity, setUploadingActivity] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterClass, setFilterClass] = useState<string>('all');
  const [filterSubject, setFilterSubject] = useState<string>('all');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const activityFileInputRef = useRef<HTMLInputElement | null>(null);

  const selectedSubject =
    subjects.find((s) => String(s.id) === subjectId) ?? null;

  const subjectById = useMemo(
    () => new Map(subjects.map((s) => [String(s.id), s])),
    [subjects]
  );

  const resetForm = () => {
    setEditingId(null);
    setEditingBuiltinId(null);
    setSubjectId('');
    setClassLevel('');
    setChapterNumber('');
    setTerm('None');
    setRibbon('');
    setKind('chapter');
    setTitle('');
    setSubtitle('');
    setStoryText('');
    setImageUrls([]);
    setActivityImageUrls([]);
    setCroppedIllustrations([]);
    setWordMeanings([]);
    setActivities([]);
    setExamQuestions([]);
    setTargetModules(['learn', 'practice', 'challenge', 'exam', 'ai-tutor']);
    setIsPublished(true);
  };

  const toggleTarget = (key: TargetModuleKey) => {
    setTargetModules((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const handleFilesSelected = async (
    files: FileList | null,
    target: 'chapter' | 'activity' = 'chapter'
  ) => {
    if (!files || files.length === 0) return;
    if (target === 'activity') setUploadingActivity(true);
    else setUploading(true);
    try {
      const uploaded: string[] = [];
      for (const file of Array.from(files)) {
        if (!file.type.startsWith('image/')) {
          onError(`Skipped "${file.name}" — please upload PNG, JPG, or WebP images.`);
          continue;
        }
        const dataUrl = await fileToDataUrl(file);
        const res = await uploadChapterImage({ filename: file.name, dataUrl });
        if (res.error || !res.url) {
          onError(res.error ?? `Failed to upload ${file.name}`);
        } else {
          uploaded.push(res.url);
        }
      }
      if (uploaded.length > 0) {
        if (target === 'activity') {
          setActivityImageUrls((prev) => [...prev, ...uploaded]);
          onFlash(`Uploaded ${uploaded.length} activity image${uploaded.length === 1 ? '' : 's'}!`);
        } else {
          setImageUrls((prev) => [...prev, ...uploaded]);
          onFlash(`Uploaded ${uploaded.length} chapter image${uploaded.length === 1 ? '' : 's'}!`);
        }
      }
    } catch {
      onError('Could not upload image. Please try again.');
    } finally {
      if (target === 'activity') {
        setUploadingActivity(false);
        if (activityFileInputRef.current) activityFileInputRef.current.value = '';
      } else {
        setUploading(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    }
  };

  const handleExtractWithAi = async () => {
    if (imageUrls.length === 0 && activityImageUrls.length === 0) {
      onError('Please upload your chapter or activity images first.');
      return;
    }
    setExtracting(true);
    try {
      const res = await extractChapterWithAi({
        imageUrls,
        activityImageUrls,
        subjectName: String(selectedSubject?.name ?? 'General'),
        classLevel: (classLevel || 4) as ClassLevel,
        chapterNumber: Number(chapterNumber) || 1,
        term: term || 'Term 1',
        ribbon: ribbon || null,
      });
      if (res.error || !res.extracted) {
        onError(res.error ?? 'AI extraction failed.');
        return;
      }

      const ex = res.extracted;
      if (ex.title) setTitle(ex.title);
      if (ex.subtitle) setSubtitle(ex.subtitle);
      if (ex.kind === 'poem' || ex.kind === 'chapter') setKind(ex.kind);
      if (ex.storyText) setStoryText(ex.storyText);
      if (Array.isArray(ex.wordMeanings)) setWordMeanings(ex.wordMeanings);
      if (Array.isArray(ex.activities)) setActivities(ex.activities);
      if (Array.isArray(ex.examQuestions)) setExamQuestions(ex.examQuestions);

      // Automatically crop detected story illustrations in browser canvas & upload them
      const crops: { label: string; url: string }[] = [];
      if (Array.isArray(ex.illustrations)) {
        for (const ill of ex.illustrations.slice(0, 10)) {
          const srcUrl = imageUrls[ill.imageIndex ?? 0];
          if (!srcUrl || !Array.isArray(ill.box)) continue;
          const croppedDataUrl = await cropNormalizedBox(srcUrl, ill.box);
          if (!croppedDataUrl) continue;
          const up = await uploadChapterImage({
            filename: `${ill.label || 'illustration'}.jpg`,
            dataUrl: croppedDataUrl,
          });
          if (up.url) crops.push({ label: ill.label || 'Illustration', url: up.url });
        }
      }
      if (crops.length > 0) setCroppedIllustrations(crops);

      onFlash(
        `AI extracted "${ex.title || 'Chapter'}": ${ex.activities?.length ?? 0} quiz section(s), ${ex.examQuestions?.length ?? 0} exam Qs, ${crops.length} cropped illustration(s). Review below & click Save & Publish!`
      );
    } finally {
      setExtracting(false);
    }
  };

  const moveImage = (idx: number, dir: -1 | 1) => {
    const next = [...imageUrls];
    const target = idx + dir;
    if (target < 0 || target >= next.length) return;
    [next[idx], next[target]] = [next[target], next[idx]];
    setImageUrls(next);
  };

  const removeImage = (idx: number) => {
    setImageUrls((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleEdit = (row: Record<string, unknown>) => {
    setEditingBuiltinId(null);
    setEditingId(String(row.id));
    setSubjectId(String(row.subject_id ?? subjects[0]?.id ?? ''));
    setClassLevel((Number(row.class_level) || 4) as ClassLevel);
    setChapterNumber(String(row.chapter_number ?? 1));
    setTerm(String(row.term ?? 'Term 1'));
    setRibbon(String(row.ribbon ?? ''));
    setKind(row.kind === 'poem' ? 'poem' : 'chapter');
    setTitle(String(row.title ?? ''));
    setSubtitle(String(row.subtitle ?? ''));
    setStoryText(String(row.story_text ?? ''));
    setImageUrls(safeParseJsonArray(row.image_urls_json));
    const parsedTargets = safeParseJsonArray(row.target_modules_json) as TargetModuleKey[];
    setTargetModules(
      parsedTargets.length > 0
        ? parsedTargets
        : ['learn', 'practice', 'challenge', 'exam', 'ai-tutor']
    );
    setIsPublished(Boolean(row.is_published ?? true));
  };

  const handleEditBuiltin = (builtinId: string) => {
    const ch = LESSON_CHAPTERS.find((c) => c.id === builtinId);
    if (!ch) return;
    setEditingId(null);
    setEditingBuiltinId(ch.id);

    const matchedSub = subjects.find((s) => String(s.slug).toLowerCase() === ch.subjectId);
    setSubjectId(String(matchedSub?.id ?? subjects[0]?.id ?? ''));
    setClassLevel((ch.classLevel || 4) as ClassLevel);
    setChapterNumber(String(ch.chapterNumber ?? 1));
    const ribbonMatch = ch.term?.match(/Term\s*([123])/i);
    if (ribbonMatch) {
      setTerm(`Term ${ribbonMatch[1]}`);
      setRibbon(`Ribbon ${ribbonMatch[1]}`);
    } else {
      setTerm('Term 1');
      setRibbon('');
    }
    setKind(ch.kind === 'poem' ? 'poem' : 'chapter');
    setTitle(ch.title);
    setSubtitle(ch.subtitle || '');

    // Collect full readable text
    const parts: string[] = [];
    if (ch.poemContent) {
      for (const stanza of ch.poemContent.stanzas) {
        parts.push(stanza.join('\n'));
      }
    } else if (ch.storyContent) {
      if (ch.storyContent.intro) parts.push(ch.storyContent.intro);
      if (ch.storyContent.paragraphs) parts.push(...ch.storyContent.paragraphs);
      if (ch.storyContent.panels) {
        for (const p of ch.storyContent.panels) parts.push(...p.paragraphs);
      }
      if (ch.extraPages) {
        for (const pg of ch.extraPages) {
          if (pg.paragraphs) parts.push(...pg.paragraphs);
          if (pg.panels) {
            for (const p of pg.panels) parts.push(...p.paragraphs);
          }
        }
      }
    } else if (ch.storyIntro) {
      parts.push(ch.storyIntro);
    }
    setStoryText(parts.filter(Boolean).join('\n\n'));

    // Collect unique illustrations
    const seenImgs = new Set<string>();
    const crops: { label: string; url: string }[] = [];
    const pushImg = (url?: string, label?: string) => {
      if (!url || seenImgs.has(url)) return;
      seenImgs.add(url);
      crops.push({ label: label || ch.title, url });
    };
    pushImg(ch.storyContent?.imageUrl, ch.storyContent?.imageAlt);
    ch.storyContent?.panels?.forEach((p) => pushImg(p.imageUrl, p.imageAlt));
    pushImg(ch.poemContent?.imageUrl, ch.poemContent?.imageAlt);
    pushImg(ch.poemContent?.secondaryImageUrl, ch.poemContent?.secondaryImageAlt);
    ch.extraPages?.forEach((pg) => {
      pushImg(pg.imageUrl, pg.imageAlt);
      pg.panels?.forEach((p) => pushImg(p.imageUrl, p.imageAlt));
    });
    setImageUrls(crops.map((c) => c.url));
    setCroppedIllustrations(crops);
    setActivityImageUrls([]);

    // Word meanings
    const meanings =
      ch.wordMeanings ??
      ch.poemContent?.inlineNotes ??
      ch.storyContent?.inlineNotes ??
      [];
    setWordMeanings(meanings.map((m) => ({ term: m.term, meaning: m.meaning })));

    // Convert MCQ practice activities
    const practice = PRACTICE_CHAPTERS.find((p) => p.id === ch.id);
    const convertedActs: ExtractedQuizActivity[] = (practice?.activities ?? [])
      .filter((a) => a.type === 'mcq' && (ALL_ACTIVITY_QUESTION_MAPS[a.id]?.length ?? 0) > 0)
      .map((a) => ({
        badge: a.badge,
        title: a.title,
        subtitle: a.subtitle,
        questions: (ALL_ACTIVITY_QUESTION_MAPS[a.id] ?? []).map((q) => ({
          prompt: q.prompt,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation || '',
          xp: q.xp ?? 15,
        })),
      }));
    setActivities(convertedActs);
    setExamQuestions([]);

    const targets: TargetModuleKey[] = ['learn'];
    if (convertedActs.length > 0) targets.push('practice', 'challenge');
    targets.push('exam', 'ai-tutor');
    setTargetModules(targets);
    setIsPublished(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteBuiltin = async (builtinId: string, builtinTitle: string) => {
    if (!window.confirm(`Delete "${builtinTitle}" from the app?`)) return;
    const res = await hideBuiltinChapter(builtinId);
    if (res.error) {
      onError(res.error);
    } else {
      setHiddenBuiltinIds(res.hiddenBuiltinIds ?? [...hiddenBuiltinIds, builtinId]);
      onFlash(`Deleted "${builtinTitle}".`);
      onRefresh();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!classLevel) {
      onError('Please select a class.');
      return;
    }
    const effectiveSubjectId = subjectId;
    if (!effectiveSubjectId) {
      onError('Please select a subject.');
      return;
    }
    if (!chapterNumber.trim()) {
      onError('Please enter a chapter number.');
      return;
    }
    if (targetModules.length === 0) {
      onError('Please check at least one area (Learn, Practice, Challenge, Exam, or AI Tutor).');
      return;
    }

    setSaving(true);
    try {
      let finalTitle = title.trim();
      let finalSubtitle = subtitle.trim();
      let finalKind: 'chapter' | 'poem' = kind || 'chapter';
      let finalStoryText = storyText.trim();
      let finalCrops = [...croppedIllustrations];
      let finalMeanings = [...wordMeanings];
      let finalActivities = [...activities];
      let finalExamQuestions = [...examQuestions];

      // Auto-run Gemini Vision extraction on Save if key is connected and user skipped clicking "Extract with AI"
      if (
        !editingId &&
        !editingBuiltinId &&
        aiStatus.configured &&
        (imageUrls.length > 0 || activityImageUrls.length > 0) &&
        !finalStoryText &&
        finalActivities.length === 0
      ) {
        onFlash('Auto-extracting text, cropping illustrations & building quizzes with AI...');
        setExtracting(true);
        try {
          const aiRes = await extractChapterWithAi({
            imageUrls,
            activityImageUrls,
            subjectName: String(selectedSubject?.name ?? 'General'),
            classLevel,
            chapterNumber: Number(chapterNumber) || 1,
            term,
            ribbon: ribbon || null,
          });
          if (aiRes.error || !aiRes.extracted) {
            onError(aiRes.error ?? 'Auto-extraction failed. Please click Extract with AI and try again.');
            return;
          }
          const ex = aiRes.extracted;
          if (!finalTitle && ex.title) finalTitle = ex.title;
          if (!finalSubtitle && ex.subtitle) finalSubtitle = ex.subtitle;
          if (ex.kind === 'poem' || ex.kind === 'chapter') finalKind = ex.kind;
          if (ex.storyText) finalStoryText = ex.storyText;
          if (Array.isArray(ex.wordMeanings)) finalMeanings = ex.wordMeanings;
          if (Array.isArray(ex.activities)) finalActivities = ex.activities;
          if (Array.isArray(ex.examQuestions)) finalExamQuestions = ex.examQuestions;

          if (Array.isArray(ex.illustrations) && finalCrops.length === 0) {
            const newCrops: { label: string; url: string }[] = [];
            for (const ill of ex.illustrations.slice(0, 10)) {
              const srcUrl = imageUrls[ill.imageIndex ?? 0];
              if (!srcUrl || !Array.isArray(ill.box)) continue;
              const croppedDataUrl = await cropNormalizedBox(srcUrl, ill.box);
              if (!croppedDataUrl) continue;
              const up = await uploadChapterImage({
                filename: `${ill.label || 'illustration'}.jpg`,
                dataUrl: croppedDataUrl,
              });
              if (up.url) newCrops.push({ label: ill.label || 'Illustration', url: up.url });
            }
            finalCrops = newCrops;
          }
        } finally {
          setExtracting(false);
        }
      }

      const finalAutoTitle = (() => {
        if (finalTitle) return finalTitle;
        if (imageUrls[0]) {
          const fileName = imageUrls[0].split('/').pop() ?? '';
          const cleaned = fileName
            .replace(/\.[^.]+$/, '')
            .replace(/^\d+-[a-f0-9]+-/, '')
            .replace(/[-_]+/g, ' ')
            .trim();
          if (cleaned) return cleaned.replace(/\b\w/g, (c) => c.toUpperCase());
        }
        return `Chapter ${chapterNumber || '1'}`;
      })();

      const payload = {
        ...(editingBuiltinId ? { id: editingBuiltinId } : {}),
        subjectId: effectiveSubjectId,
        classLevel: (classLevel || 4) as ClassLevel,
        chapterNumber: Number(chapterNumber) || 1,
        term: term || 'Term 1',
        ribbon: ribbon || null,
        kind: finalKind,
        title: finalAutoTitle,
        subtitle: finalSubtitle,
        emoji: '',
        storyText: finalStoryText,
        imageUrls,
        croppedIllustrations: finalCrops,
        wordMeanings: finalMeanings,
        activities: finalActivities,
        examQuestions: finalExamQuestions,
        targetModules,
        isPublished,
      };
      const res = editingId
        ? await updateEasyChapter(editingId, payload)
        : await createEasyChapter(payload);

      if (res.error) {
        onError(res.error);
      } else {
        const totalQs = finalActivities.reduce((s, a) => s + (a.questions?.length ?? 0), 0);
        setLastSavedSummary({
          title: finalAutoTitle,
          hasText: Boolean(finalStoryText),
          crops: finalCrops.length,
          quizQs: totalQs,
          examQs: finalExamQuestions.length,
          areas: targetModules.map(
            (k) => TARGET_AREAS.find((a) => a.key === k)?.label ?? k
          ),
        });
        onFlash(
          editingId || editingBuiltinId
            ? `Updated "${finalAutoTitle}"!`
            : `Published Ch ${chapterNumber} "${finalAutoTitle}" — READY in app!`
        );
        resetForm();
        loadPublishedMeta();
        onRefresh();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const res = await deleteAcademicItem('chapters', id);
    if (res.error) onError(res.error);
    else {
      onFlash('Chapter deleted.');
      onRefresh();
    }
  };

  type UnifiedChapterCard = {
    key: string;
    source: 'db' | 'builtin';
    builtinId?: string;
    dbRow?: Record<string, unknown>;
    title: string;
    chapterLabel: string;
    subjectSlug: string;
    subjectName: string;
    classLevel: number;
    termLabel: string | null;
    ribbonLabel: string | null;
    thumbUrl?: string;
    emoji?: string;
    isPublishedRow: boolean;
    isFullyReady: boolean;
    isLatest?: boolean;
    metricsText: string;
    targets: TargetModuleKey[];
  };

  const allChapterCards = useMemo<UnifiedChapterCard[]>(() => {
    const sortedDbRows = [...chapters].sort((a, b) => {
      const ca = String(a.created_at ?? '');
      const cb = String(b.created_at ?? '');
      if (ca !== cb) return cb.localeCompare(ca);
      return String(b.id ?? '').localeCompare(String(a.id ?? ''));
    });
    const latestDbId = sortedDbRows.length > 0 ? String(sortedDbRows[0].id) : null;

    const dbCards: UnifiedChapterCard[] = sortedDbRows.map((row) => {
      const id = String(row.id);
      const pub = publishedMap.get(id);
      const imgs = safeParseJsonArray(row.image_urls_json);
      const targets = safeParseJsonArray(row.target_modules_json) as TargetModuleKey[];
      const sub = row.subject_id ? subjectById.get(String(row.subject_id)) : null;
      const isPublishedRow = Boolean(row.is_published ?? true);
      const hasText = Boolean(String(row.story_text ?? '').trim());
      const cropsCount = pub?.croppedIllustrations?.length ?? 0;
      const quizCount = pub?.activities?.length ?? 0;
      const quizQsCount = (pub?.activities ?? []).reduce(
        (s, a) => s + (a.questions?.length ?? 0),
        0
      );
      const examQsCount = pub?.examQuestions?.length ?? 0;
      return {
        key: `db-${id}`,
        source: 'db',
        dbRow: row,
        title: String(row.title ?? 'Untitled'),
        chapterLabel:
          row.kind === 'poem' ? 'Poem' : `Ch ${String(row.chapter_number ?? 1)}`,
        subjectSlug: String(sub?.slug ?? '').toLowerCase(),
        subjectName: sub ? String(sub.name) : 'Subject',
        classLevel: Number(row.class_level ?? 4),
        termLabel: row.term ? String(row.term) : null,
        ribbonLabel: row.ribbon ? String(row.ribbon) : null,
        thumbUrl: pub?.croppedIllustrations?.[0]?.url ?? imgs[0],
        isPublishedRow,
        isFullyReady: isPublishedRow && (hasText || cropsCount > 0 || quizQsCount > 0),
        isLatest: id === latestDbId,
        metricsText: `${hasText ? 'Text ✓' : 'Text —'} · ${cropsCount} crop${cropsCount === 1 ? '' : 's'} · ${quizCount} quiz (${quizQsCount} Qs) · ${examQsCount} exam Qs`,
        targets,
      };
    });

    const dbIdSet = new Set(sortedDbRows.map((r) => String(r.id)));
    const hiddenSet = new Set(hiddenBuiltinIds);

    const builtInCards: UnifiedChapterCard[] = LESSON_CHAPTERS.filter(
      (ch) => !dbIdSet.has(ch.id) && !hiddenSet.has(ch.id)
    ).map((ch) => {
      const sub = SUBJECTS.find((s) => s.id === ch.subjectId);
      const practice = PRACTICE_CHAPTERS.find((p) => p.id === ch.id);
      const quizCount = practice?.activities.length ?? 0;
      const quizQsCount = (practice?.activities ?? []).reduce(
        (sum, act) =>
          act.type === 'mcq'
            ? sum + (ALL_ACTIVITY_QUESTION_MAPS[act.id]?.length ?? 0)
            : sum,
        0
      );
      const thumbUrl =
        ch.storyContent?.panels?.[0]?.imageUrl ||
        ch.storyContent?.imageUrl ||
        ch.poemContent?.imageUrl ||
        ch.extraPages?.[0]?.imageUrl;
      const targets: TargetModuleKey[] = ['learn'];
      if (quizCount > 0) targets.push('practice');
      if (quizQsCount > 0) targets.push('challenge');
      targets.push('exam', 'ai-tutor');
      const meaningCount = ch.wordMeanings?.length ?? 0;
      return {
        key: `builtin-${ch.id}`,
        source: 'builtin',
        builtinId: ch.id,
        title: ch.title,
        chapterLabel: ch.kind === 'poem' ? 'Poem' : `Ch ${ch.chapterNumber}`,
        subjectSlug: ch.subjectId,
        subjectName: sub?.name ?? ch.subjectId,
        classLevel: ch.classLevel,
        termLabel: ch.term ? ch.term.replace('Ribbon ', '') : null,
        ribbonLabel: null,
        thumbUrl,
        emoji: ch.illustrationEmoji,
        isPublishedRow: true,
        isFullyReady: true,
        metricsText: `Text ✓${quizCount > 0 ? ` · ${quizCount} quiz (${quizQsCount} Qs)` : ''}${meaningCount > 0 ? ` · ${meaningCount} meanings` : ''}`,
        targets,
      };
    });

    return [...dbCards, ...builtInCards];
  }, [chapters, publishedMap, subjectById, hiddenBuiltinIds]);

  const filteredChapters = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return allChapterCards.filter((card) => {
      if (filterClass !== 'all' && String(card.classLevel) !== filterClass) return false;
      if (filterSubject !== 'all' && card.subjectSlug !== filterSubject) return false;
      if (!q) return true;
      return (
        card.title.toLowerCase().includes(q) ||
        card.subjectName.toLowerCase().includes(q) ||
        card.chapterLabel.toLowerCase().includes(q) ||
        (card.termLabel ?? '').toLowerCase().includes(q) ||
        (card.ribbonLabel ?? '').toLowerCase().includes(q)
      );
    });
  }, [allChapterCards, searchTerm, filterClass, filterSubject]);

  const totalExtractedQs = activities.reduce(
    (sum, a) => sum + (a.questions?.length ?? 0),
    0
  );

  return (
    <div className="space-y-4">
      {/* ROW 1: Add New Chapter (Left: Image Uploads · Right: Form Fields) */}
      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-2xl border border-[#E6EBEE] bg-white p-4 shadow-[0_2px_10px_rgba(17,24,39,0.03)]"
      >
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-[#111827]">
              <BookOpen className="h-5 w-5 text-[#139B72]" />
              {editingId || editingBuiltinId ? 'Edit Chapter' : 'Add New Chapter'}
            </h2>
            <p className="mt-0.5 text-xs text-[#6B7280]">
              Upload chapter &amp; activity images, then extract text, crops &amp; quizzes automatically.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {!aiStatus.configured && !editingId && !editingBuiltinId ? (
              <span className="rounded-full bg-[#FEF9E6] px-2.5 py-1 text-[10px] font-extrabold text-[#8A6116]">
                Add GEMINI_API_KEY in backend/.env
              </span>
            ) : (editingId || editingBuiltinId || classLevel || selectedSubject || title.trim()) ? (
              <span className="max-w-full truncate rounded-full bg-[#EAF8F2] px-3 py-1 text-[11px] font-extrabold text-[#0F6E50]">
                {[
                  kind || chapterNumber || title.trim()
                    ? `${kind === 'poem' ? 'Poem' : `Ch ${chapterNumber || '1'}`}${title.trim() ? ` · ${title.trim()}` : ''}`
                    : '',
                  selectedSubject?.slug === 'malayalam'
                    ? 'Malayalam (മലയാളം)'
                    : selectedSubject?.slug === 'hindi'
                      ? 'Hindi (हिन्दी)'
                      : selectedSubject?.name
                        ? String(selectedSubject.name)
                        : '',
                ]
                  .filter(Boolean)
                  .join(', ')}
                {classLevel
                  ? `${kind || chapterNumber || title.trim() || selectedSubject ? ' · ' : ''}Class ${classLevel}`
                  : ''}
              </span>
            ) : null}
            {(editingId || editingBuiltinId) && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1 rounded-full border border-[#DCE3EC] bg-white px-3 py-1 text-[11px] font-bold text-[#4B5563] transition hover:bg-[#F3F6F8] hover:text-[#111827]"
              >
                <X className="h-3.5 w-3.5" />
                Cancel
              </button>
            )}
          </div>
        </div>

        {/* Two-column body: Left = image uploads, Right = chapter fields */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT COLUMN: Image Upload Boxes & Previews */}
          <div className="space-y-4 lg:col-span-5">
        {/* Two Separate Upload Boxes: 1) Chapter Pages  2) Activity Pages */}
        <div className="space-y-3">
          <div className="space-y-4">
            {/* Box 1: Chapter Pages */}
            <div className="space-y-2">
              <label className="block text-xs font-extrabold text-[#111827]">
                1. Chapter Pages (Reading)
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                multiple
                onChange={(e) => handleFilesSelected(e.target.files, 'chapter')}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploading}
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed border-[#B9E3D3] bg-[#F5FBF8] px-3 py-5 text-center transition hover:border-[#139B72] hover:bg-[#EAF8F2]"
              >
                {uploading ? (
                  <Loader2 className="h-5 w-5 animate-spin text-[#139B72]" />
                ) : (
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#139B72] shadow-sm">
                    <ImagePlus className="h-4 w-4" />
                  </span>
                )}
                <p className="text-[11.5px] font-extrabold text-[#0F6E50]">
                  {uploading ? 'Uploading...' : 'Upload Chapter Images'}
                </p>
                <p className="text-[10px] text-[#5B776D]">
                  Story, poem &amp; illustrations ({imageUrls.length})
                </p>
              </button>
            </div>

            {/* Box 2: Activity / Exercise Pages */}
            <div className="space-y-2">
              <label className="block text-xs font-extrabold text-[#111827]">
                2. Chapter Activities (Exercises)
              </label>
              <input
                ref={activityFileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp"
                multiple
                onChange={(e) => handleFilesSelected(e.target.files, 'activity')}
                className="hidden"
              />
              <button
                type="button"
                disabled={uploadingActivity}
                onClick={() => activityFileInputRef.current?.click()}
                className="flex w-full flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed border-[#F3D9A4] bg-[#FFFCF2] px-3 py-5 text-center transition hover:border-[#D97706] hover:bg-[#FEF6DE]"
              >
                {uploadingActivity ? (
                  <Loader2 className="h-5 w-5 animate-spin text-[#B45309]" />
                ) : (
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#B45309] shadow-sm">
                    <Upload className="h-4 w-4" />
                  </span>
                )}
                <p className="text-[11.5px] font-extrabold text-[#92400E]">
                  {uploadingActivity ? 'Uploading...' : 'Upload Activity Images'}
                </p>
                <p className="text-[10px] text-[#8A6D3B]">
                  MCQs, blanks &amp; Q&amp;A ({activityImageUrls.length})
                </p>
              </button>
            </div>
          </div>

          {/* Chapter Image Previews */}
          {imageUrls.length > 0 && (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {imageUrls.map((url, idx) => (
                <div
                  key={`${url}-${idx}`}
                  className="group relative overflow-hidden rounded-xl border border-[#B9E3D3] bg-[#FAFCFD]"
                >
                  <img
                    src={url}
                    alt={`Chapter Page ${idx + 1}`}
                    className="h-24 w-full object-cover"
                  />
                  <span className="absolute top-1.5 left-1.5 rounded-full bg-[#139B72] px-2 py-0.5 text-[10px] font-extrabold text-white">
                    Ch P{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    aria-label="Remove image"
                    className="absolute top-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#C53030] text-white shadow"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                  <div className="flex items-center justify-between border-t border-[#EEF2F5] bg-white px-2 py-1">
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveImage(idx, -1)}
                      className="rounded p-0.5 text-[#4B5563] hover:bg-[#F3F6F8] disabled:opacity-30"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <span className="text-[10px] font-bold text-[#6B7280]">Order</span>
                    <button
                      type="button"
                      disabled={idx === imageUrls.length - 1}
                      onClick={() => moveImage(idx, 1)}
                      className="rounded p-0.5 text-[#4B5563] hover:bg-[#F3F6F8] disabled:opacity-30"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Activity Image Previews */}
          {activityImageUrls.length > 0 && (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {activityImageUrls.map((url, idx) => (
                <div
                  key={`act-${url}-${idx}`}
                  className="group relative overflow-hidden rounded-xl border border-[#F3D9A4] bg-[#FFFCF2]"
                >
                  <img
                    src={url}
                    alt={`Activity Page ${idx + 1}`}
                    className="h-24 w-full object-cover"
                  />
                  <span className="absolute top-1.5 left-1.5 rounded-full bg-[#B45309] px-2 py-0.5 text-[10px] font-extrabold text-white">
                    Act P{idx + 1}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setActivityImageUrls((prev) => prev.filter((_, i) => i !== idx))
                    }
                    aria-label="Remove activity image"
                    className="absolute top-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#C53030] text-white shadow"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {(imageUrls.length > 0 || activityImageUrls.length > 0) && (
            <button
              type="button"
              disabled={extracting || !aiStatus.configured}
              onClick={handleExtractWithAi}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#111827] px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#1F2937] disabled:cursor-not-allowed disabled:opacity-45"
            >
              {extracting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Sparkles className="h-4 w-4 text-[#34D399]" />
              )}
              {extracting
                ? 'Reading chapter & activity pages, cropping & building quizzes...'
                : aiStatus.configured
                  ? 'Extract with AI (Chapter Text, Crops & Activity Quizzes)'
                  : 'AI Extract locked — add GEMINI_API_KEY to backend/.env'}
            </button>
          )}
        </div>
          </div>

          {/* RIGHT COLUMN: Other Form Fields */}
          <div className="space-y-4 lg:col-span-7">
        {/* 1. Class * (small) & 2. Select Subject * (wide) in 1 row */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
          <div className="sm:col-span-4">
            <label className="mb-1.5 block text-xs font-extrabold text-[#111827]">
              Class *
            </label>
            <select
              required
              value={classLevel}
              onChange={(e) =>
                setClassLevel(e.target.value ? (Number(e.target.value) as ClassLevel) : '')
              }
              className="w-full rounded-xl border border-[#DCE3EC] bg-[#FAFCFD] px-3.5 py-2.5 text-sm font-bold text-[#111827] focus:border-[#139B72] focus:outline-none"
            >
              <option value="">Select class...</option>
              {[1, 2, 3, 4, 5].map((lvl) => (
                <option key={lvl} value={lvl}>
                  Class {lvl}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-8">
            <label className="mb-1.5 block text-xs font-extrabold text-[#111827]">
              Select Subject *
            </label>
            <select
              required
              value={subjectId}
              onChange={(e) => {
                const id = e.target.value;
                setSubjectId(id);
                const sub = subjects.find((s) => String(s.id) === id);
                if (sub && sub.slug !== 'english' && ribbon.startsWith('Ribbon')) {
                  setRibbon('');
                }
              }}
              className="w-full rounded-xl border border-[#DCE3EC] bg-[#FAFCFD] px-3.5 py-2.5 text-sm font-bold text-[#111827] focus:border-[#139B72] focus:outline-none"
            >
              <option value="">Select subject...</option>
              {subjects.map((sub) => (
                <option key={String(sub.id)} value={String(sub.id)}>
                  {String(sub.name)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 3. Chapter, Type, Select Term & Under Ribbon in 1 row */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1.5 block text-xs font-extrabold text-[#111827]">
              Chapter
            </label>
            <input
              type="text"
              inputMode="decimal"
              required
              value={chapterNumber}
              onChange={(e) => setChapterNumber(e.target.value)}
              placeholder="Enter chapter number 1,2,3.."
              className="w-full rounded-xl border border-[#DCE3EC] bg-[#FAFCFD] px-3.5 py-2.5 text-sm font-bold text-[#111827] focus:border-[#139B72] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-extrabold text-[#111827]">
              Type
            </label>
            <select
              value={kind}
              onChange={(e) => setKind(e.target.value === 'poem' ? 'poem' : 'chapter')}
              className="w-full rounded-xl border border-[#DCE3EC] bg-[#FAFCFD] px-3.5 py-2.5 text-sm font-bold text-[#111827] focus:border-[#139B72] focus:outline-none"
            >
              <option value="chapter">Chapter</option>
              <option value="poem">Poem</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-extrabold text-[#111827]">
              Select Term
            </label>
            <select
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              className="w-full rounded-xl border border-[#DCE3EC] bg-[#FAFCFD] px-3.5 py-2.5 text-sm font-bold text-[#111827] focus:border-[#139B72] focus:outline-none"
            >
              <option value="None">None</option>
              {TERM_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-extrabold text-[#111827]">
              Under Ribbon (if any)
            </label>
            <select
              value={ribbon}
              onChange={(e) => setRibbon(e.target.value)}
              className="w-full rounded-xl border border-[#DCE3EC] bg-[#FAFCFD] px-3.5 py-2.5 text-sm font-bold text-[#111827] focus:border-[#139B72] focus:outline-none"
            >
              {RIBBON_OPTIONS.map((r) => (
                <option key={r.label} value={r.value}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 6. Chapter Title (optional) & Short Subtitle (optional) */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-extrabold text-[#111827]">
              Chapter Title (optional)
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Auto-filled from image if left blank"
              className="w-full rounded-xl border border-[#DCE3EC] bg-[#FAFCFD] px-3.5 py-2.5 text-xs font-semibold text-[#111827] focus:border-[#139B72] focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-extrabold text-[#111827]">
              Short Subtitle (optional)
            </label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="Optional subtitle"
              className="w-full rounded-xl border border-[#DCE3EC] bg-[#FAFCFD] px-3.5 py-2.5 text-xs font-semibold text-[#111827] focus:border-[#139B72] focus:outline-none"
            />
          </div>
        </div>

        {/* 7. Target Areas Checkboxes (exact existing style) */}
        <div>
          <label className="mb-2 block text-xs font-extrabold text-[#111827]">
            Where should this chapter appear?
          </label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {TARGET_AREAS.map((area) => {
              const checked = targetModules.includes(area.key);
              return (
                <button
                  key={area.key}
                  type="button"
                  onClick={() => toggleTarget(area.key)}
                  style={{
                    backgroundColor: checked ? area.bg : '#FAFCFD',
                    borderColor: checked ? area.color : '#E2E8F0',
                    color: checked ? area.color : '#6B7280',
                  }}
                  className="flex items-center justify-center gap-1.5 rounded-xl border-2 px-2.5 py-2.5 text-xs font-extrabold transition"
                >
                  <span
                    style={{
                      backgroundColor: checked ? area.color : '#FFFFFF',
                      borderColor: checked ? area.color : '#CBD5E1',
                    }}
                    className="flex h-4 w-4 shrink-0 items-center justify-center rounded border text-white"
                  >
                    {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  <span>{area.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 8. Optional Story / Reading Text */}
        <div>
          <label className="mb-1 block text-xs font-extrabold text-[#111827]">
            Chapter Text / Reading Content (auto-filled by AI Extract)
          </label>
          <textarea
            rows={4}
            value={storyText}
            onChange={(e) => setStoryText(e.target.value)}
            placeholder="Paste chapter paragraphs here or click Extract with AI above..."
            className="w-full rounded-xl border border-[#DCE3EC] bg-[#FAFCFD] px-3.5 py-2.5 text-xs font-medium text-[#111827] focus:border-[#139B72] focus:outline-none"
          />
        </div>
          </div>
        </div>

        {/* Extracted AI Content Preview & Edit Panel */}
        {(croppedIllustrations.length > 0 ||
          wordMeanings.length > 0 ||
          activities.length > 0 ||
          examQuestions.length > 0) && (
          <div className="space-y-3 rounded-2xl border border-[#B9E3D3] bg-[#F5FBF8] p-4">
            <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#0F6E50]">
              <Sparkles className="h-4 w-4" /> Extracted Content Ready to Publish
            </p>

            {croppedIllustrations.length > 0 && (
              <div>
                <p className="mb-1.5 text-[11px] font-bold text-[#374151]">
                  Cropped Illustrations ({croppedIllustrations.length})
                </p>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {croppedIllustrations.map((ill, idx) => (
                    <div
                      key={`${ill.url}-${idx}`}
                      className="relative w-24 shrink-0 overflow-hidden rounded-lg border border-[#DCE3EC] bg-white"
                    >
                      <img src={ill.url} alt={ill.label} className="h-20 w-full object-cover" />
                      <p className="truncate px-1 py-0.5 text-[9px] font-bold text-[#4B5563]">
                        {ill.label}
                      </p>
                      <button
                        type="button"
                        onClick={() =>
                          setCroppedIllustrations((prev) => prev.filter((_, i) => i !== idx))
                        }
                        className="absolute top-1 right-1 rounded-full bg-[#C53030] p-0.5 text-white"
                      >
                        <X className="h-2.5 w-2.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {wordMeanings.length > 0 && (
              <p className="text-[11px] font-bold text-[#374151]">
                Word Meanings: <span className="text-[#0F6E50]">{wordMeanings.length} extracted</span>
              </p>
            )}

            {activities.length > 0 && (
              <div className="space-y-2">
                <p className="text-[11px] font-bold text-[#374151]">
                  Interactive Quiz Activities ({activities.length} sections · {totalExtractedQs} MCQs)
                </p>
                {activities.map((act, aIdx) => (
                  <div
                    key={aIdx}
                    className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-xs"
                  >
                    <span className="font-bold text-[#111827]">
                      {act.badge}. {act.title} ({act.questions.length} Qs)
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setActivities((prev) => prev.filter((_, i) => i !== aIdx))
                      }
                      className="text-[#C53030]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {examQuestions.length > 0 && (
              <p className="text-[11px] font-bold text-[#374151]">
                Written Exam Questions:{' '}
                <span className="text-[#0F6E50]">{examQuestions.length} ready for Exam tab</span>
              </p>
            )}
          </div>
        )}

        {!aiStatus.configured && (
          <div className="rounded-xl border border-[#F3D9A4] bg-[#FEF9E6] px-4 py-3 text-xs leading-relaxed text-[#7A5B14]">
            <p className="font-extrabold">Why won&apos;t this auto-split text &amp; images yet?</p>
            <p className="mt-0.5">
              No <strong>Gemini API key</strong> is saved yet. If you click{' '}
              <strong>Save &amp; Publish</strong> right now, the app saves the raw page photo.
              To auto-extract text, crop illustrations &amp; build quizzes automatically, open{' '}
              <strong>Admin → Settings</strong> and paste your free <code>GEMINI_API_KEY</code> once.
            </p>
          </div>
        )}

        {lastSavedSummary && (
          <div className="rounded-2xl border border-[#B9E3D3] bg-[#EAF8F2] p-4 text-xs text-[#0F6E50]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-extrabold">
                  ✓ &ldquo;{lastSavedSummary.title}&rdquo; is READY &amp; LIVE in the app!
                </p>
                <p className="mt-1 text-[11px] font-semibold">
                  Text: {lastSavedSummary.hasText ? 'Ready ✓' : 'None'} · Crops:{' '}
                  {lastSavedSummary.crops} · Quiz MCQs: {lastSavedSummary.quizQs} · Exam Qs:{' '}
                  {lastSavedSummary.examQs}
                </p>
                <p className="mt-0.5 text-[11px]">
                  Live in: <strong>{lastSavedSummary.areas.join(', ')}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLastSavedSummary(null)}
                className="text-[#0F6E50]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EEF2F5] pt-4">
          <label className="flex cursor-pointer items-center gap-2 text-xs font-bold text-[#374151]">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="h-4 w-4 rounded accent-[#139B72]"
            />
            Publish immediately
          </label>

          <div className="flex items-center gap-2">
            {(editingId || editingBuiltinId) && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-full border border-[#DCE3EC] bg-white px-5 py-3 text-xs font-extrabold text-[#4B5563] transition hover:bg-[#F3F6F8] hover:text-[#111827]"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              disabled={saving || uploading || uploadingActivity || extracting}
              className="inline-flex items-center gap-2 rounded-full bg-[#139B72] px-6 py-3 text-xs font-extrabold text-white shadow-[0_6px_16px_rgba(19,155,114,0.25)] transition hover:bg-[#0F8360] disabled:opacity-50"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
              {editingId || editingBuiltinId ? 'Save Chapter Changes' : 'Save & Publish Chapter'}
            </button>
          </div>
        </div>
      </form>

      {/* ROW 2: All Chapters List (DB Uploads + Built-in Syllabus) */}
      <div className="flex flex-col overflow-hidden rounded-2xl border border-[#E6EBEE] bg-white shadow-[0_2px_10px_rgba(17,24,39,0.03)]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EEF2F5] px-5 py-4">
          <h3 className="flex items-center gap-2 font-display text-sm font-extrabold text-[#111827]">
            <Upload className="h-4 w-4 text-[#139B72]" />
            All Chapters ({filteredChapters.length})
          </h3>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={filterClass}
              onChange={(e) => setFilterClass(e.target.value)}
              aria-label="Filter by class"
              className="rounded-xl border border-[#E2E8F0] bg-[#FAFCFD] px-2.5 py-1.5 text-xs font-bold text-[#374151] focus:border-[#139B72] focus:outline-none"
            >
              <option value="all">All Classes</option>
              {[1, 2, 3, 4, 5].map((lvl) => (
                <option key={lvl} value={String(lvl)}>
                  Class {lvl}
                </option>
              ))}
            </select>
            <select
              value={filterSubject}
              onChange={(e) => setFilterSubject(e.target.value)}
              aria-label="Filter by subject"
              className="rounded-xl border border-[#E2E8F0] bg-[#FAFCFD] px-2.5 py-1.5 text-xs font-bold text-[#374151] focus:border-[#139B72] focus:outline-none"
            >
              <option value="all">All Subjects</option>
              <option value="english">English</option>
              <option value="hindi">Hindi</option>
              <option value="malayalam">Malayalam</option>
              <option value="evs">EVS</option>
            </select>
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-[#9CA3AF]" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search chapters..."
                className="w-44 rounded-xl border border-[#E2E8F0] bg-[#FAFCFD] py-1.5 pr-3 pl-8 text-xs font-medium focus:border-[#139B72] focus:outline-none sm:w-48"
              />
            </div>
          </div>
        </div>

        {filteredChapters.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-10 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF8F2] text-[#139B72]">
              <ImagePlus className="h-6 w-6" />
            </div>
            <p className="mt-3 font-display text-sm font-bold text-[#111827]">
              No matching chapters found
            </p>
            <p className="mt-1 max-w-xs text-xs text-[#6B7280]">
              Try changing the class/subject filter or search text above.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 p-4 sm:p-5 lg:grid-cols-2">
            {filteredChapters.map((card) => (
              <div
                key={card.key}
                className={`flex items-start justify-between gap-3 rounded-2xl border p-4 transition ${
                  card.isLatest
                    ? 'border-[#8DD3B8] bg-[#EFFBF5] shadow-[0_3px_12px_rgba(19,155,114,0.10)] hover:bg-[#E7F8F0]'
                    : 'border-[#EEF2F5] bg-white hover:border-[#D3E3F0] hover:bg-[#FAFCFD]'
                }`}
              >
                <div className="flex min-w-0 items-start gap-3">
                  {card.thumbUrl ? (
                    <img
                      src={card.thumbUrl}
                      alt={card.title}
                      className="h-14 w-12 shrink-0 rounded-xl border border-[#E6EBEE] object-cover"
                    />
                  ) : (
                    <span className="flex h-14 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F4F7F9] text-xl text-[#139B72]">
                      {card.emoji || <BookOpen className="h-5 w-5" />}
                    </span>
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <p className="truncate text-sm font-extrabold text-[#111827]">
                        {card.chapterLabel} · {card.title}
                      </p>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[9.5px] font-extrabold uppercase ${
                          !card.isPublishedRow
                            ? 'bg-[#F3F4F6] text-[#6B7280]'
                            : card.isFullyReady
                              ? 'bg-[#EAF8F2] text-[#0F6E50]'
                              : 'bg-[#FEF9E6] text-[#8A6116]'
                        }`}
                      >
                        {!card.isPublishedRow
                          ? 'Draft'
                          : card.isFullyReady
                            ? '✓ Ready · Live'
                            : 'Raw Photo Only'}
                      </span>
                      {card.isLatest && (
                        <span className="rounded-full bg-[#139B72] px-2 py-0.5 text-[9.5px] font-extrabold uppercase text-white">
                          Latest
                        </span>
                      )}
                      {card.source === 'builtin' && (
                        <span className="rounded-full bg-[#EEF2FF] px-2 py-0.5 text-[9.5px] font-extrabold uppercase text-[#4338CA]">
                          Built-in
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-[11px] font-semibold text-[#6B7280]">
                      {[
                        card.subjectName,
                        `Class ${card.classLevel}`,
                        card.termLabel,
                        card.ribbonLabel,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                    <p className="mt-1 text-[10.5px] font-bold text-[#4B5563]">
                      {card.metricsText}
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {card.targets.map((t) => {
                        const meta = TARGET_AREAS.find((a) => a.key === t);
                        if (!meta) return null;
                        return (
                          <span
                            key={t}
                            style={{ backgroundColor: meta.bg, color: meta.color }}
                            className="rounded-full px-2 py-0.5 text-[9.5px] font-extrabold"
                          >
                            {meta.label}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-1.5">
                  {card.source === 'db' && card.dbRow ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleEdit(card.dbRow!)}
                        className="rounded-lg bg-[#EAF8F2] px-2.5 py-1 text-[11px] font-bold text-[#0F6E50]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(String(card.dbRow!.id))}
                        className="rounded-lg bg-[#FEF2F2] p-1.5 text-[#C53030]"
                        aria-label="Delete chapter"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </>
                  ) : card.builtinId ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleEditBuiltin(card.builtinId!)}
                        className="rounded-lg bg-[#EAF8F2] px-2.5 py-1 text-[11px] font-bold text-[#0F6E50]"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteBuiltin(card.builtinId!, card.title)}
                        className="rounded-lg bg-[#FEF2F2] p-1.5 text-[#C53030]"
                        aria-label="Delete chapter"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
