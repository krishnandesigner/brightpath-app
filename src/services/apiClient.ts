import { APP_CONFIG, type ClassLevel } from '../config/appConfig';
import type { StudentNote, SubjectId } from '../types/domain';

export type UserRole = 'super_admin' | 'admin' | 'teacher' | 'parent' | 'student';
export type UserStatus = 'active' | 'pending' | 'rejected' | 'inactive';

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  avatarEmoji: string;
  classId: string | null;
  classLevel: ClassLevel;
  className: string | null;
  points: number;
  streak: number;
  challengesWon: number;
  mustSetPassword?: boolean;
  createdAt?: string;
}

export interface ClassOption {
  id: string;
  level: ClassLevel;
  name: string;
  section: string;
}

export interface PublicSettings {
  publicRegistrationEnabled: boolean;
  classes: ClassOption[];
}

export interface DashboardPayload {
  user: AuthUser;
  completedChapterIds: string[];
  quizHistory: {
    id: string;
    subjectId: SubjectId;
    resultType: 'quiz' | 'exam' | 'challenge';
    sourceId: string;
    score: number;
    total: number;
    xpEarned: number;
    date: string;
  }[];
  notes: StudentNote[];
  subjectMastery: Record<SubjectId, number>;
}

export interface NotificationItem {
  id: string;
  user_id: string | null;
  recipient_email: string | null;
  title: string;
  body: string;
  notification_type: string;
  is_read: number;
  created_at: string;
}

export interface InvitationInfo {
  token: string;
  setupUrl: string;
  expiresAt: string;
}

export interface RegistrationRequestItem {
  id: string;
  full_name: string;
  email: string;
  requested_role: UserRole;
  class_id: string | null;
  avatar_emoji: string;
  status: 'pending' | 'approved' | 'rejected';
  review_note: string | null;
  reviewed_by: string | null;
  reviewed_at: string | null;
  created_user_id: string | null;
  created_at: string;
}

export interface ParentStudentLink {
  parent_id: string;
  student_id: string;
  relationship: string;
}

export interface AuditLogItem {
  id: string;
  actor_id: string | null;
  actor_name: string | null;
  actor_email: string | null;
  action: string;
  entity_type: string;
  entity_id: string | null;
  metadata_json: string;
  created_at: string;
}

export interface AdminOverview {
  counts: {
    users: number;
    students: number;
    pendingRegistrations: number;
    chapters: number;
    quizzes: number;
    exams: number;
    challenges: number;
  };
  publicRegistrationEnabled: boolean;
}

export type AcademicEntity =
  | 'academic_years'
  | 'classes'
  | 'subjects'
  | 'textbooks'
  | 'textbook_editions'
  | 'chapters'
  | 'topics'
  | 'lessons'
  | 'learning_resources'
  | 'quizzes'
  | 'quiz_questions'
  | 'exams'
  | 'exam_questions';

export interface AcademicCatalog {
  academicYears: Record<string, unknown>[];
  classes: Record<string, unknown>[];
  subjects: Record<string, unknown>[];
  textbooks: Record<string, unknown>[];
  textbookEditions: Record<string, unknown>[];
  chapters: Record<string, unknown>[];
  topics: Record<string, unknown>[];
  lessons: Record<string, unknown>[];
  learningResources: Record<string, unknown>[];
  quizzes: Record<string, unknown>[];
  quizQuestions: Record<string, unknown>[];
  exams: Record<string, unknown>[];
  examQuestions: Record<string, unknown>[];
  challenges: Record<string, unknown>[];
}

// In local dev/preview, Vite proxies /api -> http://localhost:4000.
// In production (AWS / Netlify), set VITE_API_BASE_URL to your deployed backend origin.
const API_BASE = APP_CONFIG.apiBaseUrl.replace(/\/+$/, '');
const TOKEN_KEY = 'brightpath_jwt_token_v1';

export const isBackendConfigured = true;

export function loadToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

export function saveToken(token: string | null): void {
  try {
    if (!token) localStorage.removeItem(TOKEN_KEY);
    else localStorage.setItem(TOKEN_KEY, token);
  } catch {
    // Ignore storage errors
  }
}

export function logoutAccount(): void {
  saveToken(null);
}

/**
 * Purges legacy frontend-only prototype localStorage databases so they can never
 * interfere with or impersonate the central database.
 */
export function cleanupLegacyLocalStorage(): void {
  try {
    localStorage.removeItem('brightpath_local_accounts_v1');
    localStorage.removeItem('brightpath_local_session_active_v1');
    localStorage.removeItem('brightpath_icse_student_state_v4_avanthika');
    localStorage.removeItem('brightpath_icse_student_state_v4_avanika');
  } catch {
    // Ignore storage errors
  }
}

