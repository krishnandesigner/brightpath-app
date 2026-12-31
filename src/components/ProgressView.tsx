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

  return (
    <div className="mx-auto w-full max-w-3xl px-5 pt-safe pb-28 sm:px-6 md:pt-8 animate-fade-up">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 py-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to dashboard"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7FA] text-[#374151] hover:bg-[#E8EEF5]"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="font-display text-xl font-extrabold text-[#1F2937]">
              My Profile
            </h1>
            <p className="text-xs font-medium text-[#6B7280]">
              {currentUser.fullName} · {currentUser.role.replace('_', ' ').toUpperCase()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1 rounded-full bg-[#E9F3FA] px-3 py-1.5 text-[11px] font-bold text-[#3B7FA6] hover:bg-[#DCEBF6]"
            >
              <ShieldCheck className="h-3.5 w-3.5" /> Admin
            </button>
          )}
          <button
            type="button"
            onClick={onReplaySplash}
            className="inline-flex items-center gap-1 rounded-full bg-[#F5F7FA] px-3 py-1.5 text-[11px] font-bold text-[#4B5563] hover:bg-[#E8EEF5]"
            title="Replay the app loading screen"
          >
            <Play className="h-3 w-3" /> Splash
          </button>
        </div>
      </div>

      {/* Logged-in User Profile Card */}
      <div className="mt-2 flex items-center gap-3.5 rounded-[22px] border border-[#EEF2F6] bg-white p-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E9F3FA] text-3xl">
          {currentUser.avatarEmoji}
        </div>
        <div className="min-w-0 flex-1">
          <h2 className="truncate font-display text-base font-extrabold text-[#1F2937]">
            {currentUser.fullName}
          </h2>
          <p className="truncate text-xs font-medium text-[#6B7280]">
            {currentUser.email}
            {currentUser.role === 'student'
              ? ` · Class ${currentUser.classLevel} ICSE · ${student.challengesWon} wins`
              : ''}
          </p>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-1 rounded-full bg-[#FEF2F2] px-3 py-1.5 text-[11px] font-extrabold text-[#D44F47] hover:bg-[#FDE4E4]"
        >
          <LogOut className="h-3 w-3" /> Log Out
        </button>
      </div>

      {/* Notifications */}
      {notifications.length > 0 && (
        <div className="mt-3 rounded-[22px] border border-[#EEF2F6] bg-white p-4">
          <div className="mb-2 flex items-center gap-1.5">
            <Bell className="h-4 w-4 text-[#3B7FA6]" />
            <h2 className="font-display text-sm font-extrabold text-[#1F2937]">
              Notifications
            </h2>
          </div>
          <div className="space-y-2">
            {notifications.slice(0, 5).map((n) => (
              <div
                key={n.id}
                onClick={() => !n.is_read && onMarkNotificationRead(n.id)}
                className={`cursor-pointer rounded-xl px-3 py-2 text-xs transition ${
                  n.is_read
                    ? 'bg-[#FAFBFD] text-[#6B7280]'
                    : 'bg-[#E9F3FA] font-semibold text-[#1F2937]'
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
      <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-2xl bg-[#F5F6F8] p-1">
        <button
          type="button"
          onClick={() => setViewMode('student')}
          className={`rounded-xl py-2.5 text-xs font-extrabold transition ${
            viewMode === 'student'
              ? 'bg-white text-[#1F2937] shadow-sm'
              : 'text-[#6B7280]'
          }`}
        >
          My Progress
        </button>
        <button
          type="button"
          onClick={() => setViewMode('parent')}
          className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-extrabold transition ${
            viewMode === 'parent'
              ? 'bg-white text-[#3B7FA6] shadow-sm'
              : 'text-[#6B7280]'
          }`}
        >
          <ShieldCheck className="h-3.5 w-3.5" />
          Parent Insights
        </button>
      </div>

      {/* Top KPI Cards — XP Points is display-only; click Activities, Exams, or Lessons Done */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
        <div className="rounded-2xl border border-[#D1E6F3] bg-[#E9F3FA] p-3.5 text-center">
          <Sparkles className="mx-auto h-4 w-4 text-[#3B7FA6]" />
          <p className="mt-1 font-display text-xl font-extrabold text-[#204C66]">
            {student.points}
          </p>
          <p className="text-[10px] font-bold uppercase text-[#3B7FA6]">XP Points</p>
        </div>

        <button
          type="button"
          onClick={() => setActiveCard('activities')}
          className={`rounded-2xl border border-[#F7DFCE] bg-[#FDF1E8] p-3.5 text-center transition hover:-translate-y-0.5 active:scale-[0.98] ${
            activeCard === 'activities' ? 'ring-2 ring-[#E07A28] ring-offset-1' : ''
          }`}
        >
          <ClipboardList className="mx-auto h-4 w-4 text-[#E07A28]" />
          <p className="mt-1 font-display text-xl font-extrabold text-[#8A4414]">
            {activitiesCount}
          </p>
          <p className="text-[10px] font-bold uppercase text-[#D47342]">Activities</p>
        </button>

        <button
          type="button"
          onClick={() => setActiveCard('exams')}
          className={`rounded-2xl border border-[#D9DDF8] bg-[#EEF0FC] p-3.5 text-center transition hover:-translate-y-0.5 active:scale-[0.98] ${
            activeCard === 'exams' ? 'ring-2 ring-[#4C55C6] ring-offset-1' : ''
          }`}
        >
          <FileCheck2 className="mx-auto h-4 w-4 text-[#4C55C6]" />
          <p className="mt-1 font-display text-xl font-extrabold text-[#2E3580]">
            {examsCount}
          </p>
          <p className="text-[10px] font-bold uppercase text-[#4C55C6]">Exams</p>
        </button>

        <button
          type="button"
          onClick={() => setActiveCard('lessons')}
          className={`rounded-2xl border border-[#DCEBD7] bg-[#EEF5EC] p-3.5 text-center transition hover:-translate-y-0.5 active:scale-[0.98] ${
            activeCard === 'lessons' ? 'ring-2 ring-[#5B8E44] ring-offset-1' : ''
          }`}
        >
          <CheckCircle2 className="mx-auto h-4 w-4 text-[#5B8E44]" />
          <p className="mt-1 font-display text-xl font-extrabold text-[#2F4F20]">
            {student.completedChapterIds.length}
          </p>
          <p className="text-[10px] font-bold uppercase text-[#5B8E44]">Lessons Done</p>
        </button>
      </div>

      {/* Filtered Detail List for Selected Card */}
      <div className="mt-4 rounded-[22px] border border-[#EEF2F6] bg-white p-5">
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
      <div className="mt-4 rounded-[22px] border border-[#EEF2F6] bg-white p-5">
        <h2 className="font-display text-base font-extrabold text-[#1F2937]">
          Subject Mastery (Class {student.classLevel} ICSE)
        </h2>
        <div className="mt-3.5 space-y-3">
          {SUBJECTS.map((subj) => {
            const pct = student.subjectMastery[subj.id];
            return (
              <div key={subj.id}>
                <div className="mb-1 flex items-center justify-between text-xs font-bold">
                  <span className="flex items-center gap-1.5 text-[#374151]">
                    <span>{subj.emoji}</span>
                    {subj.name}
                  </span>
                  <span style={{ color: subj.accentColor }}>{pct}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F1F5F9]">
                  <div
                    style={{ width: `${pct}%`, backgroundColor: subj.accentColor }}
                    className="h-full rounded-full transition-all duration-500"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {viewMode === 'parent' ? (
        <div className="mt-4 rounded-[22px] border border-[#D1E6F3] bg-[#F4F9FD] p-5">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-[#3B7FA6]" />
            <h2 className="font-display text-base font-extrabold text-[#1F2937]">
              Parent Insights
            </h2>
          </div>
          {linkedStudents.length > 0 ? (
            <div className="mt-3 space-y-2.5">
              {linkedStudents.map((ls) => (
                <div key={ls.user.id} className="rounded-xl bg-white p-3.5 text-xs">
                  <p className="font-display text-sm font-extrabold text-[#1F2937]">
                    {ls.user.avatarEmoji} {ls.user.fullName} · Class {ls.user.classLevel} ICSE
                  </p>
                  <p className="mt-1 text-[#4B5563]">
                    Completed <strong>{ls.completedChapterIds.length}</strong> lessons ·{' '}
                    <strong>{ls.user.points} XP</strong> ·{' '}
                    <strong>{ls.quizHistory.length}</strong> quiz/exam records ·{' '}
                    <strong>{ls.user.challengesWon}</strong> challenge wins.
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-2 text-xs leading-relaxed text-[#4B5563]">
              All progress, XP, quiz results, and challenge records are stored securely in the
              central database. Ask the Admin to link a Parent account to a student under{' '}
              <strong>Admin Dashboard → Users</strong>.
            </p>
          )}
        </div>
      ) : (
        <div className="mt-4 rounded-[22px] border border-[#EEF2F6] bg-white p-5">
          <div className="flex items-center gap-2">
            <Award className="h-5 w-5 text-[#C59227]" />
            <h2 className="font-display text-base font-extrabold text-[#1F2937]">
              Earned Badges
            </h2>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {liveBadges.map((badge) => (
              <div
                key={badge.id}
                style={{ backgroundColor: badge.unlocked ? badge.bgColor : '#F5F6F8' }}
                className={`rounded-2xl p-3 text-center transition ${
                  badge.unlocked ? 'opacity-100' : 'opacity-50 grayscale'
                }`}
              >
                <div className="text-2xl">{badge.emoji}</div>
                <p className="mt-1 font-display text-xs font-extrabold text-[#1F2937]">
                  {badge.title}
                </p>
                <p className="mt-0.5 text-[10px] font-medium text-[#6B7280]">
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
