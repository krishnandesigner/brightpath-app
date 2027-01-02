import { useCallback, useEffect, useState } from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { AiTutorView } from './components/AiTutorView';
import { AppHeader } from './components/AppHeader';
import { AuthScreen } from './components/AuthScreen';
import { BottomNav } from './components/BottomNav';
import { ChallengeView } from './components/ChallengeView';
import { CompetitionView } from './components/CompetitionView';
import { DashboardHome } from './components/DashboardHome';
import { LearnView } from './components/LearnView';
import { PracticeView } from './components/PracticeView';
import { ProgressView } from './components/ProgressView';
import { PuzzleView } from './components/PuzzleView';
import { SplashScreen } from './components/SplashScreen';
import { TreasureHuntView } from './components/TreasureHuntView';
import {
  loadDailyQuestState,
  markDailyMissionDone,
  type DailyQuestState,
} from './utils/dailyQuestStore';
import type { ClassLevel } from './config/appConfig';
import {
  addNoteInDb,
  cleanupLegacyLocalStorage,
  completeChapterInDb,
  deleteNoteInDb,
  fetchApprovedStudents,
  fetchCurrentDashboard,
  fetchNotifications,
  fetchPublishedChapters,
  loadToken,
  logoutAccount,
  markNotificationRead,
  recordResultInDb,
  updateMyProfile,
  type AuthUser,
  type DashboardPayload,
  type NotificationItem,
  type PublishedChapterRecord,
} from './services/apiClient';
import {
  createInitialStudentState,
  toggleCompetitionJoin,
} from './services/storageService';
import type { LessonChapter, ModuleKey, StudentState, SubjectId, TermLabel } from './types/domain';

