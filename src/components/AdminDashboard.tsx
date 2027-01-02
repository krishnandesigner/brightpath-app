import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Copy,
  FileText,
  FolderOpen,
  Home,
  KeyRound,
  LayoutGrid,
  Link2,
  Loader2,
  LogOut,
  Mail,
  RefreshCw,
  Settings,
  ShieldCheck,
  UserPlus,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { AdminAcademicManager } from './AdminAcademicManager';
import {
  createAdminUser,
  deleteAdminUser,
  fetchAcademicCatalog,
  fetchAdminOverview,
  fetchAdminRegistrations,
  fetchAdminUsers,
  fetchAiStatus,
  fetchAuditLogs,
  linkParentStudent,
  resetAdminUserAccess,
  reviewRegistrationRequest,
  saveAiApiKey,
  updateAdminSettings,
  updateAdminUser,
  type AcademicCatalog,
  type AcademicEntity,
  type AdminOverview,
  type AuditLogItem,
  type AuthUser,
  type InvitationInfo,
  type ParentStudentLink,
  type RegistrationRequestItem,
  type UserRole,
} from '../services/apiClient';

interface AdminDashboardProps {
  currentUser: AuthUser;
  onBack: () => void;
  onLogout?: () => void;
}

type AdminTab = 'overview' | 'users' | 'registrations' | 'academic' | 'audit' | 'settings';

const ROLE_OPTIONS: { value: UserRole; label: string }[] = [
  { value: 'student', label: 'Student' },
  { value: 'parent', label: 'Parent' },
  { value: 'teacher', label: 'Teacher' },
  { value: 'admin', label: 'Admin' },
  { value: 'super_admin', label: 'Super Admin' },
];

const AVATARS = ['🦄', '🦋', '🐼', '🦊', '🐰', '⭐', '👩‍🏫', '👨‍💼'];

function buildClientSetupUrl(invitation: InvitationInfo): string {
  return `${window.location.origin}/?setup=${encodeURIComponent(invitation.token)}`;
}