async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<{ data?: T; error?: string; status?: number }> {
  const token = loadToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...((options.headers as Record<string, string>) ?? {}),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        status: res.status,
        error:
          (json as { message?: string; error?: string }).message ??
          (json as { error?: string }).error ??
          `Request failed (${res.status})`,
      };
    }
    return { data: json as T, status: res.status };
  } catch {
    return {
      error:
        'Unable to reach the BrightPath backend API. Ensure the backend server is running on port 4000.',
    };
  }
}

/* -------------------- Public Settings & Auth -------------------- */

export async function fetchPublicSettings(): Promise<{
  data?: PublicSettings;
  error?: string;
}> {
  return apiFetch<PublicSettings>('/api/settings/public');
}

export async function loginAccount(params: {
  email: string;
  password: string;
  loginRole?: 'admin' | 'student' | 'teacher' | 'parent';
  classLevel?: ClassLevel;
}): Promise<{ user?: AuthUser; error?: string }> {
  const res = await apiFetch<{ accessToken: string; user: AuthUser }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email: params.email.trim().toLowerCase(),
      password: params.password,
      loginRole: params.loginRole,
      classLevel: params.classLevel,
    }),
  });
  if (res.error || !res.data) return { error: res.error ?? 'Sign-in failed.' };
  saveToken(res.data.accessToken);
  return { user: res.data.user };
}

export async function registerAccount(params: {
  fullName: string;
  email: string;
  password: string;
  classLevel: ClassLevel;
  avatarEmoji: string;
  requestedRole?: 'student' | 'parent';
}): Promise<{ status?: string; message?: string; error?: string }> {
  const res = await apiFetch<{ status: string; message: string }>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      fullName: params.fullName.trim(),
      email: params.email.trim().toLowerCase(),
      password: params.password,
      classLevel: params.classLevel,
      avatarEmoji: params.avatarEmoji,
      requestedRole: params.requestedRole ?? 'student',
    }),
  });
  if (res.error || !res.data) return { error: res.error ?? 'Registration failed.' };
  return { status: res.data.status, message: res.data.message };
}

export async function setupPasswordWithToken(params: {
  token: string;
  password: string;
}): Promise<{ user?: AuthUser; error?: string }> {
  const res = await apiFetch<{ accessToken: string; user: AuthUser }>(
    '/api/auth/setup-password',
    {
      method: 'POST',
      body: JSON.stringify(params),
    }
  );
  if (res.error || !res.data) return { error: res.error ?? 'Password setup failed.' };
  saveToken(res.data.accessToken);
  return { user: res.data.user };
}

export async function fetchCurrentDashboard(): Promise<{
  data?: DashboardPayload;
  error?: string;
  status?: number;
}> {
  if (!loadToken()) return { status: 401, error: 'Not signed in.' };
  return apiFetch<DashboardPayload>('/api/dashboard/me');
}

/* -------------------- Student / Learning APIs -------------------- */

export async function fetchApprovedStudents(): Promise<{
  users: AuthUser[];
  error?: string;
}> {
  const res = await apiFetch<{ users: AuthUser[] }>('/api/students');
  return { users: res.data?.users ?? [], error: res.error };
}

export async function updateMyProfile(updates: {
  avatarEmoji?: string;
  classLevel?: ClassLevel;
}): Promise<{ user?: AuthUser; error?: string }> {
  const res = await apiFetch<{ user: AuthUser }>('/api/profiles/me', {
    method: 'PATCH',
    body: JSON.stringify(updates),
  });
  return { user: res.data?.user, error: res.error };
}

export async function completeChapterInDb(params: {
  chapterId: string;
  subjectId: SubjectId;
  xpReward: number;
}): Promise<{ data?: DashboardPayload; error?: string }> {
  return apiFetch<DashboardPayload>('/api/progress/chapters/complete', {
    method: 'POST',
    body: JSON.stringify(params),
  });
}

export async function recordResultInDb(params: {
  resultType: 'quiz' | 'exam' | 'challenge';
  sourceId?: string;
  subjectId: SubjectId;
  score: number;
  total: number;
  xpEarned: number;
  targetUserId?: string;
  details?: Record<string, unknown>;
}): Promise<{ data?: DashboardPayload; error?: string }> {
  return apiFetch<DashboardPayload>('/api/results', {
    method: 'POST',
    body: JSON.stringify(params),
  });
}

