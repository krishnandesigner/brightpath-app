import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Bell,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  FileCheck2,
  LogOut,
  Play,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BADGES, LESSON_CHAPTERS, SUBJECTS } from '../data/syllabusData';
import {
  fetchParentStudents,
  type AuthUser,
  type DashboardPayload,
  type NotificationItem,
  type PublishedChapterRecord,
} from '../services/apiClient';
import type { StudentState } from '../types/domain';

interface ProgressViewProps {
  student: StudentState;
  currentUser: AuthUser;
  dbChapters?: PublishedChapterRecord[];
  notifications: NotificationItem[];
  onMarkNotificationRead: (id: string) => void;
  onOpenAdmin?: () => void;
  onOpenLesson?: (chapterId: string) => void;
  onBack: () => void;
  onReplaySplash: () => void;
  onLogout: () => void;
}

export function ProgressView({
  student,
  currentUser,
  dbChapters = [],
  notifications,
  onMarkNotificationRead,
  onOpenAdmin,
  onOpenLesson,
  onBack,
  onReplaySplash,
  onLogout,
}: ProgressViewProps) {
  const [viewMode, setViewMode] = useState<'student' | 'parent'>(
    currentUser.role === 'parent' ? 'parent' : 'student'
  );
  const [activeCard, setActiveCard] = useState<'activities' | 'exams' | 'lessons'>('activities');
  const [linkedStudents, setLinkedStudents] = useState<DashboardPayload[]>([]);

  useEffect(() => {
    if (viewMode === 'parent' && ['parent', 'admin', 'super_admin'].includes(currentUser.role)) {
      fetchParentStudents().then((res) => setLinkedStudents(res.students));
    }
  }, [currentUser.role, viewMode]);

  const sortedHistory = [...student.quizHistory].sort((a, b) =>
    String(b.date ?? '').localeCompare(String(a.date ?? ''))
  );
  const activityHistory = sortedHistory.filter((h) => h.resultType !== 'exam');
  const examHistory = sortedHistory.filter((h) => h.resultType === 'exam');
  const activitiesCount = activityHistory.length;
  const examsCount = examHistory.length;

  const visibleHistory =
    activeCard === 'exams' ? examHistory : activityHistory;

  const completedLessons = student.completedChapterIds.map((chId) => {
    const dbMatch = dbChapters.find((c) => c.id === chId);
    if (dbMatch) {
      return {
        id: chId,
        subjectId: dbMatch.subjectSlug,
        title: dbMatch.title,
        label: dbMatch.kind === 'poem' ? 'Poem' : `Ch ${dbMatch.chapterNumber}`,
        term: dbMatch.ribbon || (dbMatch.term && dbMatch.term !== 'None' ? dbMatch.term : undefined),
        emoji: dbMatch.emoji || undefined,
      };
    }
    const builtIn = LESSON_CHAPTERS.find((c) => c.id === chId);
    if (builtIn) {
      return {
        id: chId,
        subjectId: builtIn.subjectId,
        title: builtIn.title,
        label: builtIn.kind === 'poem' ? 'Poem' : `Ch ${builtIn.chapterNumber}`,
        term: builtIn.term,
        emoji: builtIn.illustrationEmoji,
      };
    }
    return {
      id: chId,
      subjectId: 'english' as const,
      title: chId,
      label: 'Lesson',
      term: undefined,
      emoji: undefined,
    };
  });

  const liveBadges = BADGES.map((b) => ({
    ...b,
    unlocked:
      b.id === 'b1'
        ? student.completedChapterIds.length >= 1
        : b.id === 'b2'
          ? student.quizHistory.length >= 1
          : b.id === 'b4'
            ? student.challengesWon >= 1
            : b.unlocked,
  }));

  const level = Math.max(1, Math.floor(student.points / 150) + 1);
  const xpIntoLevel = student.points % 150;
  const levelPct = Math.min(100, Math.round((xpIntoLevel / 150) * 100));
  const levelTitle =
    level >= 10
      ? 'Galaxy Champion'
      : level >= 6
        ? 'Super Scholar'
        : level >= 3
          ? 'Star Explorer'
          : 'Rising Learner';

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pt-safe pb-32 sm:px-6 md:pt-6 animate-fade-up">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2 py-2.5">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to dashboard"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#53587A] shadow-[0_4px_12px_rgba(92,66,214,0.12)] ring-1 ring-[#EAE4FF] transition hover:bg-[#F3EEFF] active:scale-95"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="font-display text-xl font-extrabold text-[#1F2242]">
              My Profile
            </h1>
            <p className="text-[11px] font-bold text-[#6F52F5]">
              {currentUser.role.replace('_', ' ').toUpperCase()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1 rounded-full bg-[#EDE6FF] px-3 py-1.5 text-[11px] font-extrabold text-[#5D3FE0] ring-1 ring-[#D9CCFF] transition hover:bg-[#E2D6FF]"
            >
              <ShieldCheck className="h-3.5 w-3.5" /> Admin
            </button>
          )}
          <button
            type="button"
            onClick={onReplaySplash}
            className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[11px] font-extrabold text-[#53587A] ring-1 ring-[#E8E2FC] shadow-sm transition hover:bg-[#F3EEFF]"
            title="Replay the app loading screen"
          >
            <Play className="h-3 w-3 text-[#6F52F5]" /> Splash
          </button>
        </div>
      </div>

      {/* Vibrant Hero Profile Banner */}
      <div className="bp-hero-gradient relative mt-1 overflow-hidden rounded-[32px] p-5 text-white shadow-[0_16px_36px_rgba(103,75,232,0.28)] sm:p-6">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-8 h-36 w-36 rounded-full bg-white/12"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 left-8 h-24 w-24 rounded-full bg-white/10"
        />

        <div className="relative flex flex-wrap items-center gap-4">
          <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white text-4xl shadow-[0_8px_22px_rgba(52,32,140,0.3)] ring-4 ring-white/35 animate-float-gentle">
            {currentUser.avatarEmoji}
            <span className="absolute -right-1 -bottom-1 flex h-7 w-7 items-center justify-center rounded-full bg-[#FFE45E] text-[11px] font-extrabold text-[#5B3E00] ring-2 ring-white shadow-sm">
              L{level}
            </span>
          </div>

          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-white backdrop-blur-sm">
              ⭐ {levelTitle}
            </span>
            <h2 className="mt-1 truncate font-display text-xl font-extrabold leading-tight sm:text-2xl">
              {currentUser.fullName}
            </h2>
            <p className="truncate text-xs font-semibold text-white/85">
              {currentUser.email}
              {currentUser.role === 'student'
                ? ` · Class ${currentUser.classLevel} ICSE`
                : ''}
            </p>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="relative inline-flex shrink-0 items-center gap-1 rounded-full bg-white px-3.5 py-2 text-[11px] font-extrabold text-[#E04352] shadow-[0_4px_12px_rgba(31,34,66,0.18)] transition hover:scale-105 active:scale-95"
          >
            <LogOut className="h-3.5 w-3.5" /> Log Out
          </button>
        </div>

        {/* Active Level XP Progress Bar */}
        <div className="relative mt-4 rounded-2xl bg-white/15 p-3 backdrop-blur-sm">
          <div className="mb-1.5 flex items-center justify-between text-[11px] font-extrabold">
            <span className="flex items-center gap-1.5">
              <span>🚀</span> Level {level} Progress
            </span>
            <span className="rounded-full bg-[#FFE45E] px-2 py-0.5 text-[10px] text-[#5B3E00]">
              {xpIntoLevel} / 150 XP
            </span>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-white/25 p-0.5">
            <div
              style={{ width: `${Math.max(levelPct, student.points > 0 ? 8 : 0)}%` }}
              className="h-full rounded-full bg-gradient-to-r from-[#FFE45E] via-[#FFB74D] to-[#FF8A65] transition-all duration-700 shadow-sm"
            />
          </div>
          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[11px] font-extrabold">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5">
              🔥 {student.streak} day streak
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5">
              🏆 {student.challengesWon} {student.challengesWon === 1 ? 'win' : 'wins'}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5">
              🎖️ {liveBadges.filter((b) => b.unlocked).length}/{liveBadges.length} badges
            </span>
          </div>
        </div>
      </div>

      {/* Notifications */}
      {notifications.length > 0 && (
        <div className="mt-4 rounded-[26px] border-2 border-[#E5DCFF] bg-white p-4 shadow-[0_6px_20px_rgba(92,66,214,0.06)]">
          <div className="mb-2.5 flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EDE6FF] text-[#6341D4]">
              <Bell className="h-4 w-4" />
            </span>
            <h2 className="font-display text-sm font-extrabold text-[#1F2242]">
              Notifications
            </h2>
          </div>
          <div className="space-y-2">
            {notifications.slice(0, 5).map((n) => (
              <div
                key={n.id}
                onClick={() => !n.is_read && onMarkNotificationRead(n.id)}
                className={`cursor-pointer rounded-2xl px-3.5 py-2.5 text-xs transition ${
                  n.is_read
                    ? 'bg-[#F8F6FF] text-[#6E7391]'
                    : 'border border-[#D5C6FF] bg-[#F1ECFF] font-bold text-[#1F2242]'
                }`}
              >
                <p className="font-extrabold">{n.title}</p>
                <p className="mt-0.5 text-[11px]">{n.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Student / Parent Toggle */}
      <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-full border border-[#E5DCFF] bg-white p-1.5 shadow-[0_4px_14px_rgba(92,66,214,0.07)]">
        <button
          type="button"
          onClick={() => setViewMode('student')}
          className={`rounded-full py-2.5 font-display text-xs font-extrabold transition ${
            viewMode === 'student'
              ? 'bp-hero-gradient text-white shadow-[0_4px_12px_rgba(111,82,245,0.3)]'
              : 'text-[#6E7391] hover:bg-[#F5F2FF]'
          }`}
        >
          ⭐ My Progress
        </button>
        <button
          type="button"
          onClick={() => setViewMode('parent')}
          className={`inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 font-display text-xs font-extrabold transition ${
            viewMode === 'parent'
              ? 'bp-hero-gradient text-white shadow-[0_4px_12px_rgba(111,82,245,0.3)]'
              : 'text-[#6E7391] hover:bg-[#F5F2FF]'
          }`}
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          Parent Insights
        </button>
      </div>

      {/* Top KPI Cards — XP Points is display-only; click Activities, Exams, or Lessons Done */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-[24px] border-2 border-[#B9E5FF] bg-[#DFF4FF] p-3.5 text-center shadow-[0_6px_16px_rgba(14,120,168,0.1)]">
          <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0E78A8] shadow-sm">
            <Sparkles className="h-4 w-4" />
          </span>
          <p className="mt-1.5 font-display text-2xl font-extrabold text-[#0B5A7E]">
            {student.points}
          </p>
          <p className="text-[10px] font-extrabold uppercase tracking-wide text-[#0E78A8]">
            XP Points
          </p>
        </div>

        <button
          type="button"
          onClick={() => setActiveCard('activities')}
          className={`rounded-[24px] border-2 border-[#FFD3AC] bg-[#FFECDB] p-3.5 text-center shadow-[0_6px_16px_rgba(212,95,26,0.1)] transition hover:-translate-y-1 active:scale-[0.97] ${
            activeCard === 'activities' ? 'ring-3 ring-[#F97A2B] ring-offset-2' : ''
          }`}
        >
          <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#D45F1A] shadow-sm">
            <ClipboardList className="h-4 w-4" />
          </span>
          <p className="mt-1.5 font-display text-2xl font-extrabold text-[#9A3E0A]">
            {activitiesCount}
          </p>
          <p className="text-[10px] font-extrabold uppercase tracking-wide text-[#D45F1A]">
            Activities
          </p>
        </button>

        <button
          type="button"
          onClick={() => setActiveCard('exams')}
          className={`rounded-[24px] border-2 border-[#D5C6FF] bg-[#EDE6FF] p-3.5 text-center shadow-[0_6px_16px_rgba(99,65,212,0.1)] transition hover:-translate-y-1 active:scale-[0.97] ${
            activeCard === 'exams' ? 'ring-3 ring-[#6F52F5] ring-offset-2' : ''
          }`}
        >
          <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#6341D4] shadow-sm">
            <FileCheck2 className="h-4 w-4" />
          </span>
          <p className="mt-1.5 font-display text-2xl font-extrabold text-[#40239B]">
            {examsCount}
          </p>
          <p className="text-[10px] font-extrabold uppercase tracking-wide text-[#6341D4]">
            Exams
          </p>
        </button>

        <button
          type="button"
          onClick={() => setActiveCard('lessons')}
          className={`rounded-[24px] border-2 border-[#B8EBD0] bg-[#DEF7E9] p-3.5 text-center shadow-[0_6px_16px_rgba(30,130,76,0.1)] transition hover:-translate-y-1 active:scale-[0.97] ${
            activeCard === 'lessons' ? 'ring-3 ring-[#2EAD63] ring-offset-2' : ''
          }`}
        >
          <span className="mx-auto flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1E824C] shadow-sm">
            <CheckCircle2 className="h-4 w-4" />
          </span>
          <p className="mt-1.5 font-display text-2xl font-extrabold text-[#145B35]">
            {student.completedChapterIds.length}
          </p>
          <p className="text-[10px] font-extrabold uppercase tracking-wide text-[#1E824C]">
            Lessons Done
          </p>
        </button>
      </div>

      {/* Filtered Detail List for Selected Card */}
      <div className="mt-4 rounded-[28px] border-2 border-[#ECE6FF] bg-white p-5 shadow-[0_10px_28px_rgba(92,66,214,0.07)]">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-base font-extrabold text-[#1F2937]">
              {activeCard === 'activities'
                ? 'Completed Activities'
                : activeCard === 'exams'
                  ? 'Completed Exams'
                  : activeCard === 'lessons'
                    ? 'Lessons Done'
                    : 'Activity, Exam & Points History'}
            </h2>
            <p className="text-xs text-[#6B7280]">
              {activeCard === 'activities'
                ? 'Every quiz & challenge you completed and marks scored'
                : activeCard === 'exams'
                  ? 'Every exam paper you submitted and marks scored'
                  : activeCard === 'lessons'
                    ? 'Chapters where you viewed all pages'
                    : 'Tap any card above to filter Activities, Exams, or Lessons Done'}
            </p>
          </div>
          <span className="rounded-full bg-[#EEF5EC] px-2.5 py-1 text-[11px] font-bold text-[#5B8E44]">
            {activeCard === 'lessons'
              ? `${completedLessons.length} done`
              : `${visibleHistory.length} record${visibleHistory.length === 1 ? '' : 's'}`}
          </span>
        </div>

        {activeCard === 'lessons' ? (
          completedLessons.length === 0 ? (
            <div className="mt-3 rounded-2xl border border-dashed border-[#DCE3EC] bg-[#FAFBFD] p-6 text-center">
              <p className="font-display text-sm font-bold text-[#374151]">
                No completed lessons yet
              </p>
              <p className="mt-1 text-xs text-[#6B7280]">
                Open a chapter in Learn and read through all its pages to mark it Done.
              </p>
            </div>
          ) : (
            <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {completedLessons.map((ch) => {
                const subj = SUBJECTS.find((s) => s.id === ch.subjectId);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => onOpenLesson?.(ch.id)}
                    className="group flex items-center gap-4 rounded-[22px] border border-[#EEF2F6] bg-white p-4 text-left shadow-[0_3px_14px_rgba(31,41,55,0.03)] transition hover:-translate-y-0.5 hover:border-[#D3E3F0] hover:shadow-[0_10px_24px_rgba(31,41,55,0.06)] active:scale-[0.99]"
                  >
                    <div
                      style={{ backgroundColor: subj?.bgColor ?? '#EEF5EC' }}
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl transition-transform group-hover:scale-105"
                    >
                      {ch.emoji ?? subj?.emoji ?? '📘'}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span
                          style={{ color: subj?.accentColor ?? '#4E8A6E' }}
                          className="text-[11px] font-extrabold uppercase tracking-wide"
                        >
                          {subj?.shortName ?? ch.subjectId} · {ch.label}
                        </span>
                        {ch.term && (
                          <span className="rounded-full bg-[#EEF6F1] px-2 py-0.5 text-[10px] font-bold text-[#4E8A6E]">
                            {ch.term}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-[#EEF5EC] px-2 py-0.5 text-[10px] font-bold text-[#5B8E44]">
                          <CheckCircle2 className="h-3 w-3" /> Done
                        </span>
                      </div>
                      <h3 className="mt-1 truncate font-display text-[15px] font-extrabold text-[#1F2937]">
                        {ch.title}
                      </h3>
                    </div>

                    <ChevronRight className="h-5 w-5 shrink-0 text-[#CBD5E1] transition-transform group-hover:translate-x-0.5 group-hover:text-[#3B7FA6]" />
                  </button>
                );
              })}
            </div>
          )
        ) : visibleHistory.length === 0 ? (
          <div className="mt-3 rounded-2xl border border-dashed border-[#DCE3EC] bg-[#FAFBFD] p-6 text-center">
            <p className="font-display text-sm font-bold text-[#374151]">
              {activeCard === 'exams'
                ? 'No exams completed yet'
                : activeCard === 'activities'
                  ? 'No activities completed yet'
                  : 'No completed activities or exams yet'}
            </p>
            <p className="mt-1 text-xs text-[#6B7280]">
              {activeCard === 'exams'
                ? 'Submit a paper in Exam and your marks & XP will appear here.'
                : 'Complete a Practice quiz, Challenge, or Exam and your marks & XP points will appear here.'}
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-5">
            {(() => {
              const groups: {
                key: string;
                context: string;
                chapterTitle: string;
                items: typeof visibleHistory;
              }[] = [];
              const groupMap = new Map<string, (typeof groups)[number]>();
              for (const item of visibleHistory) {
                const subj = SUBJECTS.find((s) => s.id === item.subjectId);
                const context =
                  item.details?.chapterContext ||
                  `${(subj?.shortName ?? item.subjectId).toUpperCase()} · ${
                    item.resultType === 'exam'
                      ? 'EXAM'
                      : item.resultType === 'challenge'
                        ? 'CHALLENGE'
                        : 'PRACTICE'
                  }`;
                const chapterTitle =
                  item.details?.chapterTitle ||
                  (item.resultType === 'exam'
                    ? 'Completed Exams'
                    : item.resultType === 'challenge'
                      ? 'Completed Challenges'
                      : `${subj?.shortName ?? item.subjectId} Activities`);
                const key = `${context}::${chapterTitle}`;
                let grp = groupMap.get(key);
                if (!grp) {
                  grp = { key, context, chapterTitle, items: [] };
                  groupMap.set(key, grp);
                  groups.push(grp);
                }
                grp.items.push(item);
              }
              const pastelPalette = [
                { bg: '#EEF5EC', accent: '#4E8A6E' },
                { bg: '#FDF9E7', accent: '#9A7420' },
                { bg: '#FDF1E8', accent: '#B8662E' },
                { bg: '#EFF6F6', accent: '#3D7E7F' },
                { bg: '#F2F0FC', accent: '#5D55A6' },
                { bg: '#EEF4FA', accent: '#3B7FA6' },
              ];
              return groups.map((grp) => (
                <div key={grp.key}>
                  <div className="mb-2.5">
                    <p className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#4E8A6E]">
                      {grp.context}
                    </p>
                    <h3 className="font-display text-base font-extrabold text-[#1F2937]">
                      {grp.chapterTitle}
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 md:grid-cols-3">
                    {grp.items.map((item, idx) => {
                      const subj = SUBJECTS.find((s) => s.id === item.subjectId);
                      const fallbackPal = pastelPalette[idx % pastelPalette.length];
                      const bg = item.details?.bgColor || fallbackPal.bg;
                      const accent = item.details?.accentColor || fallbackPal.accent;
                      const badge =
                        item.details?.activityBadge ||
                        (item.resultType === 'exam'
                          ? 'EXAM'
                          : item.resultType === 'challenge'
                            ? 'DUEL'
                            : 'QUIZ');
                      const title =
                        item.details?.activityTitle ||
                        (item.resultType === 'exam'
                          ? 'Exam Paper'
                          : item.resultType === 'challenge'
                            ? 'Challenge Duel'
                            : `${subj?.shortName ?? item.subjectId} Quiz`);
                      const subtitle =
                        item.details?.activitySubtitle ||
                        (item.date
                          ? new Date(item.date).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })
                          : '');
                      const emoji = item.details?.emoji || subj?.emoji || '📘';
                      const pct =
                        item.total > 0 ? Math.round((item.score / item.total) * 100) : 0;
                      const dateLabel = item.date
                        ? new Date(item.date).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                          })
                        : '';
                      return (
                        <div
                          key={item.id}
                          style={{ backgroundColor: bg }}
                          className="flex h-full flex-col justify-between rounded-2xl border border-black/[0.04] p-3.5"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <span
                                style={{ color: accent }}
                                className="rounded-full bg-white/90 px-2 py-0.5 text-[9.5px] font-extrabold uppercase"
                              >
                                {badge}
                              </span>
                              <span className="text-lg leading-none">{emoji}</span>
                            </div>
                            <p
                              style={{ color: accent }}
                              className="mt-2 line-clamp-2 font-display text-[13.5px] font-extrabold leading-snug"
                            >
                              {title}
                            </p>
                            {subtitle && (
                              <p className="mt-0.5 line-clamp-1 text-[10.5px] font-medium text-[#5B6472]">
                                {subtitle}
                              </p>
                            )}
                          </div>
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5">
                            <span className="rounded-full bg-white/95 px-2 py-0.5 text-[10.5px] font-extrabold text-[#1F2937]">
                              {item.score}/{item.total} ({pct}%)
                            </span>
                            <span className="rounded-full bg-[#EAF8F2] px-2 py-0.5 text-[10.5px] font-extrabold text-[#0F6E50]">
                              +{item.xpEarned ?? 0} XP
                            </span>
                          </div>
                          {item.details?.activitySubtitle && dateLabel && (
                            <p className="mt-1.5 text-[9.5px] font-semibold text-[#6B7280]">
                              {dateLabel}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ));
            })()}
          </div>
        )}
      </div>

      {/* Subject Mastery */}
      <div className="mt-4 rounded-[28px] border-2 border-[#ECE6FF] bg-white p-5 shadow-[0_10px_28px_rgba(92,66,214,0.07)]">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-base font-extrabold text-[#1F2242]">
            Subject Mastery
          </h2>
          <span className="rounded-full bg-[#EDE6FF] px-2.5 py-0.5 text-[10.5px] font-extrabold text-[#6341D4]">
            Class {student.classLevel} ICSE
          </span>
        </div>
        <div className="mt-4 space-y-3.5">
          {SUBJECTS.map((subj) => {
            const pct = student.subjectMastery[subj.id];
            return (
              <div key={subj.id}>
                <div className="mb-1.5 flex items-center justify-between text-xs font-extrabold">
                  <span className="flex items-center gap-2 text-[#1F2242]">
                    <span
                      style={{ backgroundColor: subj.bgColor }}
                      className="flex h-8 w-8 items-center justify-center rounded-xl text-base shadow-sm"
                    >
                      {subj.emoji}
                    </span>
                    {subj.name}
                  </span>
                  <span
                    style={{ backgroundColor: subj.bgColor, color: subj.accentColor }}
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-extrabold"
                  >
                    {pct}%
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-[#F1ECFA] p-0.5">
                  <div
                    style={{ width: `${pct}%`, backgroundColor: subj.accentColor }}
                    className="h-full rounded-full transition-all duration-700"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {viewMode === 'parent' ? (
        <div className="mt-4 rounded-[28px] border-2 border-[#B9E5FF] bg-[#EFF9FF] p-5 shadow-[0_8px_22px_rgba(14,120,168,0.08)]">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0E78A8] shadow-sm">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <h2 className="font-display text-base font-extrabold text-[#1F2242]">
              Parent Insights
            </h2>
          </div>
          {linkedStudents.length > 0 ? (
            <div className="mt-3 space-y-2.5">
              {linkedStudents.map((ls) => (
                <div key={ls.user.id} className="rounded-2xl bg-white p-3.5 text-xs shadow-sm">
                  <p className="font-display text-sm font-extrabold text-[#1F2242]">
                    {ls.user.avatarEmoji} {ls.user.fullName} · Class {ls.user.classLevel} ICSE
                  </p>
                  <p className="mt-1 text-[#53587A]">
                    Completed <strong>{ls.completedChapterIds.length}</strong> lessons ·{' '}
                    <strong>{ls.user.points} XP</strong> ·{' '}
                    <strong>{ls.quizHistory.length}</strong> quiz/exam records ·{' '}
                    <strong>{ls.user.challengesWon}</strong> challenge wins.
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-xs leading-relaxed text-[#53587A]">
              All progress, XP, quiz results, and challenge records are stored securely in the
              central database. Ask the Admin to link a Parent account to a student under{' '}
              <strong>Admin Dashboard → Users</strong>.
            </p>
          )}
        </div>
      ) : (
        <div className="mt-4 rounded-[28px] border-2 border-[#FFE58A] bg-gradient-to-br from-[#FFFDF2] to-[#FFF6D6] p-5 shadow-[0_10px_28px_rgba(245,180,0,0.12)]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#D48A00] shadow-sm">
                <Award className="h-5 w-5" />
              </span>
              <h2 className="font-display text-base font-extrabold text-[#1F2242]">
                Earned Badges
              </h2>
            </div>
            <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#B57A05] shadow-sm">
              {liveBadges.filter((b) => b.unlocked).length}/{liveBadges.length} unlocked
            </span>
          </div>
          <div className="mt-3.5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {liveBadges.map((badge) => (
              <div
                key={badge.id}
                style={{ backgroundColor: badge.unlocked ? '#FFFFFF' : '#F4F1FA' }}
                className={`rounded-2xl border-2 p-3.5 text-center transition ${
                  badge.unlocked
                    ? 'border-[#FFE082] shadow-[0_6px_16px_rgba(245,180,0,0.16)] hover:-translate-y-0.5'
                    : 'border-dashed border-[#DDD6EF] opacity-65 grayscale'
                }`}
              >
                <div
                  style={{ backgroundColor: badge.unlocked ? badge.bgColor : '#ECE7F6' }}
                  className="mx-auto flex h-12 w-12 items-center justify-center rounded-full text-2xl shadow-inner"
                >
                  {badge.emoji}
                </div>
                <p className="mt-2 font-display text-xs font-extrabold text-[#1F2242]">
                  {badge.title}
                </p>
                <p className="mt-0.5 text-[10px] font-semibold text-[#6E7391]">
                  {badge.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