function formatShortDate(iso?: string): string {
  if (!iso) return '—';
  const d = new Date(iso.includes('T') ? iso : `${iso.replace(' ', 'T')}Z`);
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function buildCalendarGrid(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay(); // 0=Sun..6=Sat
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();
  const cells: { day: number; inMonth: boolean; dateKey: string }[] = [];

  for (let i = firstDay - 1; i >= 0; i -= 1) {
    const d = prevMonthDays - i;
    const prevDate = new Date(year, month - 1, d);
    cells.push({
      day: d,
      inMonth: false,
      dateKey: `${prevDate.getFullYear()}-${prevDate.getMonth()}-${d}`,
    });
  }
  for (let d = 1; d <= daysInMonth; d += 1) {
    cells.push({ day: d, inMonth: true, dateKey: `${year}-${month}-${d}` });
  }
  while (cells.length % 7 !== 0) {
    const d = cells.length - firstDay - daysInMonth + 1;
    const nextDate = new Date(year, month + 1, d);
    cells.push({
      day: d,
      inMonth: false,
      dateKey: `${nextDate.getFullYear()}-${nextDate.getMonth()}-${d}`,
    });
  }
  return cells;
}

const DEFAULT_TODOS = [
  { id: 't1', text: 'Create student & teacher accounts', done: false },
  { id: 't2', text: 'Link parent accounts to students', done: false },
  { id: 't3', text: 'Review pending registration requests', done: false },
  { id: 't4', text: 'Upload upcoming chapter quizzes & exams', done: false },
  { id: 't5', text: 'Check academic year & class sections', done: true },
  { id: 't6', text: 'Review admin audit logs regularly', done: false },
];

export function AdminDashboard({ currentUser, onBack, onLogout }: AdminDashboardProps) {
  const isAdmin = currentUser.role === 'super_admin' || currentUser.role === 'admin';
  const [tab, setTab] = useState<AdminTab>(isAdmin ? 'overview' : 'academic');
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [overview, setOverview] = useState<AdminOverview | null>(null);
  const [users, setUsers] = useState<AuthUser[]>([]);
  const [parentLinks, setParentLinks] = useState<ParentStudentLink[]>([]);
  const [registrations, setRegistrations] = useState<RegistrationRequestItem[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogItem[]>([]);
  const [catalog, setCatalog] = useState<AcademicCatalog | null>(null);

  // Create User form / modal state
  const [showCreateUser, setShowCreateUser] = useState(false);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newRole, setNewRole] = useState<UserRole>('student');
  const [newClassId, setNewClassId] = useState('');
  const [newAvatar, setNewAvatar] = useState('🦄');
  const [newTempPassword, setNewTempPassword] = useState('');
  const [newConfirmPassword, setNewConfirmPassword] = useState('');

  // Edit User state (Super Admin can update name, role, class & password)
  const [editingUser, setEditingUser] = useState<AuthUser | null>(null);
  const [editName, setEditName] = useState('');
  const [editRole, setEditRole] = useState<UserRole>('student');
  const [editClassId, setEditClassId] = useState('');
  const [editPassword, setEditPassword] = useState('');
  const [editConfirmPassword, setEditConfirmPassword] = useState('');
  const [savingUserEdit, setSavingUserEdit] = useState(false);
  const [generatedInvite, setGeneratedInvite] = useState<{
    email: string;
    url: string;
    expiresAt: string;
  } | null>(null);

  // Parent-student link state
  const [linkParentId, setLinkParentId] = useState('');
  const [linkStudentId, setLinkStudentId] = useState('');

  // Registration review notes
  const [reviewNotes, setReviewNotes] = useState<Record<string, string>>({});

  // Academic section target (allows one-click jumps from Dashboard Overview)
  const [academicFocusEntity, setAcademicFocusEntity] = useState<AcademicEntity>('chapters');

  // Gemini AI config state (in-UI setup inside Settings)
  const [aiStatus, setAiStatus] = useState<{ configured: boolean; model: string }>({
    configured: false,
    model: 'gemini-3.5-flash-lite',
  });
  const [geminiKeyInput, setGeminiKeyInput] = useState('');
  const [savingAiKey, setSavingAiKey] = useState(false);

  useEffect(() => {
    fetchAiStatus().then(setAiStatus);
  }, []);

  const handleSaveAiKey = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingAiKey(true);
    setError(null);
    try {
      const res = await saveAiApiKey({ apiKey: geminiKeyInput });
      if (res.error) setError(res.error);
      else {
        setAiStatus({ configured: true, model: res.model ?? 'gemini-3.5-flash-lite' });
        setGeminiKeyInput('');
        flash('Gemini API key saved! AI auto-extraction is now LIVE.');
      }
    } finally {
      setSavingAiKey(false);
    }
  };

  const openAcademicEntity = (entity: AcademicEntity) => {
    setAcademicFocusEntity(entity);
    setTab('academic');
  };

  // Calendar state
  const today = useMemo(() => new Date(), []);
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const [calYear, setCalYear] = useState(today.getFullYear());

  // Admin checklist state
  const [todos, setTodos] = useState(DEFAULT_TODOS);
  const [newTodoText, setNewTodoText] = useState('');
  const [addingTodo, setAddingTodo] = useState(false);

  const flash = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3500);
  };

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [ovRes, catRes] = await Promise.all([
        fetchAdminOverview(),
        fetchAcademicCatalog(),
      ]);
      if (ovRes.data) setOverview(ovRes.data);
      if (ovRes.error) setError(ovRes.error);
      if (catRes.data) {
        setCatalog(catRes.data);
      }
      if (isAdmin) {
        const [uRes, rRes, aRes] = await Promise.all([
          fetchAdminUsers(),
          fetchAdminRegistrations(),
          fetchAuditLogs(),
        ]);
        setUsers(uRes.users);
        setParentLinks(uRes.parentLinks);
        setRegistrations(rRes.registrations);
        setAuditLogs(aRes.logs);
      }
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const handleTogglePublicReg = async () => {
    if (!overview) return;
    const next = !overview.publicRegistrationEnabled;
    const res = await updateAdminSettings({ publicRegistrationEnabled: next });
    if (res.error) setError(res.error);
    else {
      setOverview({ ...overview, publicRegistrationEnabled: next });
      flash(`Public registration ${next ? 'ENABLED (Pending Approval)' : 'DISABLED'}.`);
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (newRole === 'student') {
      if (!newClassId) {
        setError('Please select a Class (Class 1–5) for the student.');
        return;
      }
      if (newTempPassword.length < 6) {
        setError('Password is mandatory for student accounts (minimum 6 characters).');
        return;
      }
      if (newTempPassword !== newConfirmPassword) {
        setError('Password and Confirm Password do not match.');
        return;
      }
    }
    const res = await createAdminUser({
      fullName: newName,
      email: newEmail,
      role: newRole,
      classId: newRole === 'student' ? newClassId || null : null,
      avatarEmoji: newAvatar,
      tempPassword: newTempPassword || undefined,
      confirmPassword: newConfirmPassword || undefined,
    });
    if (res.error) {
      setError(res.error);
      return;
    }
    if (res.invitation && res.user) {
      setGeneratedInvite({
        email: res.user.email,
        url: buildClientSetupUrl(res.invitation),
        expiresAt: res.invitation.expiresAt,
      });
    }
    setNewName('');
    setNewEmail('');
    setNewTempPassword('');
    setNewConfirmPassword('');
    setNewClassId('');
    setShowCreateUser(false);
    flash(
      newRole === 'student'
        ? `Student account created! Login with Email + Assigned Class + Password.`
        : 'User created in central database.'
    );
    loadAll();
  };

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text).then(
      () => flash('Link copied to clipboard!'),
      () => flash('Select and copy the link manually.')
    );
  };

  const openEditUser = (usr: AuthUser) => {
    setError(null);
    setEditingUser(usr);
    setEditName(usr.fullName);
    setEditRole(usr.role);
    setEditClassId(usr.classId ?? '');
    setEditPassword('');
    setEditConfirmPassword('');
    setShowCreateUser(false);
  };

  const handleSaveUserEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    setError(null);
    if (!editName.trim()) {
      setError('Name is required.');
      return;
    }
    if (editRole === 'student' && !editClassId) {
      setError('Please select a Class (Class 1–5) for the student.');
      return;
    }
    if (editPassword.length > 0) {
      if (editPassword.length < 6) {
        setError('New password must be at least 6 characters.');
        return;
      }
      if (editPassword !== editConfirmPassword) {
        setError('New password and Confirm Password do not match.');
        return;
      }
    }
    setSavingUserEdit(true);
    try {
      const res = await updateAdminUser(editingUser.id, {
        fullName: editName.trim(),
        role: editRole,
        classId: editRole === 'student' ? editClassId : null,
        ...(editPassword.length > 0
          ? { password: editPassword, confirmPassword: editConfirmPassword }
          : {}),
      });
      if (res.error) {
        setError(res.error);
        return;
      }
      flash(
        editPassword.length > 0
          ? `Updated ${editName.trim()} (class & password saved).`
          : `Updated ${editName.trim()}.`
      );
      setEditingUser(null);
      setEditPassword('');
      setEditConfirmPassword('');
      loadAll();
    } finally {
      setSavingUserEdit(false);
    }
  };

  const handleResetAccess = async (usr: AuthUser) => {
    const res = await resetAdminUserAccess(usr.id);
    if (res.error) setError(res.error);
    else if (res.invitation) {
      setGeneratedInvite({
        email: usr.email,
        url: buildClientSetupUrl(res.invitation),
        expiresAt: res.invitation.expiresAt,
      });
      flash(`Password reset link generated for ${usr.fullName}.`);
    }
  };

  const handleUserStatusToggle = async (usr: AuthUser) => {
    const nextStatus = usr.status === 'active' ? 'inactive' : 'active';
    const res = await updateAdminUser(usr.id, { status: nextStatus });
    if (res.error) setError(res.error);
    else {
      flash(`${usr.fullName} is now ${nextStatus}.`);
      loadAll();
    }
  };

  const handleDeleteUser = async (usr: AuthUser) => {
    if (usr.status !== 'inactive') {
      setError('Deactivate this user before deleting.');
      return;
    }
    const confirmed = window.confirm(
      `Permanently delete "${usr.fullName}" (${usr.email})? This will remove their account and progress data and cannot be undone.`
    );
    if (!confirmed) return;
    const res = await deleteAdminUser(usr.id);
    if (res.error) setError(res.error);
    else {
      if (editingUser?.id === usr.id) setEditingUser(null);
      flash(`Deleted ${usr.fullName}.`);
      loadAll();
    }
  };

  const handleUserRoleChange = async (usr: AuthUser, role: UserRole) => {
    const res = await updateAdminUser(usr.id, { role });
    if (res.error) setError(res.error);
    else {
      flash(`Updated role for ${usr.fullName} to ${role}.`);
      loadAll();
    }
  };

  const handleUserClassChange = async (usr: AuthUser, classId: string) => {
    const res = await updateAdminUser(usr.id, { classId: classId || null });
    if (res.error) setError(res.error);
    else {
      flash(`Updated class for ${usr.fullName}.`);
      loadAll();
    }
  };

  const handleLinkParent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!linkParentId || !linkStudentId) return;
    const res = await linkParentStudent({
      parentId: linkParentId,
      studentId: linkStudentId,
      relationship: 'Parent',
    });
    if (res.error) setError(res.error);
    else {
      flash('Parent linked to student.');
      setLinkParentId('');
      setLinkStudentId('');
      loadAll();
    }
  };

  const handleReviewRegistration = async (
    reqItem: RegistrationRequestItem,
    decision: 'approve' | 'reject'
  ) => {
    const res = await reviewRegistrationRequest({
      requestId: reqItem.id,
      decision,
      note: reviewNotes[reqItem.id] || undefined,
    });
    if (res.error) setError(res.error);
    else {
      flash(`${reqItem.full_name} ${decision === 'approve' ? 'approved' : 'rejected'}.`);
      loadAll();
    }
  };

  const activityDates = useMemo(() => {
    const set = new Set<string>();
    const addDate = (iso?: string) => {
      if (!iso) return;
      const d = new Date(iso.includes('T') ? iso : `${iso.replace(' ', 'T')}Z`);
      if (!Number.isNaN(d.getTime())) {
        set.add(`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`);
      }
    };
    users.forEach((u) => addDate(u.createdAt));
    registrations.forEach((r) => addDate(r.created_at));
    auditLogs.forEach((l) => addDate(l.created_at));
    return set;
  }, [auditLogs, registrations, users]);

  const calendarCells = useMemo(
    () => buildCalendarGrid(calYear, calMonth),
    [calMonth, calYear]
  );
  const monthLabel = new Date(calYear, calMonth, 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
  const todayKey = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;

  const classOptions = (catalog?.classes ?? []) as {
    id: string;
    level: number;
    name: string;
    section: string;
  }[];
  const parentUsers = users.filter((u) => u.role === 'parent');
  const studentUsers = users.filter((u) => u.role === 'student' && u.status === 'active');

  const academicTotal =
    (overview?.counts.chapters ?? 0) +
    (overview?.counts.quizzes ?? 0) +
    (overview?.counts.exams ?? 0);

  const navItems: {
    id: AdminTab;
    label: string;
    icon: typeof LayoutGrid;
    show: boolean;
    badge?: number;
  }[] = [
    { id: 'overview', label: 'Dashboard', icon: FileText, show: isAdmin },
    { id: 'users', label: 'Users', icon: Users, show: isAdmin },
    {
      id: 'registrations',
      label: 'Approvals',
      icon: Mail,
      show: isAdmin,
      badge: overview?.counts.pendingRegistrations,
    },
    { id: 'academic', label: 'Academic', icon: FolderOpen, show: true },
    { id: 'audit', label: 'Audit Logs', icon: ClipboardList, show: isAdmin },
  ];

  const pageTitle =
    tab === 'overview'
      ? 'Dashboard'
      : tab === 'users'
        ? 'Users'
        : tab === 'registrations'
          ? 'Approvals'
          : tab === 'academic'
            ? 'Academic Content'
            : tab === 'audit'
              ? 'Audit Logs'
              : 'Settings';

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#F7F9FA] text-[#111827] md:flex-row">
      {/* Left Labeled Sidebar */}
      <aside className="flex shrink-0 flex-col gap-3 border-b border-[#E6EBEE] bg-white px-4 py-3 md:sticky md:top-0 md:h-screen md:w-[228px] md:justify-between md:border-r md:border-b-0 md:px-4 md:py-5">
        <div className="flex flex-col gap-3 md:gap-4">
          {/* Top Brand */}
          <div className="flex items-center justify-between gap-2 md:flex-col md:items-stretch md:gap-4">
            <button
              type="button"
              onClick={() => setTab(isAdmin ? 'overview' : 'academic')}
              className="flex items-center gap-2.5 text-left transition hover:opacity-90"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-white">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-sm font-extrabold leading-tight text-[#111827]">
                  BrightPath
                </span>
                <span className="block text-[10px] font-semibold text-[#6B7280]">
                  Admin Console
                </span>
              </span>
            </button>
          </div>

          {/* Main Section Links with Labels */}
          <nav className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar md:flex-col md:items-stretch md:gap-1 md:overflow-visible md:pb-0">
            {navItems
              .filter((item) => item.show)
              .map(({ id, label, icon: Icon, badge }) => {
                const active = tab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setTab(id)}
                    aria-label={label}
                    className={`relative flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-xs font-bold transition md:w-full ${
                      active
                        ? 'bg-[#E9F6F1] text-[#139B72]'
                        : 'text-[#4B5563] hover:bg-[#F3F6F8] hover:text-[#111827]'
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0" strokeWidth={active ? 2.2 : 1.8} />
                    <span className="whitespace-nowrap">{label}</span>
                    {badge && badge > 0 ? (
                      <span className="ml-auto flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#E11D48] px-1.5 text-[10px] font-extrabold text-white">
                        {badge}
                      </span>
                    ) : null}
                  </button>
                );
              })}
          </nav>
        </div>

        {/* Bottom Utility Links + User Card */}
        <div className="hidden border-t border-[#EEF2F5] pt-3 md:flex md:flex-col md:gap-1">
          <button
            type="button"
            onClick={onBack}
            className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#4B5563] transition hover:bg-[#F3F6F8] hover:text-[#111827]"
          >
            <Home className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} />
            <span>App Home</span>
          </button>
          {isAdmin && (
            <button
              type="button"
              onClick={() => setTab('settings')}
              className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold transition ${
                tab === 'settings'
                  ? 'bg-[#E9F6F1] text-[#139B72]'
                  : 'text-[#4B5563] hover:bg-[#F3F6F8] hover:text-[#111827]'
              }`}
            >
              <Settings className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} />
              <span>Settings</span>
            </button>
          )}
          {onLogout && (
            <button
              type="button"
              onClick={onLogout}
              className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-bold text-[#C53030] transition hover:bg-[#FEF2F2]"
            >
              <LogOut className="h-[18px] w-[18px] shrink-0" strokeWidth={1.8} />
              <span>Log Out</span>
            </button>
          )}
          <div className="mt-2 flex items-center gap-2.5 rounded-xl bg-[#F7F9FA] px-2.5 py-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-base">
              {currentUser.avatarEmoji}
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-extrabold text-[#111827]">
                {currentUser.fullName}
              </p>
              <p className="truncate text-[10px] font-medium text-[#6B7280] capitalize">
                {currentUser.role.replace('_', ' ')}
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Full-Width Content Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Clean Header Bar */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6EBEE] bg-white px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#111827]">
              {pageTitle}
            </h1>
            <span className="hidden rounded-full bg-[#F3F6F8] px-2.5 py-0.5 text-[11px] font-bold text-[#4B5563] sm:inline-flex">
              {currentUser.fullName} · {currentUser.role.replace('_', ' ').toUpperCase()}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {isAdmin && (
              <button
                type="button"
                onClick={() => setTab('settings')}
                aria-label="Settings"
                className="inline-flex items-center justify-center rounded-xl border border-[#E2E8F0] bg-white p-2 text-[#374151] transition hover:bg-[#F8FAFC] md:hidden"
              >
                <Settings className="h-4 w-4 text-[#139B72]" />
              </button>
            )}
            <button
              type="button"
              onClick={loadAll}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-bold text-[#374151] transition hover:bg-[#F8FAFC]"
            >
              {loading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#139B72]" />
              ) : (
                <RefreshCw className="h-3.5 w-3.5 text-[#139B72]" />
              )}
              Refresh
            </button>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-bold text-[#374151] transition hover:bg-[#F8FAFC]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              App Home
            </button>
          </div>
        </header>

        <div className="flex-1 p-3 sm:p-4">
          {/* Feedback Banners */}
          {toast && (
            <div className="mb-4 flex items-center gap-2 rounded-2xl border border-[#B9E3D3] bg-[#EAF8F2] px-4 py-3 text-xs font-bold text-[#0F6E50]">
              <CheckCircle2 className="h-4 w-4 shrink-0" /> {toast}
            </div>
          )}
          {error && (
            <div className="mb-4 flex items-center justify-between gap-2 rounded-2xl border border-[#F5C2C0] bg-[#FEF2F2] px-4 py-3 text-xs font-bold text-[#C53030]">
              <span>{error}</span>
              <button type="button" onClick={() => setError(null)}>
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

          {/* Invitation / Reset Link Banner */}
          {generatedInvite && (
            <div className="mb-5 rounded-2xl border border-[#B9E3D3] bg-[#EAF8F2] p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-1.5 text-xs font-extrabold text-[#0F6E50]">
                    <KeyRound className="h-4 w-4" /> Password Setup Link Ready (
                    {generatedInvite.email})
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#286B56]">
                    Expires {new Date(generatedInvite.expiresAt).toLocaleString()}.
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <input
                      readOnly
                      value={generatedInvite.url}
                      className="min-w-[240px] flex-1 rounded-xl border border-[#B9E3D3] bg-white px-3 py-2 font-mono text-xs text-[#111827]"
                    />
                    <button
                      type="button"
                      onClick={() => handleCopy(generatedInvite.url)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#139B72] px-4 py-2 text-xs font-extrabold text-white hover:bg-[#0F8360]"
                    >
                      <Copy className="h-3.5 w-3.5" /> Copy Link
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setGeneratedInvite(null)}
                  className="text-[#0F6E50]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* ==================== OVERVIEW TAB (Reference Layout) ==================== */}
          {tab === 'overview' && overview && (
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
              {/* Left Wide Column: 2x2 Cards + Table */}
              <div className="space-y-6 xl:col-span-8">
                {/* 2x2 KPI + Emerald CTA Grid */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Card 1: Users */}
                  <div className="flex flex-col justify-between rounded-2xl border border-[#E6EBEE] bg-white p-6 shadow-[0_2px_10px_rgba(17,24,39,0.03)]">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#111827]">Users</span>
                      <button
                        type="button"
                        onClick={() => setTab('users')}
                        className="text-xs font-bold text-[#139B72] hover:underline"
                      >
                        Open
                      </button>
                    </div>
                    <p className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#111827]">
                      {overview.counts.users}
                    </p>
                    <p className="mt-2 text-xs font-medium text-[#6B7280]">
                      {overview.counts.students} active student
                      {overview.counts.students === 1 ? '' : 's'} registered
                    </p>
                  </div>

                  {/* Card 2: Pending Approvals */}
                  <div className="flex flex-col justify-between rounded-2xl border border-[#E6EBEE] bg-white p-6 shadow-[0_2px_10px_rgba(17,24,39,0.03)]">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#111827]">Approvals</span>
                      <button
                        type="button"
                        onClick={() => setTab('registrations')}
                        className="text-xs font-bold text-[#139B72] hover:underline"
                      >
                        Open
                      </button>
                    </div>
                    <p className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#111827]">
                      {overview.counts.pendingRegistrations}
                    </p>
                    <p className="mt-2 text-xs font-medium text-[#6B7280]">
                      Public registration is{' '}
                      <strong className="text-[#111827]">
                        {overview.publicRegistrationEnabled ? 'ON' : 'OFF'}
                      </strong>
                    </p>
                  </div>

                  {/* Card 3: Academic Content */}
                  <div className="flex flex-col justify-between rounded-2xl border border-[#E6EBEE] bg-white p-6 shadow-[0_2px_10px_rgba(17,24,39,0.03)]">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#111827]">
                        Academic content
                      </span>
                      <button
                        type="button"
                        onClick={() => setTab('academic')}
                        className="text-xs font-bold text-[#139B72] hover:underline"
                      >
                        Open
                      </button>
                    </div>
                    <p className="mt-4 font-display text-4xl font-extrabold tracking-tight text-[#111827]">
                      {academicTotal}
                    </p>
                    <p className="mt-2 text-xs font-medium text-[#6B7280]">
                      {overview.counts.chapters} chapters · {overview.counts.quizzes} quizzes ·{' '}
                      {overview.counts.exams} exams
                    </p>
                  </div>

                  {/* Card 4: Emerald Academic Content CTA Card */}
                  <div className="flex flex-col justify-between rounded-2xl bg-[#139B72] p-6 text-white shadow-[0_8px_22px_rgba(19,155,114,0.22)]">
                    <div>
                      <h2 className="font-display text-base font-extrabold">
                        Add academic content
                      </h2>
                      <p className="mt-1 text-xs font-medium text-white/85">
                        Add new chapters, lessons, quizzes, and exams without code
                      </p>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => openAcademicEntity('chapters')}
                        className="rounded-full bg-white px-4 py-2 text-xs font-extrabold text-[#139B72] transition hover:bg-[#EAF8F2]"
                      >
                        + New Chapter
                      </button>
                      <button
                        type="button"
                        onClick={() => openAcademicEntity('lessons')}
                        className="rounded-full bg-white/15 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-white/25"
                      >
                        + Lesson
                      </button>
                      <button
                        type="button"
                        onClick={() => openAcademicEntity('quizzes')}
                        className="rounded-full bg-white/15 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-white/25"
                      >
                        + Quiz
                      </button>
                      <button
                        type="button"
                        onClick={() => openAcademicEntity('exams')}
                        className="rounded-full bg-white/15 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-white/25"
                      >
                        + Exam
                      </button>
                    </div>
                  </div>
                </div>

                {/* Recent Users & Registrations Table */}
                <div className="rounded-2xl border border-[#E6EBEE] bg-white shadow-[0_2px_10px_rgba(17,24,39,0.03)]">
                  <div className="flex items-center justify-between px-6 py-4">
                    <h2 className="font-display text-sm font-extrabold text-[#111827]">
                      Registered accounts
                    </h2>
                    <button
                      type="button"
                      onClick={() => setTab('users')}
                      className="text-xs font-bold text-[#139B72] hover:underline"
                    >
                      Open all
                    </button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-y border-[#EEF2F5] bg-[#FAFCFD] text-[10px] font-bold tracking-wider text-[#8B95A1] uppercase">
                          <th className="px-6 py-2.5">Name</th>
                          <th className="px-4 py-2.5">Role</th>
                          <th className="px-4 py-2.5">Status</th>
                          <th className="px-6 py-2.5 text-right">Created</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F1F5F8]">
                        {users.slice(0, 8).map((u) => (
                          <tr key={u.id} className="transition hover:bg-[#FAFCFD]">
                            <td className="px-6 py-3">
                              <div className="flex items-center gap-2.5">
                                <span className="text-base">{u.avatarEmoji}</span>
                                <div>
                                  <p className="font-bold text-[#111827]">{u.fullName}</p>
                                  <p className="text-[11px] text-[#6B7280]">{u.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3 font-medium text-[#374151] capitalize">
                              {u.role.replace('_', ' ')}
                            </td>
                            <td className="px-4 py-3">
                              <span
                                className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-extrabold capitalize ${
                                  u.status === 'active'
                                    ? 'bg-[#EAF8F2] text-[#0F6E50]'
                                    : u.status === 'pending'
                                      ? 'bg-[#FEF9E6] text-[#8A6116]'
                                      : 'bg-[#FEF2F2] text-[#C53030]'
                                }`}
                              >
                                {u.status}
                              </span>
                            </td>
                            <td className="px-6 py-3 text-right font-medium text-[#6B7280]">
                              {formatShortDate(u.createdAt)}
                            </td>
                          </tr>
                        ))}
                        {users.length === 0 && (
                          <tr>
                            <td colSpan={4} className="px-6 py-8 text-center text-[#6B7280]">
                              No users found.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Right Column: Calendar + Admin To-do List */}
              <div className="xl:col-span-4">
                <div className="rounded-2xl border border-[#E6EBEE] bg-white p-6 shadow-[0_2px_10px_rgba(17,24,39,0.03)]">
                  {/* Calendar Header */}
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-sm font-extrabold text-[#111827]">
                      Calendar
                    </h2>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          if (calMonth === 0) {
                            setCalMonth(11);
                            setCalYear((y) => y - 1);
                          } else {
                            setCalMonth((m) => m - 1);
                          }
                        }}
                        className="rounded-lg p-1 text-[#6B7280] hover:bg-[#F3F6F8]"
                        aria-label="Previous month"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (calMonth === 11) {
                            setCalMonth(0);
                            setCalYear((y) => y + 1);
                          } else {
                            setCalMonth((m) => m + 1);
                          }
                        }}
                        className="rounded-lg p-1 text-[#6B7280] hover:bg-[#F3F6F8]"
                        aria-label="Next month"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <p className="mt-1 text-[11px] font-bold tracking-wider text-[#6B7280] uppercase">
                    {monthLabel}
                  </p>

                  {/* Day Labels */}
                  <div className="mt-4 grid grid-cols-7 gap-y-2 text-center text-[10px] font-bold text-[#9CA3AF]">
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, idx) => (
                      <span key={idx}>{d}</span>
                    ))}
                  </div>

                  {/* Calendar Dates */}
                  <div className="mt-2 grid grid-cols-7 gap-y-2 text-center text-xs">
                    {calendarCells.map((cell) => {
                      const isToday = cell.dateKey === todayKey;
                      const hasEvent = activityDates.has(cell.dateKey);
                      return (
                        <div key={cell.dateKey} className="flex flex-col items-center">
                          <span
                            className={`flex h-8 w-8 items-center justify-center rounded-full font-semibold transition ${
                              isToday
                                ? 'bg-[#139B72] font-extrabold text-white'
                                : cell.inMonth
                                  ? 'text-[#1F2937]'
                                  : 'text-[#CBD5E1]'
                            }`}
                          >
                            {cell.day}
                          </span>
                          <span
                            className={`mt-0.5 h-1 w-1 rounded-full ${
                              hasEvent
                                ? isToday
                                  ? 'bg-[#139B72]'
                                  : 'bg-[#139B72]'
                                : 'bg-transparent'
                            }`}
                          />
                        </div>
                      );
                    })}
                  </div>

                  {/* To-do List */}
                  <div className="mt-7 border-t border-[#EEF2F5] pt-5">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display text-sm font-extrabold text-[#111827]">
                        To do list
                      </h3>
                      <button
                        type="button"
                        onClick={() => setAddingTodo((v) => !v)}
                        className="text-xs font-bold text-[#139B72] hover:underline"
                      >
                        Add more
                      </button>
                    </div>

                    {addingTodo && (
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!newTodoText.trim()) return;
                          setTodos((prev) => [
                            { id: `t-${Date.now()}`, text: newTodoText.trim(), done: false },
                            ...prev,
                          ]);
                          setNewTodoText('');
                          setAddingTodo(false);
                        }}
                        className="mt-3 flex gap-2"
                      >
                        <input
                          value={newTodoText}
                          onChange={(e) => setNewTodoText(e.target.value)}
                          placeholder="New admin task..."
                          className="flex-1 rounded-lg border border-[#DCE3EC] px-2.5 py-1.5 text-xs focus:border-[#139B72] focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="rounded-lg bg-[#139B72] px-3 py-1.5 text-xs font-bold text-white"
                        >
                          Add
                        </button>
                      </form>
                    )}

                    <ul className="mt-3.5 space-y-2.5">
                      {todos.map((item) => (
                        <li key={item.id} className="flex items-start gap-2.5 text-xs">
                          <button
                            type="button"
                            onClick={() =>
                              setTodos((prev) =>
                                prev.map((t) =>
                                  t.id === item.id ? { ...t, done: !t.done } : t
                                )
                              )
                            }
                            aria-label={`Toggle ${item.text}`}
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${
                              item.done
                                ? 'border-[#139B72] bg-[#139B72] text-white'
                                : 'border-[#CBD5E1] bg-white hover:border-[#139B72]'
                            }`}
                          >
                            {item.done && <Check className="h-3 w-3" strokeWidth={3} />}
                          </button>
                          <span
                            className={`leading-snug ${
                              item.done ? 'text-[#9CA3AF] line-through' : 'text-[#374151]'
                            }`}
                          >
                            {item.text}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== USERS TAB ==================== */}
          {tab === 'users' && isAdmin && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-medium text-[#6B7280]">
                  Manage all accounts stored in the central BrightPath database ({users.length}{' '}
                  total).
                </p>
                <button
                  type="button"
                  onClick={() => setShowCreateUser((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#139B72] px-5 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#0F8360]"
                >
                  <UserPlus className="h-4 w-4" /> Create User
                </button>
              </div>

              {showCreateUser && (
                <form
                  onSubmit={handleCreateUser}
                  className="space-y-3 rounded-2xl border border-[#B9E3D3] bg-white p-5 shadow-sm"
                >
                  <h3 className="font-display text-sm font-extrabold text-[#111827]">
                    {newRole === 'student'
                      ? 'Create Student Account'
                      : 'Create Account & Generate Invite Link'}
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <div>
                      <label className="mb-1 block text-[10.5px] font-bold text-[#4B5563]">
                        {newRole === 'student' ? 'Student Name *' : 'Full Name *'}
                      </label>
                      <input
                        required
                        placeholder="e.g. Avanthika Krishna"
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        className="w-full rounded-xl border border-[#DCE3EC] px-3.5 py-2 text-xs font-semibold focus:border-[#139B72] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10.5px] font-bold text-[#4B5563]">
                        Email ID *
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="student@example.com"
                        value={newEmail}
                        onChange={(e) => setNewEmail(e.target.value)}
                        className="w-full rounded-xl border border-[#DCE3EC] px-3.5 py-2 text-xs font-semibold focus:border-[#139B72] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[10.5px] font-bold text-[#4B5563]">
                        Role *
                      </label>
                      <select
                        value={newRole}
                        onChange={(e) => setNewRole(e.target.value as UserRole)}
                        className="w-full rounded-xl border border-[#DCE3EC] px-3.5 py-2 text-xs font-semibold focus:border-[#139B72] focus:outline-none"
                      >
                        {ROLE_OPTIONS.filter(
                          (r) => r.value !== 'super_admin' || currentUser.role === 'super_admin'
                        ).map((r) => (
                          <option key={r.value} value={r.value}>
                            {r.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    {newRole === 'student' && (
                      <div>
                        <label className="mb-1 block text-[10.5px] font-bold text-[#4B5563]">
                          Class *
                        </label>
                        <select
                          required
                          value={newClassId}
                          onChange={(e) => setNewClassId(e.target.value)}
                          className="w-full rounded-xl border border-[#DCE3EC] px-3.5 py-2 text-xs font-semibold focus:border-[#139B72] focus:outline-none"
                        >
                          <option value="">Select class...</option>
                          {classOptions.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                    <div>
                      <label className="mb-1 block text-[10.5px] font-bold text-[#4B5563]">
                        {newRole === 'student' ? 'Password *' : 'Optional Temp Password'}
                      </label>
                      <input
                        type="password"
                        required={newRole === 'student'}
                        minLength={newRole === 'student' ? 6 : undefined}
                        placeholder={
                          newRole === 'student'
                            ? 'Min 6 characters'
                            : 'Optional temp password'
                        }
                        value={newTempPassword}
                        onChange={(e) => setNewTempPassword(e.target.value)}
                        className="w-full rounded-xl border border-[#DCE3EC] px-3.5 py-2 text-xs font-semibold focus:border-[#139B72] focus:outline-none"
                      />
                    </div>
                    {newRole === 'student' && (
                      <div>
                        <label className="mb-1 block text-[10.5px] font-bold text-[#4B5563]">
                          Confirm Password *
                        </label>
                        <input
                          type="password"
                          required
                          minLength={6}
                          placeholder="Re-enter password"
                          value={newConfirmPassword}
                          onChange={(e) => setNewConfirmPassword(e.target.value)}
                          className="w-full rounded-xl border border-[#DCE3EC] px-3.5 py-2 text-xs font-semibold focus:border-[#139B72] focus:outline-none"
                        />
                      </div>
                    )}
                    <div className="sm:col-span-2 lg:col-span-3">
                      <label className="mb-1 block text-[10.5px] font-bold text-[#4B5563]">
                        Avatar
                      </label>
                      <div className="flex items-center gap-1.5">
                        {AVATARS.map((em) => (
                          <button
                            key={em}
                            type="button"
                            onClick={() => setNewAvatar(em)}
                            className={`h-8 w-8 rounded-lg text-base ${
                              newAvatar === em
                                ? 'bg-[#EAF8F2] ring-2 ring-[#139B72]'
                                : 'bg-[#F3F6F8]'
                            }`}
                          >
                            {em}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowCreateUser(false)}
                      className="rounded-xl bg-[#F3F6F8] px-4 py-2 text-xs font-bold text-[#4B5563]"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-xl bg-[#139B72] px-5 py-2 text-xs font-extrabold text-white hover:bg-[#0F8360]"
                    >
                      Save User
                    </button>
                  </div>
                </form>
              )}

              {/* Users Table Card */}
              <div className="overflow-hidden rounded-2xl border border-[#E6EBEE] bg-white shadow-[0_2px_10px_rgba(17,24,39,0.03)]">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#EEF2F5] bg-[#FAFCFD] text-[10px] font-bold tracking-wider text-[#8B95A1] uppercase">
                        <th className="px-6 py-3">User</th>
                        <th className="px-4 py-3">Role</th>
                        <th className="px-4 py-3">Class</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3">XP / Wins</th>
                        <th className="px-6 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F1F5F8]">
                      {users.map((usr) => {
                        const isEditingThis = editingUser?.id === usr.id;
                        const isLockedByOtherEdit = Boolean(editingUser) && !isEditingThis;

                        if (isEditingThis) {
                          return (
                            <tr
                              key={usr.id}
                              className="bg-[#F5FBF8]"
                            >
                              <td colSpan={6} className="px-6 py-4">
                                <form onSubmit={handleSaveUserEdit} className="space-y-3">
                                  <div className="flex items-center justify-between gap-2">
                                    <div className="flex items-center gap-3">
                                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-lg shadow-xs">
                                        {usr.avatarEmoji}
                                      </span>
                                      <div>
                                        <p className="font-display text-sm font-extrabold text-[#111827]">
                                          Edit User — {usr.fullName}
                                        </p>
                                        <p className="text-[11px] font-medium text-[#6B7280]">
                                          {usr.email}
                                        </p>
                                      </div>
                                    </div>
                                    <button
                                      type="button"
                                      onClick={() => setEditingUser(null)}
                                      className="rounded-lg bg-white p-1.5 text-[#6B7280] hover:bg-[#E9EEF2]"
                                      aria-label="Close edit user"
                                    >
                                      <X className="h-4 w-4" />
                                    </button>
                                  </div>
                                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                                    <div>
                                      <label className="mb-1 block text-[10.5px] font-bold text-[#4B5563]">
                                        Name *
                                      </label>
                                      <input
                                        required
                                        value={editName}
                                        onChange={(e) => setEditName(e.target.value)}
                                        className="w-full rounded-xl border border-[#DCE3EC] bg-white px-3.5 py-2 text-xs font-semibold focus:border-[#139B72] focus:outline-none"
                                      />
                                    </div>
                                    <div>
                                      <label className="mb-1 block text-[10.5px] font-bold text-[#4B5563]">
                                        Role *
                                      </label>
                                      <select
                                        value={editRole}
                                        disabled={
                                          usr.role === 'super_admin' &&
                                          currentUser.role !== 'super_admin'
                                        }
                                        onChange={(e) => setEditRole(e.target.value as UserRole)}
                                        className="w-full rounded-xl border border-[#DCE3EC] bg-white px-3.5 py-2 text-xs font-semibold focus:border-[#139B72] focus:outline-none"
                                      >
                                        {ROLE_OPTIONS.filter(
                                          (r) =>
                                            r.value !== 'super_admin' ||
                                            currentUser.role === 'super_admin'
                                        ).map((r) => (
                                          <option key={r.value} value={r.value}>
                                            {r.label}
                                          </option>
                                        ))}
                                      </select>
                                    </div>
                                    {editRole === 'student' && (
                                      <div>
                                        <label className="mb-1 block text-[10.5px] font-bold text-[#4B5563]">
                                          Class *
                                        </label>
                                        <select
                                          required
                                          value={editClassId}
                                          onChange={(e) => setEditClassId(e.target.value)}
                                          className="w-full rounded-xl border border-[#DCE3EC] bg-white px-3.5 py-2 text-xs font-semibold focus:border-[#139B72] focus:outline-none"
                                        >
                                          <option value="">Select class...</option>
                                          {classOptions.map((c) => (
                                            <option key={c.id} value={c.id}>
                                              {c.name}
                                            </option>
                                          ))}
                                        </select>
                                      </div>
                                    )}
                                    <div>
                                      <label className="mb-1 block text-[10.5px] font-bold text-[#4B5563]">
                                        New Password (optional)
                                      </label>
                                      <input
                                        type="password"
                                        minLength={6}
                                        placeholder="Leave blank to keep current"
                                        value={editPassword}
                                        onChange={(e) => setEditPassword(e.target.value)}
                                        className="w-full rounded-xl border border-[#DCE3EC] bg-white px-3.5 py-2 text-xs font-semibold focus:border-[#139B72] focus:outline-none"
                                      />
                                    </div>
                                    <div>
                                      <label className="mb-1 block text-[10.5px] font-bold text-[#4B5563]">
                                        Confirm New Password
                                      </label>
                                      <input
                                        type="password"
                                        minLength={6}
                                        placeholder="Re-enter new password"
                                        value={editConfirmPassword}
                                        onChange={(e) => setEditConfirmPassword(e.target.value)}
                                        className="w-full rounded-xl border border-[#DCE3EC] bg-white px-3.5 py-2 text-xs font-semibold focus:border-[#139B72] focus:outline-none"
                                      />
                                    </div>
                                  </div>
                                  <div className="flex justify-end gap-2 pt-1">
                                    <button
                                      type="button"
                                      onClick={() => setEditingUser(null)}
                                      className="rounded-xl border border-[#DCE3EC] bg-white px-4 py-2 text-xs font-bold text-[#4B5563] hover:bg-[#F3F6F8]"
                                    >
                                      Cancel
                                    </button>
                                    <button
                                      type="submit"
                                      disabled={savingUserEdit}
                                      className="rounded-xl bg-[#139B72] px-5 py-2 text-xs font-extrabold text-white hover:bg-[#0F8360] disabled:opacity-50"
                                    >
                                      {savingUserEdit ? 'Updating...' : 'Update User'}
                                    </button>
                                  </div>
                                </form>
                              </td>
                            </tr>
                          );
                        }

                        return (
                          <tr
                            key={usr.id}
                            className={
                              isLockedByOtherEdit
                                ? 'pointer-events-none select-none opacity-45'
                                : 'hover:bg-[#FAFCFD]'
                            }
                            aria-disabled={isLockedByOtherEdit || undefined}
                          >
                            <td className="px-6 py-3.5">
                              <div className="flex items-center gap-3">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F6F8] text-lg">
                                  {usr.avatarEmoji}
                                </span>
                                <div>
                                  <p className="font-bold text-[#111827]">{usr.fullName}</p>
                                  <p className="text-[11px] text-[#6B7280]">{usr.email}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3.5">
                              <select
                                value={usr.role}
                                disabled
                                onChange={(e) =>
                                  handleUserRoleChange(usr, e.target.value as UserRole)
                                }
                                className="cursor-not-allowed rounded-lg border border-[#E5E9EE] bg-[#F5F7FA] px-2.5 py-1 text-[11px] font-bold text-[#6B7280] transition"
                              >
                                {ROLE_OPTIONS.map((r) => (
                                  <option key={r.value} value={r.value}>
                                    {r.label}
                                  </option>
                                ))}
                              </select>
                            </td>
                            <td className="px-4 py-3.5">
                              {usr.role === 'student' ? (
                                <select
                                  value={usr.classId ?? ''}
                                  disabled
                                  onChange={(e) => handleUserClassChange(usr, e.target.value)}
                                  className="cursor-not-allowed rounded-lg border border-[#E5E9EE] bg-[#F5F7FA] px-2.5 py-1 text-[11px] font-bold text-[#6B7280] transition"
                                >
                                  <option value="">No class</option>
                                  {classOptions.map((c) => (
                                    <option key={c.id} value={c.id}>
                                      {c.name}
                                    </option>
                                  ))}
                                </select>
                              ) : (
                                <span className="text-[#9CA3AF]">—</span>
                              )}
                            </td>
                            <td className="px-4 py-3.5">
                              <span
                                className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-extrabold capitalize ${
                                  usr.status === 'active'
                                    ? 'bg-[#EAF8F2] text-[#0F6E50]'
                                    : usr.status === 'pending'
                                      ? 'bg-[#FEF9E6] text-[#8A6116]'
                                      : 'bg-[#FEF2F2] text-[#C53030]'
                                }`}
                              >
                                {usr.status}
                              </span>
                            </td>
                            <td className="px-4 py-3.5 font-medium text-[#4B5563]">
                              {usr.points} XP · {usr.challengesWon} wins
                            </td>
                            <td className="px-6 py-3.5 text-right">
                              <div className="inline-flex items-center gap-1.5">
                                {(usr.role !== 'super_admin' ||
                                  currentUser.role === 'super_admin') && (
                                  <button
                                    type="button"
                                    disabled={isLockedByOtherEdit}
                                    onClick={() => openEditUser(usr)}
                                    className="rounded-lg bg-[#E9F3FA] px-2.5 py-1 text-[11px] font-bold text-[#2D6890] hover:bg-[#DCEBF6] disabled:cursor-not-allowed"
                                  >
                                    Edit
                                  </button>
                                )}
                                <button
                                  type="button"
                                  disabled={isLockedByOtherEdit}
                                  onClick={() => handleResetAccess(usr)}
                                  className="rounded-lg bg-[#EAF8F2] px-2.5 py-1 text-[11px] font-bold text-[#0F6E50] hover:bg-[#D6F1E6] disabled:cursor-not-allowed"
                                >
                                  Reset Link
                                </button>
                                {usr.id !== currentUser.id && (
                                  <button
                                    type="button"
                                    disabled={isLockedByOtherEdit}
                                    onClick={() => handleUserStatusToggle(usr)}
                                    className="rounded-lg bg-[#F3F6F8] px-2.5 py-1 text-[11px] font-bold text-[#374151] hover:bg-[#E5EBF0] disabled:cursor-not-allowed"
                                  >
                                    {usr.status === 'active' ? 'Deactivate' : 'Activate'}
                                  </button>
                                )}
                                {usr.id !== currentUser.id &&
                                  usr.status === 'inactive' &&
                                  (usr.role !== 'super_admin' ||
                                    currentUser.role === 'super_admin') && (
                                    <button
                                      type="button"
                                      disabled={isLockedByOtherEdit}
                                      onClick={() => handleDeleteUser(usr)}
                                      className="rounded-lg bg-[#FEF2F2] px-2.5 py-1 text-[11px] font-bold text-[#C53030] hover:bg-[#FEE2E2] disabled:cursor-not-allowed"
                                    >
                                      Delete
                                    </button>
                                  )}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Parent ↔ Student Linker */}
              <form
                onSubmit={handleLinkParent}
                className={`space-y-3 rounded-2xl border border-[#E6EBEE] bg-white p-5 shadow-[0_2px_10px_rgba(17,24,39,0.03)] ${
                  editingUser ? 'pointer-events-none select-none opacity-45' : ''
                }`}
              >
                <h3 className="flex items-center gap-1.5 font-display text-sm font-extrabold text-[#111827]">
                  <Link2 className="h-4 w-4 text-[#139B72]" /> Link Parent ↔ Student (
                  {parentLinks.length})
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  <select
                    value={linkParentId}
                    onChange={(e) => setLinkParentId(e.target.value)}
                    className="min-w-[200px] flex-1 rounded-xl border border-[#DCE3EC] bg-[#FAFCFD] px-3 py-2 text-xs font-semibold"
                  >
                    <option value="">Select Parent...</option>
                    {parentUsers.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.fullName} ({p.email})
                      </option>
                    ))}
                  </select>
                  <select
                    value={linkStudentId}
                    onChange={(e) => setLinkStudentId(e.target.value)}
                    className="min-w-[200px] flex-1 rounded-xl border border-[#DCE3EC] bg-[#FAFCFD] px-3 py-2 text-xs font-semibold"
                  >
                    <option value="">Select Student...</option>
                    {studentUsers.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.fullName} ({s.className ?? `C${s.classLevel}`})
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    disabled={!linkParentId || !linkStudentId}
                    className="rounded-xl bg-[#139B72] px-5 py-2 text-xs font-extrabold text-white disabled:opacity-40"
                  >
                    Link Accounts
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* ==================== REGISTRATIONS / APPROVALS TAB ==================== */}
          {tab === 'registrations' && isAdmin && (
            <div className="space-y-4">
              <p className="text-xs font-medium text-[#6B7280]">
                Pending registration requests and approval history ({registrations.length}{' '}
                total).
              </p>
              {registrations.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white p-10 text-center text-xs font-medium text-[#6B7280]">
                  No registration requests yet. Enable Public Registration in Settings when you
                  are ready to accept self-registration requests.
                </div>
              ) : (
                <div className="space-y-3">
                  {registrations.map((reg) => (
                    <div
                      key={reg.id}
                      className="space-y-3 rounded-2xl border border-[#E6EBEE] bg-white p-5 shadow-[0_2px_10px_rgba(17,24,39,0.03)]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3F6F8] text-xl">
                            {reg.avatar_emoji}
                          </span>
                          <div>
                            <p className="font-display text-sm font-extrabold text-[#111827]">
                              {reg.full_name}
                            </p>
                            <p className="text-xs text-[#6B7280]">
                              {reg.email} · {reg.requested_role} ·{' '}
                              {formatShortDate(reg.created_at)}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase ${
                            reg.status === 'approved'
                              ? 'bg-[#EAF8F2] text-[#0F6E50]'
                              : reg.status === 'rejected'
                                ? 'bg-[#FEF2F2] text-[#C53030]'
                                : 'bg-[#FEF9E6] text-[#8A6116]'
                          }`}
                        >
                          {reg.status}
                        </span>
                      </div>

                      {reg.status === 'pending' ? (
                        <div className="flex flex-wrap items-center gap-2">
                          <input
                            placeholder="Optional review note..."
                            value={reviewNotes[reg.id] ?? ''}
                            onChange={(e) =>
                              setReviewNotes((prev) => ({
                                ...prev,
                                [reg.id]: e.target.value,
                              }))
                            }
                            className="min-w-[200px] flex-1 rounded-xl border border-[#DCE3EC] bg-[#FAFCFD] px-3 py-2 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => handleReviewRegistration(reg, 'approve')}
                            className="inline-flex items-center gap-1 rounded-xl bg-[#139B72] px-4 py-2 text-xs font-extrabold text-white"
                          >
                            <Check className="h-3.5 w-3.5" /> Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => handleReviewRegistration(reg, 'reject')}
                            className="inline-flex items-center gap-1 rounded-xl bg-[#C53030] px-4 py-2 text-xs font-extrabold text-white"
                          >
                            <XCircle className="h-3.5 w-3.5" /> Reject
                          </button>
                        </div>
                      ) : (
                        reg.review_note && (
                          <p className="text-[11px] text-[#6B7280]">
                            Note: <strong>{reg.review_note}</strong>
                          </p>
                        )
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ==================== ACADEMIC CONTENT TAB ==================== */}
          {tab === 'academic' && (
            <AdminAcademicManager
              catalog={catalog}
              initialEntity={academicFocusEntity}
              onRefresh={loadAll}
              onFlash={flash}
              onError={(msg) => setError(msg)}
            />
          )}

          {/* ==================== AUDIT LOGS TAB ==================== */}
          {tab === 'audit' && isAdmin && (
            <div className="overflow-hidden rounded-2xl border border-[#E6EBEE] bg-white shadow-[0_2px_10px_rgba(17,24,39,0.03)]">
              <div className="border-b border-[#EEF2F5] px-6 py-4">
                <h2 className="font-display text-sm font-extrabold text-[#111827]">
                  Admin Activity &amp; Security Audit Logs
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#EEF2F5] bg-[#FAFCFD] text-[10px] font-bold tracking-wider text-[#8B95A1] uppercase">
                      <th className="px-6 py-2.5">Action</th>
                      <th className="px-4 py-2.5">Actor</th>
                      <th className="px-4 py-2.5">Entity</th>
                      <th className="px-6 py-2.5 text-right">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F8]">
                    {auditLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-[#FAFCFD]">
                        <td className="px-6 py-3 font-extrabold text-[#139B72]">
                          {log.action}
                        </td>
                        <td className="px-4 py-3 text-[#374151]">
                          {log.actor_name
                            ? `${log.actor_name} (${log.actor_email})`
                            : 'System / Public'}
                        </td>
                        <td className="px-4 py-3 font-mono text-[11px] text-[#6B7280]">
                          {log.entity_type}
                        </td>
                        <td className="px-6 py-3 text-right text-[#6B7280]">
                          {formatShortDate(log.created_at)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ==================== SETTINGS TAB ==================== */}
          {tab === 'settings' && isAdmin && overview && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-[#E6EBEE] bg-white p-6 shadow-[0_2px_10px_rgba(17,24,39,0.03)]">
                <h2 className="font-display text-base font-extrabold text-[#111827]">
                  Public Registration
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6B7280]">
                  Currently{' '}
                  <strong className="text-[#111827]">
                    {overview.publicRegistrationEnabled ? 'ENABLED' : 'DISABLED'}
                  </strong>
                  . When enabled, self-registered users are saved with{' '}
                  <strong>Pending Approval</strong> status and cannot access learning features
                  until approved by an Admin.
                </p>
                <button
                  type="button"
                  onClick={handleTogglePublicReg}
                  className={`mt-5 rounded-full px-5 py-2.5 text-xs font-extrabold text-white transition ${
                    overview.publicRegistrationEnabled
                      ? 'bg-[#C53030] hover:bg-[#9B2C2C]'
                      : 'bg-[#139B72] hover:bg-[#0F8360]'
                  }`}
                >
                  {overview.publicRegistrationEnabled
                    ? 'Disable Public Registration'
                    : 'Enable Public Registration'}
                </button>
              </div>

              <div className="rounded-2xl border border-[#E6EBEE] bg-white p-6 shadow-[0_2px_10px_rgba(17,24,39,0.03)]">
                <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-[#111827]">
                  <LayoutGrid className="h-4 w-4 text-[#139B72]" /> System Overview
                </h2>
                <dl className="mt-4 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <dt className="text-[#6B7280]">Signed in as</dt>
                    <dd className="font-bold text-[#111827]">{currentUser.email}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#6B7280]">Role</dt>
                    <dd className="font-bold text-[#111827] capitalize">
                      {currentUser.role.replace('_', ' ')}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#6B7280]">Total Users</dt>
                    <dd className="font-bold text-[#111827]">{overview.counts.users}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#6B7280]">Active Challenges</dt>
                    <dd className="font-bold text-[#111827]">{overview.counts.challenges}</dd>
                  </div>
                </dl>
              </div>

              <form
                onSubmit={handleSaveAiKey}
                className="rounded-2xl border border-[#E6EBEE] bg-white p-6 shadow-[0_2px_10px_rgba(17,24,39,0.03)] lg:col-span-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-base font-extrabold text-[#111827]">
                      Automatic Chapter &amp; Activity Extraction (Gemini AI)
                    </h2>
                    <p className="mt-1 text-xs text-[#6B7280]">
                      Paste your free Google Gemini API key here once. Every uploaded textbook &amp;
                      activity image can then be auto-read, cropped, and turned into interactive
                      Learn, Practice, Challenge, Exam &amp; AI Tutor content.
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-extrabold ${
                      aiStatus.configured
                        ? 'bg-[#EAF8F2] text-[#0F6E50]'
                        : 'bg-[#FEF9E6] text-[#8A6116]'
                    }`}
                  >
                    {aiStatus.configured ? `Connected (${aiStatus.model})` : 'Not Connected'}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <input
                    type="password"
                    required
                    value={geminiKeyInput}
                    onChange={(e) => setGeminiKeyInput(e.target.value)}
                    placeholder={
                      aiStatus.configured
                        ? 'Paste a new GEMINI_API_KEY to replace...'
                        : 'Paste GEMINI_API_KEY here (starts with AIza...)'
                    }
                    className="min-w-[260px] flex-1 rounded-xl border border-[#DCE3EC] bg-[#FAFCFD] px-3.5 py-2.5 text-xs font-semibold focus:border-[#139B72] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={savingAiKey}
                    className="rounded-full bg-[#139B72] px-6 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#0F8360] disabled:opacity-50"
                  >
                    {savingAiKey ? 'Saving...' : aiStatus.configured ? 'Update Key' : 'Save & Activate AI'}
                  </button>
                </div>
                <p className="mt-2 text-[11px] text-[#6B7280]">
                  Saved securely in <code>backend/.env</code> on your server (never sent to
                  students).
                </p>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