export async function addNoteInDb(params: {
  chapterId: string;
  chapterTitle: string;
  content: string;
}): Promise<{ data?: DashboardPayload; error?: string }> {
  return apiFetch<DashboardPayload>('/api/notes', {
    method: 'POST',
    body: JSON.stringify(params),
  });
}

export async function deleteNoteInDb(
  noteId: string
): Promise<{ data?: DashboardPayload; error?: string }> {
  return apiFetch<DashboardPayload>(`/api/notes/${encodeURIComponent(noteId)}`, {
    method: 'DELETE',
  });
}

export async function fetchNotifications(): Promise<{
  notifications: NotificationItem[];
  error?: string;
}> {
  const res = await apiFetch<{ notifications: NotificationItem[] }>('/api/notifications');
  return { notifications: res.data?.notifications ?? [], error: res.error };
}

export async function markNotificationRead(id: string): Promise<void> {
  await apiFetch(`/api/notifications/${encodeURIComponent(id)}/read`, { method: 'PATCH' });
}

export async function fetchParentStudents(): Promise<{
  students: DashboardPayload[];
  error?: string;
}> {
  const res = await apiFetch<{ students: DashboardPayload[] }>('/api/parent/students');
  return { students: res.data?.students ?? [], error: res.error };
}

export async function fetchAcademicCatalog(): Promise<{
  data?: AcademicCatalog;
  error?: string;
}> {
  return apiFetch<AcademicCatalog>('/api/academic/catalog');
}

/* -------------------- Admin & Teacher APIs -------------------- */

export async function fetchAdminOverview(): Promise<{
  data?: AdminOverview;
  error?: string;
}> {
  return apiFetch<AdminOverview>('/api/admin/overview');
}

export async function fetchAdminUsers(): Promise<{
  users: AuthUser[];
  parentLinks: ParentStudentLink[];
  error?: string;
}> {
  const res = await apiFetch<{ users: AuthUser[]; parentLinks: ParentStudentLink[] }>(
    '/api/admin/users'
  );
  return {
    users: res.data?.users ?? [],
    parentLinks: res.data?.parentLinks ?? [],
    error: res.error,
  };
}

export async function createAdminUser(params: {
  fullName: string;
  email: string;
  role: UserRole;
  classId?: string | null;
  avatarEmoji?: string;
  tempPassword?: string;
  confirmPassword?: string;
}): Promise<{ user?: AuthUser; invitation?: InvitationInfo; error?: string }> {
  const res = await apiFetch<{ user: AuthUser; invitation: InvitationInfo }>(
    '/api/admin/users',
    {
      method: 'POST',
      body: JSON.stringify(params),
    }
  );
  return { user: res.data?.user, invitation: res.data?.invitation, error: res.error };
}

export async function updateAdminUser(
  userId: string,
  updates: {
    fullName?: string;
    role?: UserRole;
    classId?: string | null;
    status?: UserStatus;
    avatarEmoji?: string;
    password?: string;
    confirmPassword?: string;
  }
): Promise<{ user?: AuthUser; error?: string }> {
  const res = await apiFetch<{ user: AuthUser }>(
    `/api/admin/users/${encodeURIComponent(userId)}`,
    {
      method: 'PATCH',
      body: JSON.stringify(updates),
    }
  );
  return { user: res.data?.user, error: res.error };
}

export async function resetAdminUserAccess(userId: string): Promise<{
  invitation?: InvitationInfo;
  error?: string;
}> {
  const res = await apiFetch<{ invitation: InvitationInfo }>(
    `/api/admin/users/${encodeURIComponent(userId)}/reset-access`,
    { method: 'POST' }
  );
  return { invitation: res.data?.invitation, error: res.error };
}

export async function deleteAdminUser(userId: string): Promise<{
  ok?: boolean;
  error?: string;
}> {
  const res = await apiFetch<{ ok: boolean; deletedId: string }>(
    `/api/admin/users/${encodeURIComponent(userId)}`,
    { method: 'DELETE' }
  );
  return { ok: res.data?.ok, error: res.error };
}

export async function linkParentStudent(params: {
  parentId: string;
  studentId: string;
  relationship?: string;
}): Promise<{ ok?: boolean; error?: string }> {
  const res = await apiFetch<{ ok: boolean }>('/api/admin/parent-links', {
    method: 'POST',
    body: JSON.stringify(params),
  });
  return { ok: res.data?.ok, error: res.error };
}

export async function fetchAdminRegistrations(): Promise<{
  registrations: RegistrationRequestItem[];
  error?: string;
}> {
  const res = await apiFetch<{ registrations: RegistrationRequestItem[] }>(
    '/api/admin/registrations'
  );
  return { registrations: res.data?.registrations ?? [], error: res.error };
}