function mapDbChapterToLessonChapter(rec: PublishedChapterRecord): LessonChapter {
  const ribbonTermMap: Record<string, TermLabel> = {
    'Ribbon 1': 'Ribbon Term 1',
    'Ribbon 2': 'Ribbon Term 2',
    'Ribbon 3': 'Ribbon Term 3',
  };
  const rawParagraphs = rec.storyText
    ? rec.storyText.split(/\n{2,}/).map((p) => p.trim()).filter(Boolean)
    : [];

  // Split multi-sentence blocks where separate helper/topic lines appear on single newlines
  // e.g. "A vegetable-seller sells vegetables.\nA tailor stitches clothes."
  const paragraphs: string[] = [];
  for (const block of rawParagraphs) {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    if (lines.length > 1 && lines.some((l) => /^A\s+[a-z-]+\s+/i.test(l))) {
      paragraphs.push(...lines);
    } else {
      paragraphs.push(block);
    }
  }

  const crops = rec.croppedIllustrations ?? [];
  const hasCrops = crops.length > 0;

  // Best-score 1-to-1 matcher: assigns each paragraph to its SINGLE best matching illustration
  // so no crop steals another section's paragraph!
  const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9\s]+/g, ' ').replace(/\s+/g, ' ').trim();
  const stopWords = new Set(['the', 'and', 'for', 'with', 'from', 'page', 'are', 'some', 'more', 'animals', 'animal']);
  const buildPanels = () => {
    const cropKeywords = crops.map((c) => {
      const allWords = norm(c.label).split(' ').filter((w) => w.length >= 3);
      const specific = allWords.filter((w) => !stopWords.has(w));
      return { allWords, specific };
    });

    const assignedParas: string[][] = crops.map(() => []);
    const introParas: string[] = [];
    const trailingParas: string[] = [];

    paragraphs.forEach((para, pIdx) => {
      const pn = norm(para);
      const colonHead = para.includes(':') ? norm(para.slice(0, para.indexOf(':'))) : '';
      let bestIdx = -1;
      let bestScore = 0;

      crops.forEach((_, cIdx) => {
        const { allWords, specific } = cropKeywords[cIdx];
        // Heading bonus (huge weight when section heading matches crop label start!)
        let score = 0;
        if (colonHead && specific.length > 0) {
          const headWords = colonHead.split(' ').filter((w) => w.length >= 3 && !stopWords.has(w));
          const headHits = headWords.filter((w) => specific.includes(w)).length;
          if (headHits > 0) score += headHits * 10;
        }
        // Specific keyword hits
        const specHits = specific.filter((w) => pn.includes(w)).length;
        score += specHits * 3;
        // General keyword tie-breaker (only if at least one specific match exists)
        if (specHits > 0) {
          const allHits = allWords.filter((w) => pn.includes(w)).length;
          score += allHits * 0.5;
        }
        if (score > bestScore) {
          bestScore = score;
          bestIdx = cIdx;
        }
      });

      // Avoid dumping intro sentence ("There are many kinds of animals...") into the first panel
      const isIntroLine =
        pIdx === 0 && !para.includes(':') && bestScore < 10;
      const isOutroLine =
        /^(quick recap|thank you|zoo manners)/i.test(para.trim());

      if (bestIdx >= 0 && bestScore >= 3 && !isIntroLine && !isOutroLine) {
        assignedParas[bestIdx].push(para);
      } else if (pIdx === 0 || (!isOutroLine && bestIdx < 0 && assignedParas.every((a) => a.length === 0))) {
        introParas.push(para);
      } else {
        trailingParas.push(para);
      }
    });

    const panels = crops.map((crop, idx) => ({
      imageUrl: crop.url,
      imageAlt: crop.label,
      paragraphs: assignedParas[idx],
    }));

    return { introParas, panels, trailingParas };
  };

  let storyContent: LessonChapter['storyContent'];
  let extraPages: LessonChapter['extraPages'] = [];

  if (hasCrops) {
    const { introParas, panels, trailingParas } = buildPanels();
    // Group panels into balanced pages (up to 4 paired image+text cards per page — zero empty pages!)
    const chunkSize = panels.length <= 4 ? panels.length : Math.ceil(panels.length / Math.ceil(panels.length / 4));
    const chunks: typeof panels[] = [];
    for (let i = 0; i < panels.length; i += chunkSize) {
      chunks.push(panels.slice(i, i + chunkSize));
    }
    const firstChunk = chunks[0] ?? [];
    storyContent = {
      intro: introParas.length > 0 ? introParas.join(' ') : undefined,
      panels: firstChunk,
      paragraphs: chunks.length === 1 ? trailingParas : [],
    };
    extraPages = chunks.slice(1).map((chunk, idx) => ({
      panels: chunk,
      paragraphs: idx === chunks.length - 2 ? trailingParas : [],
    }));
  } else {
    // Fallback if no crops exist yet
    const imgs = rec.imageUrls;
    storyContent = {
      imageUrl: imgs[0],
      imageAlt: `${rec.title} — Page 1`,
      paragraphs,
    };
    extraPages = imgs.slice(1).map((url, idx) => ({
      imageUrl: url,
      imageAlt: `${rec.title} — Page ${idx + 2}`,
      paragraphs: [],
    }));
  }

  return {
    id: rec.id,
    subjectId: rec.subjectSlug,
    classLevel: rec.classLevel,
    term: rec.ribbon
      ? (ribbonTermMap[rec.ribbon] ?? rec.ribbon)
      : rec.term?.trim() || undefined,
    chapterNumber: rec.chapterNumber,
    kind: rec.kind,
    title: rec.title,
    subtitle:
      rec.subtitle ||
      [rec.term, rec.ribbon].filter(Boolean).join(' · ') ||
      `${rec.subjectName} Chapter ${rec.chapterNumber}`,
    durationMin: 10,
    xpReward: 30,
    illustrationEmoji: rec.emoji || '📖',
    storyIntro: paragraphs[0] ?? rec.subtitle ?? rec.title,
    narrationText: rec.storyText || rec.title,
    keyPoints: [],
    examples: [],
    funFact: '',
    wordMeanings:
      rec.wordMeanings && rec.wordMeanings.length > 0 ? rec.wordMeanings : undefined,
    storyContent,
    extraPages,
  };
}

function readSetupTokenFromUrl(): string | null {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('setup');
  } catch {
    return null;
  }
}

function clearSetupTokenFromUrl(): void {
  try {
    const url = new URL(window.location.href);
    if (url.searchParams.has('setup')) {
      url.searchParams.delete('setup');
      window.history.replaceState({}, '', url.toString());
    }
  } catch {
    // Ignore history errors
  }
}

function dashboardToStudentState(payload: DashboardPayload): StudentState {
  const base = createInitialStudentState(payload.user.fullName, payload.user.classLevel);
  return {
    ...base,
    name: payload.user.fullName,
    classLevel: payload.user.classLevel,
    streak: payload.user.streak,
    points: payload.user.points,
    challengesWon: payload.user.challengesWon,
    completedChapterIds: payload.completedChapterIds,
    quizHistory: payload.quizHistory,
    notes: payload.notes,
    subjectMastery: { ...base.subjectMastery, ...(payload.subjectMastery ?? {}) },
  };
}