export async function reviewRegistrationRequest(params: {
  requestId: string;
  decision: 'approve' | 'reject';
  note?: string;
}): Promise<{ status?: string; error?: string }> {
  const res = await apiFetch<{ ok: boolean; status: string }>(
    `/api/admin/registrations/${encodeURIComponent(params.requestId)}/review`,
    {
      method: 'POST',
      body: JSON.stringify({ decision: params.decision, note: params.note }),
    }
  );
  return { status: res.data?.status, error: res.error };
}

export async function updateAdminSettings(params: {
  publicRegistrationEnabled: boolean;
}): Promise<{ publicRegistrationEnabled?: boolean; error?: string }> {
  const res = await apiFetch<{ publicRegistrationEnabled: boolean }>(
    '/api/admin/settings',
    {
      method: 'PATCH',
      body: JSON.stringify(params),
    }
  );
  return {
    publicRegistrationEnabled: res.data?.publicRegistrationEnabled,
    error: res.error,
  };
}

export async function fetchAuditLogs(): Promise<{
  logs: AuditLogItem[];
  error?: string;
}> {
  const res = await apiFetch<{ logs: AuditLogItem[] }>('/api/admin/audit-logs');
  return { logs: res.data?.logs ?? [], error: res.error };
}

export async function createAcademicItem(
  entity: AcademicEntity,
  payload: Record<string, unknown>
): Promise<{ item?: Record<string, unknown>; error?: string }> {
  const res = await apiFetch<{ item: Record<string, unknown> }>(
    `/api/admin/academic/${entity}`,
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );
  return { item: res.data?.item, error: res.error };
}

export async function updateAcademicItem(
  entity: AcademicEntity,
  id: string,
  payload: Record<string, unknown>
): Promise<{ item?: Record<string, unknown>; error?: string }> {
  const res = await apiFetch<{ item: Record<string, unknown> }>(
    `/api/admin/academic/${entity}/${encodeURIComponent(id)}`,
    {
      method: 'PATCH',
      body: JSON.stringify(payload),
    }
  );
  return { item: res.data?.item, error: res.error };
}

export interface ExtractedWordMeaning {
  term: string;
  meaning: string;
}

export interface ExtractedIllustration {
  imageIndex: number;
  label: string;
  box: [number, number, number, number];
  croppedUrl?: string;
}

export interface ExtractedQuizQuestion {
  id?: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation?: string;
  imageUrl?: string;
  xp?: number;
}

export interface ExtractedQuizActivity {
  id?: string;
  badge: string;
  title: string;
  subtitle?: string;
  quizType?: string;
  questions: ExtractedQuizQuestion[];
}

export interface ExtractedExamQuestion {
  id?: string;
  section: string;
  questionType?: string;
  prompt: string;
  modelAnswer: string;
  options?: string[];
  correctIndex?: number;
  marks: number;
}

export interface AiExtractedChapter {
  title: string;
  subtitle: string;
  kind: 'chapter' | 'poem';
  storyText: string;
  wordMeanings: ExtractedWordMeaning[];
  illustrations: ExtractedIllustration[];
  activities: ExtractedQuizActivity[];
  examQuestions: ExtractedExamQuestion[];
}

export interface PublishedChapterRecord {
  id: string;
  textbookId: string;
  subjectId: string | null;
  subjectSlug: SubjectId;
  subjectName: string;
  classLevel: ClassLevel;
  term: string;
  ribbon: string | null;
  chapterNumber: number;
  kind: 'chapter' | 'poem';
  title: string;
  subtitle: string;
  emoji: string;
  storyText: string;
  imageUrls: string[];
  croppedIllustrations?: { label: string; url: string }[];
  wordMeanings?: ExtractedWordMeaning[];
  activities?: ExtractedQuizActivity[];
  examQuestions?: ExtractedExamQuestion[];
  targetModules: ('learn' | 'practice' | 'challenge' | 'exam' | 'ai-tutor')[];
  sortOrder: number;
  isPublished: boolean;
  createdAt: string;
}

export async function fetchAiStatus(): Promise<{
  configured: boolean;
  model: string;
}> {
  const res = await apiFetch<{ configured: boolean; model: string }>(
    '/api/admin/ai-status'
  );
  return {
    configured: Boolean(res.data?.configured),
    model: res.data?.model ?? 'gemini-3.5-flash-lite',
  };
}