export function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [setupToken, setSetupToken] = useState<string | null>(() => readSetupTokenFromUrl());
  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [activeView, setActiveView] = useState<ModuleKey>('home');
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [dailyQuestState, setDailyQuestState] = useState<DailyQuestState>(() =>
    loadDailyQuestState('guest')
  );
  const [approvedStudents, setApprovedStudents] = useState<AuthUser[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [dbChapters, setDbChapters] = useState<PublishedChapterRecord[]>([]);
  const [hiddenBuiltinIds, setHiddenBuiltinIds] = useState<string[]>([]);
  const [student, setStudent] = useState<StudentState>(() =>
    createInitialStudentState('Student', 4)
  );

  const refreshPublishedChapters = useCallback(async () => {
    const res = await fetchPublishedChapters();
    setDbChapters(res.chapters);
    setHiddenBuiltinIds(res.hiddenBuiltinIds);
  }, []);

  useEffect(() => {
    refreshPublishedChapters();
  }, [refreshPublishedChapters]);

  const applyDashboard = useCallback((payload: DashboardPayload) => {
    setCurrentUser(payload.user);
    setStudent(dashboardToStudentState(payload));
    setDailyQuestState(loadDailyQuestState(payload.user.id));
  }, []);

  const refreshStudents = useCallback(async () => {
    if (!loadToken()) {
      setApprovedStudents([]);
      return;
    }
    const res = await fetchApprovedStudents();
    if (res.users) setApprovedStudents(res.users);
  }, []);

  const refreshNotifications = useCallback(async () => {
    if (!loadToken()) {
      setNotifications([]);
      return;
    }
    const res = await fetchNotifications();
    if (res.notifications) setNotifications(res.notifications);
  }, []);

  // Purge legacy localStorage prototype DBs and restore session from central backend
  useEffect(() => {
    cleanupLegacyLocalStorage();
    if (setupToken) {
      setAuthReady(true);
      return;
    }
    if (!loadToken()) {
      setAuthReady(true);
      return;
    }
    fetchCurrentDashboard().then((res) => {
      if (res.data) {
        applyDashboard(res.data);
        refreshStudents();
        refreshNotifications();
      } else {
        logoutAccount();
        setCurrentUser(null);
      }
      setAuthReady(true);
    });
  }, [applyDashboard, refreshNotifications, refreshStudents, setupToken]);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  const handleAuthSuccess = async (user: AuthUser) => {
    setCurrentUser(user);
    setStudent(createInitialStudentState(user.fullName, user.classLevel));
    const dash = await fetchCurrentDashboard();
    if (dash.data) applyDashboard(dash.data);
    setDailyQuestState(loadDailyQuestState(user.id));
    await Promise.all([refreshStudents(), refreshNotifications(), refreshPublishedChapters()]);
    setActiveView(
      user.role === 'super_admin' || user.role === 'admin' ? 'admin' : 'home'
    );
  };

  const handleLogout = () => {
    logoutAccount();
    setCurrentUser(null);
    setApprovedStudents([]);
    setNotifications([]);
    setActiveView('home');
  };

  const handleOpenModule = (module: ModuleKey, searchChapterId?: string) => {
    setSelectedChapterId(searchChapterId ?? null);
    setActiveView(module);
    if (module === 'learn' && currentUser?.id) {
      setDailyQuestState(markDailyMissionDone(currentUser.id, 'read'));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChangeClass = async (classLevel: ClassLevel) => {
    if (currentUser?.role === 'student') return;
    setStudent((prev) => ({ ...prev, classLevel }));
    const res = await updateMyProfile({ classLevel });
    if (res.user) {
      setCurrentUser(res.user);
      refreshStudents();
    }
  };

  const handleCompleteChapter = async (
    chapterId: string,
    subjectId: SubjectId,
    xp: number
  ) => {
    if (currentUser?.id) {
      setDailyQuestState(markDailyMissionDone(currentUser.id, 'read'));
    }
    const res = await completeChapterInDb({ chapterId, subjectId, xpReward: xp });
    if (res.data) applyDashboard(res.data);
  };

  const handleFinishQuiz = async (
    subjectId: SubjectId,
    score: number,
    total: number,
    xp: number,
    details?: Record<string, unknown>
  ) => {
    if (currentUser?.id) {
      setDailyQuestState(markDailyMissionDone(currentUser.id, 'activity'));
    }
    const res = await recordResultInDb({
      resultType: 'quiz',
      sourceId: (details?.activityId as string) || `${subjectId}-practice`,
      subjectId,
      score,
      total,
      xpEarned: xp,
      details,
    });
    if (res.data) applyDashboard(res.data);
  };

  const handleFinishExam = async (
    subjectId: SubjectId,
    sourceId: string,
    score: number,
    total: number,
    xp: number,
    details?: Record<string, unknown>
  ) => {
    const res = await recordResultInDb({
      resultType: 'exam',
      sourceId,
      subjectId,
      score,
      total,
      xpEarned: xp,
      details,
    });
    if (res.data) applyDashboard(res.data);
  };

  const handleToggleCompetition = (competitionId: string) => {
    if (!currentUser) return;
    setStudent((prev) => toggleCompetitionJoin(prev, competitionId, currentUser.id));
  };

  const handleAddNote = async (
    chapterId: string,
    chapterTitle: string,
    content: string
  ) => {
    const res = await addNoteInDb({ chapterId, chapterTitle, content });
    if (res.data) applyDashboard(res.data);
  };

  const handleDeleteNote = async (noteId: string) => {
    const res = await deleteNoteInDb(noteId);
    if (res.data) applyDashboard(res.data);
  };

  const handleChallengeWin = async (winnerUserId?: string) => {
    const res = await recordResultInDb({
      resultType: 'challenge',
      sourceId: 'subject-challenge-duel',
      subjectId: 'english',
      score: 1,
      total: 1,
      xpEarned: 45,
      targetUserId: winnerUserId,
    });
    if (res.data) applyDashboard(res.data);
    refreshStudents();
  };

  const handleMarkNotificationRead = async (id: string) => {
    await markNotificationRead(id);
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, is_read: 1 } : n))
    );
  };

  if (showSplash) {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  if (!authReady) {
    return (
      <div className="bp-hero-gradient flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-white">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#FFE45E] border-t-transparent" />
        <p className="font-display text-sm font-extrabold tracking-wide text-white/90">
          Opening BrightPath...
        </p>
      </div>
    );
  }

  if (setupToken || !currentUser) {
    return (
      <AuthScreen
        setupToken={setupToken}
        onClearSetupToken={() => {
          clearSetupTokenFromUrl();
          setSetupToken(null);
        }}
        onSuccess={handleAuthSuccess}
      />
    );
  }

  const canManageAdmin =
    currentUser.role === 'super_admin' ||
    currentUser.role === 'admin' ||
    currentUser.role === 'teacher';

  return (
    <div className="min-h-screen bg-white text-[#1F2937]">
      {activeView !== 'admin' && (
        <AppHeader
          student={student}
          activeUser={currentUser}
          unreadNotifications={notifications.filter((n) => !n.is_read).length}
          seamlessBottom={activeView === 'home'}
          onOpenAdmin={canManageAdmin ? () => handleOpenModule('admin') : undefined}
          onLogout={handleLogout}
          onOpenModule={(mod) => handleOpenModule(mod)}
          onChangeClass={handleChangeClass}
        />
      )}
      <main className="opacity-100 transition-opacity duration-300">
        {activeView === 'home' && (
          <DashboardHome
            student={student}
            userId={currentUser.id}
            dailyQuestState={dailyQuestState}
            onDailyQuestChange={setDailyQuestState}
            onOpenModule={handleOpenModule}
          />
        )}

        {activeView === 'admin' && canManageAdmin && (
          <AdminDashboard
            currentUser={currentUser}
            onLogout={handleLogout}
            onBack={() => {
              refreshPublishedChapters();
              handleOpenModule('home');
            }}
          />
        )}

        {activeView === 'learn' && (
          <LearnView
            student={student}
            extraChapters={dbChapters
              .filter(
                (c) =>
                  Number(c.classLevel) === Number(student.classLevel) &&
                  c.targetModules.includes('learn')
              )
              .map(mapDbChapterToLessonChapter)}
            excludedBuiltInIds={[
              ...hiddenBuiltinIds,
              ...dbChapters.map((c) => c.id),
            ]}
            initialChapterId={selectedChapterId}
            onBack={() => handleOpenModule('home')}
            onCompleteChapter={handleCompleteChapter}
            onAddNote={handleAddNote}
            onDeleteNote={handleDeleteNote}
            onStartQuiz={() => handleOpenModule('practice')}
          />
        )}

        {activeView === 'practice' && (
          <PracticeView
            studentClassLevel={student.classLevel}
            extraDbChapters={dbChapters.filter(
              (c) =>
                Number(c.classLevel) === Number(student.classLevel) &&
                c.targetModules.includes('practice')
            )}
            excludedBuiltInIds={[
              ...hiddenBuiltinIds,
              ...dbChapters.map((c) => c.id),
            ]}
            onBack={() => handleOpenModule('home')}
            onFinishQuiz={handleFinishQuiz}
          />
        )}

        {activeView === 'challenge' && (
          <ChallengeView
            activeUserId={currentUser.id}
            studentName={student.name}
            studentClassLevel={student.classLevel}
            challengesWon={student.challengesWon}
            accounts={
              currentUser.role === 'student'
                ? approvedStudents.filter(
                    (s) => Number(s.classLevel) === Number(student.classLevel)
                  )
                : approvedStudents
            }
            extraDbChapters={dbChapters.filter(
              (c) =>
                Number(c.classLevel) === Number(student.classLevel) &&
                c.targetModules.includes('challenge')
            )}
            excludedBuiltInIds={[
              ...hiddenBuiltinIds,
              ...dbChapters.map((c) => c.id),
            ]}
            onRefreshUsers={refreshStudents}
            onBack={() => handleOpenModule('home')}
            onWin={handleChallengeWin}
          />
        )}

        {activeView === 'competition' && (
          <CompetitionView
            student={student}
            extraDbChapters={dbChapters.filter(
              (c) =>
                Number(c.classLevel) === Number(student.classLevel) &&
                c.targetModules.includes('exam')
            )}
            excludedBuiltInIds={[
              ...hiddenBuiltinIds,
              ...dbChapters.map((c) => c.id),
            ]}
            onBack={() => handleOpenModule('home')}
            onToggleJoin={handleToggleCompetition}
            onFinishExam={handleFinishExam}
          />
        )}

        {activeView === 'ai-tutor' && (
          <AiTutorView
            student={student}
            extraDbChapters={dbChapters.filter(
              (c) =>
                Number(c.classLevel) === Number(student.classLevel) &&
                c.targetModules.includes('ai-tutor')
            )}
            onBack={() => handleOpenModule('home')}
          />
        )}

        {activeView === 'progress' && (
          <ProgressView
            student={student}
            currentUser={currentUser}
            dbChapters={dbChapters.filter(
              (c) => Number(c.classLevel) === Number(student.classLevel)
            )}
            notifications={notifications}
            onMarkNotificationRead={handleMarkNotificationRead}
            onOpenAdmin={canManageAdmin ? () => handleOpenModule('admin') : undefined}
            onOpenLesson={(chapterId) => handleOpenModule('learn', chapterId)}
            onBack={() => handleOpenModule('home')}
            onReplaySplash={() => setShowSplash(true)}
            onLogout={handleLogout}
          />
        )}

        {activeView === 'puzzle' && (
          <PuzzleView
            studentClassLevel={student.classLevel}
            onBack={() => handleOpenModule('home')}
            onPuzzleComplete={() => {
              if (currentUser?.id) {
                setDailyQuestState(markDailyMissionDone(currentUser.id, 'game'));
              }
            }}
          />
        )}

        {activeView === 'treasure-hunt' && (
          <TreasureHuntView
            student={student}
            userId={currentUser.id}
            onOpenModule={(moduleKey, chapterId) => handleOpenModule(moduleKey, chapterId)}
            onStopCleared={() => {
              if (currentUser?.id) {
                setDailyQuestState(markDailyMissionDone(currentUser.id, 'game'));
              }
            }}
            onBack={() => handleOpenModule('home')}
          />
        )}
      </main>

      {activeView !== 'admin' && (
        <BottomNav
          active={activeView}
          userName={currentUser.fullName}
          userAvatar={currentUser.avatarEmoji}
          onSelect={(tab) => handleOpenModule(tab)}
        />
      )}
    </div>
  );
}

export default App;