export async function saveAiApiKey(params: {
  apiKey: string;
  model?: string;
}): Promise<{ ok?: boolean; configured?: boolean; model?: string; error?: string }> {
  const res = await apiFetch<{ ok: boolean; configured: boolean; model: string }>(
    '/api/admin/ai-config',
    {
      method: 'POST',
      body: JSON.stringify(params),
    }
  );
  return {
    ok: res.data?.ok,
    configured: res.data?.configured,
    model: res.data?.model,
    error: res.error,
  };
}

export async function extractChapterWithAi(params: {
  imageUrls: string[];
  activityImageUrls?: string[];
  subjectName: string;
  classLevel: ClassLevel;
  chapterNumber: number;
  term: string;
  ribbon: string | null;
}): Promise<{ extracted?: AiExtractedChapter; error?: string }> {
  const res = await apiFetch<{ extracted: AiExtractedChapter }>(
    '/api/admin/chapters/extract-ai',
    {
      method: 'POST',
      body: JSON.stringify(params),
    }
  );
  return { extracted: res.data?.extracted, error: res.error };
}

export async function fetchPublishedChapters(): Promise<{
  chapters: PublishedChapterRecord[];
  hiddenBuiltinIds: string[];
  error?: string;
}> {
  const res = await apiFetch<{
    chapters: PublishedChapterRecord[];
    hiddenBuiltinIds?: string[];
  }>('/api/chapters/published');
  return {
    chapters: res.data?.chapters ?? [],
    hiddenBuiltinIds: res.data?.hiddenBuiltinIds ?? [],
    error: res.error,
  };
}

export async function hideBuiltinChapter(id: string): Promise<{
  ok?: boolean;
  hiddenBuiltinIds?: string[];
  error?: string;
}> {
  const res = await apiFetch<{ ok: boolean; hiddenBuiltinIds: string[] }>(
    '/api/admin/builtin-chapters/hide',
    {
      method: 'POST',
      body: JSON.stringify({ id }),
    }
  );
  return {
    ok: res.data?.ok,
    hiddenBuiltinIds: res.data?.hiddenBuiltinIds,
    error: res.error,
  };
}

export async function uploadChapterImage(params: {
  filename: string;
  dataUrl: string;
}): Promise<{ url?: string; filename?: string; error?: string }> {
  const res = await apiFetch<{ url: string; filename: string }>(
    '/api/admin/upload-image',
    {
      method: 'POST',
      body: JSON.stringify(params),
    }
  );
  return { url: res.data?.url, filename: res.data?.filename, error: res.error };
}

export async function createEasyChapter(params: {
  id?: string;
  subjectId: string;
  classLevel: ClassLevel;
  chapterNumber: number;
  term: string;
  ribbon: string | null;
  kind: 'chapter' | 'poem';
  title: string;
  subtitle: string;
  emoji: string;
  storyText: string;
  imageUrls: string[];
  croppedIllustrations?: { label: string; url: string }[];
  wordMeanings?: ExtractedWordMeaning[];
  activities?: ExtractedQuizActivity[];
  examQuestions?: ExtractedExamQuestion[];
  targetModules: ('learn' | 'practice' | 'challenge' | 'exam' | 'ai-tutor')[];
  isPublished: boolean;
}): Promise<{ item?: Record<string, unknown>; error?: string }> {
  const res = await apiFetch<{ item: Record<string, unknown> }>(
    '/api/admin/chapters/easy',
    {
      method: 'POST',
      body: JSON.stringify(params),
    }
  );
  return { item: res.data?.item, error: res.error };
}

export async function updateEasyChapter(
  id: string,
  params: {
    subjectId?: string;
    classLevel?: ClassLevel;
    chapterNumber?: number;
    term?: string;
    ribbon?: string | null;
    kind?: 'chapter' | 'poem';
    title?: string;
    subtitle?: string;
    emoji?: string;
    storyText?: string;
    imageUrls?: string[];
    targetModules?: ('learn' | 'practice' | 'challenge' | 'exam' | 'ai-tutor')[];
    isPublished?: boolean;
  }
): Promise<{ item?: Record<string, unknown>; error?: string }> {
  const res = await apiFetch<{ item: Record<string, unknown> }>(
    `/api/admin/chapters/easy/${encodeURIComponent(id)}`,
    {
      method: 'PATCH',
      body: JSON.stringify(params),
    }
  );
  return { item: res.data?.item, error: res.error };
}

export async function deleteAcademicItem(
  entity: AcademicEntity,
  id: string
): Promise<{ ok?: boolean; error?: string }> {
  const res = await apiFetch<{ ok: boolean }>(
    `/api/admin/academic/${entity}/${encodeURIComponent(id)}`,
    { method: 'DELETE' }
  );
  return { ok: res.data?.ok, error: res.error };
}
