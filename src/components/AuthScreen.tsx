import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Loader2,
  Lock,
  LogIn,
  ShieldAlert,
  Sparkles,
  UserPlus,
} from 'lucide-react';
import { APP_CONFIG, type ClassLevel } from '../config/appConfig';
import {
  fetchPublicSettings,
  loginAccount,
  registerAccount,
  setupPasswordWithToken,
  type AuthUser,
} from '../services/apiClient';

interface AuthScreenProps {
  setupToken?: string | null;
  onSuccess: (user: AuthUser) => void;
  onCancel?: () => void;
  onClearSetupToken?: () => void;
}

const AVATAR_CHOICES = ['🦄', '🦋', '🐼', '🦊', '🐰', '⭐'];

export function AuthScreen({
  setupToken,
  onSuccess,
  onCancel,
  onClearSetupToken,
}: AuthScreenProps) {
  const [mode, setMode] = useState<'login' | 'register' | 'setup'>(
    setupToken ? 'setup' : 'login'
  );
  const [publicRegEnabled, setPublicRegEnabled] = useState<boolean>(false);
  const [settingsLoaded, setSettingsLoaded] = useState(false);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [classLevel, setClassLevel] = useState<ClassLevel>(4);
  const [loginRole, setLoginRole] = useState<'admin' | 'student' | 'teacher' | 'parent'>('admin');
  const [loginClassLevel, setLoginClassLevel] = useState<ClassLevel | ''>('');
  const [requestedRole, setRequestedRole] = useState<'student' | 'parent'>('student');
  const [avatarEmoji, setAvatarEmoji] = useState('🦄');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  useEffect(() => {
    if (setupToken) {
      setMode('setup');
    }
  }, [setupToken]);

  useEffect(() => {
    let active = true;
    fetchPublicSettings().then((res) => {
      if (!active) return;
      if (res.data) {
        setPublicRegEnabled(Boolean(res.data.publicRegistrationEnabled));
      }
      setSettingsLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);

    if (mode === 'setup') {
      if (!setupToken) {
        setError('Missing invitation token.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
      setLoading(true);
      try {
        const res = await setupPasswordWithToken({ token: setupToken, password });
        if (res.error) setError(res.error);
        else if (res.user) {
          onClearSetupToken?.();
          onSuccess(res.user);
        }
      } finally {
        setLoading(false);
      }
      return;
    }

    if (mode === 'register') {
      if (!publicRegEnabled) {
        setError(
          'Public registration is currently disabled. Please contact the BrightPath Admin.'
        );
        return;
      }
      if (fullName.trim().length < 2) {
        setError('Please enter your full name.');
        return;
      }
      if (!email.trim() || !password) {
        setError('Please enter both email and password.');
        return;
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.');
        return;
      }
      setLoading(true);
      try {
        const res = await registerAccount({
          fullName,
          email,
          password,
          classLevel,
          avatarEmoji,
          requestedRole,
        });
        if (res.error) {
          setError(res.error);
        } else {
          setInfoMessage(
            res.message ??
              'Registration submitted! Your account is pending Admin approval before you can sign in.'
          );
          setFullName('');
          setPassword('');
          setMode('login');
        }
      } finally {
        setLoading(false);
      }
      return;
    }

    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }
    if (loginRole === 'student' && !loginClassLevel) {
      setError('Please select your assigned class (Class 1–5).');
      return;
    }

    setLoading(true);
    try {
      const res = await loginAccount({
        email,
        password,
        loginRole,
        classLevel:
          loginRole === 'student' || loginRole === 'parent'
            ? loginClassLevel || undefined
            : undefined,
      });
      if (res.error) setError(res.error);
      else if (res.user) onSuccess(res.user);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F9FC] px-5 py-8 pt-safe sm:py-12">
      <div className="mx-auto w-full max-w-md animate-fade-up">
        {onCancel && mode !== 'setup' && (
          <button
            type="button"
            onClick={onCancel}
            className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-bold text-[#374151] shadow-sm hover:bg-[#EDF3F8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back
          </button>
        )}

        <div className="rounded-[28px] border border-[#E6EDF5] bg-white p-6 shadow-[0_12px_36px_rgba(31,41,55,0.06)]">
          {/* Brand Header */}
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9F3FA] text-3xl">
              {mode === 'setup' ? (
                <KeyRound className="h-7 w-7 text-[#3B7FA6]" />
              ) : (
                avatarEmoji
              )}
            </div>
            <h1 className="mt-3 font-display text-2xl font-extrabold text-[#1F2937]">
              {APP_CONFIG.appName}
            </h1>
            <p className="mt-0.5 text-xs font-medium text-[#6B7280]">
              {mode === 'setup'
                ? 'Set your password to activate your account'
                : mode === 'register'
                  ? 'Request a new BrightPath account'
                  : 'Sign in to your BrightPath account'}
            </p>
          </div>

          {mode !== 'setup' && (
            <div className="mt-5 grid grid-cols-2 gap-1.5 rounded-2xl bg-[#F3F6F9] p-1">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError(null);
                }}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-extrabold transition ${
                  mode === 'login'
                    ? 'bg-white text-[#1F2937] shadow-sm'
                    : 'text-[#6B7280] hover:text-[#374151]'
                }`}
              >
                <LogIn className="h-3.5 w-3.5" /> Sign In
              </button>
              <button
                type="button"
                disabled={settingsLoaded && !publicRegEnabled}
                onClick={() => {
                  setMode('register');
                  setError(null);
                  setInfoMessage(null);
                }}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-extrabold transition ${
                  mode === 'register'
                    ? 'bg-white text-[#1F2937] shadow-sm'
                    : !publicRegEnabled && settingsLoaded
                      ? 'cursor-not-allowed text-[#A0ABB9]'
                      : 'text-[#6B7280] hover:text-[#374151]'
                }`}
              >
                {!publicRegEnabled && settingsLoaded ? (
                  <Lock className="h-3.5 w-3.5" />
                ) : (
                  <UserPlus className="h-3.5 w-3.5" />
                )}
                Register
              </button>
            </div>
          )}

          {settingsLoaded && !publicRegEnabled && mode === 'login' && (
            <div className="mt-4 flex items-start gap-2 rounded-2xl border border-[#DCE7F2] bg-[#F4F9FD] p-3 text-[11.5px] leading-relaxed text-[#385E78]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#3B7FA6]" />
              <p>
                <strong>Admin-managed accounts:</strong> Public registration is currently
                disabled. Ask your BrightPath Admin to create your account and share your
                password setup link.
              </p>
            </div>
          )}

          {infoMessage && (
            <div className="mt-4 flex items-start gap-2 rounded-2xl border border-[#BFE2CA] bg-[#EEF8F1] p-3 text-[11.5px] font-semibold leading-relaxed text-[#2A6340]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <p>{infoMessage}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
            {mode === 'setup' && (
              <>
                <div>
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                    New Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    autoComplete="new-password"
                    className="mt-1 w-full rounded-xl border border-[#DCE3EC] bg-[#FAFBFD] px-3.5 py-2.5 text-sm font-semibold text-[#1F2937] focus:border-[#3B7FA6] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    autoComplete="new-password"
                    className="mt-1 w-full rounded-xl border border-[#DCE3EC] bg-[#FAFBFD] px-3.5 py-2.5 text-sm font-semibold text-[#1F2937] focus:border-[#3B7FA6] focus:outline-none"
                  />
                </div>
              </>
            )}

            {mode === 'register' && (
              <>
                <div className="rounded-xl border border-[#F3D9A4] bg-[#FEF9E6] px-3 py-2 text-[11px] font-semibold text-[#7A5B14]">
                  Self-registered accounts stay <strong>Pending Approval</strong> until an
                  Admin reviews and activates them.
                </div>
                <div>
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter full name"
                    autoComplete="name"
                    className="mt-1 w-full rounded-xl border border-[#DCE3EC] bg-[#FAFBFD] px-3.5 py-2.5 text-sm font-semibold text-[#1F2937] focus:border-[#3B7FA6] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRequestedRole('student')}
                    className={`rounded-xl py-2 text-xs font-extrabold transition ${
                      requestedRole === 'student'
                        ? 'bg-[#3B7FA6] text-white'
                        : 'bg-[#F5F7FA] text-[#4B5563]'
                    }`}
                  >
                    Student
                  </button>
                  <button
                    type="button"
                    onClick={() => setRequestedRole('parent')}
                    className={`rounded-xl py-2 text-xs font-extrabold transition ${
                      requestedRole === 'parent'
                        ? 'bg-[#3B7FA6] text-white'
                        : 'bg-[#F5F7FA] text-[#4B5563]'
                    }`}
                  >
                    Parent
                  </button>
                </div>

                <div>
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                    Pick Avatar
                  </label>
                  <div className="mt-1.5 grid grid-cols-6 gap-2">
                    {AVATAR_CHOICES.map((em) => (
                      <button
                        key={em}
                        type="button"
                        onClick={() => setAvatarEmoji(em)}
                        className={`flex h-10 items-center justify-center rounded-xl text-xl transition ${
                          avatarEmoji === em
                            ? 'bg-[#E9F3FA] ring-2 ring-[#3B7FA6]'
                            : 'bg-[#F5F7FA] hover:bg-[#E8EEF5]'
                        }`}
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                </div>

                {requestedRole === 'student' && (
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                      Class
                    </label>
                    <div className="mt-1.5 flex gap-1.5">
                      {APP_CONFIG.supportedClasses.map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => setClassLevel(lvl)}
                          className={`flex-1 rounded-xl py-2 text-xs font-extrabold transition ${
                            classLevel === lvl
                              ? 'bg-[#3B7FA6] text-white shadow-sm'
                              : 'bg-[#F5F7FA] text-[#4B5563] hover:bg-[#E8EEF5]'
                          }`}
                        >
                          C{lvl}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {mode !== 'setup' && (
              <>
                {mode === 'login' && (
                  <div>
                    <label
                      htmlFor="login-role-select"
                      className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]"
                    >
                      Role
                    </label>
                    <select
                      id="login-role-select"
                      value={loginRole}
                      onChange={(e) => {
                        const next = e.target.value as 'admin' | 'student' | 'teacher' | 'parent';
                        setLoginRole(next);
                        if (next !== 'student' && next !== 'parent') {
                          setLoginClassLevel('');
                        }
                        setError(null);
                      }}
                      className="mt-1 w-full rounded-xl border border-[#DCE3EC] bg-[#FAFBFD] px-3.5 py-2.5 text-sm font-semibold text-[#1F2937] focus:border-[#3B7FA6] focus:outline-none"
                    >
                      <option value="admin">Admin</option>
                      <option value="student">Student</option>
                      <option value="teacher">Teacher</option>
                      <option value="parent">Parent</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    autoComplete="email"
                    className="mt-1 w-full rounded-xl border border-[#DCE3EC] bg-[#FAFBFD] px-3.5 py-2.5 text-sm font-semibold text-[#1F2937] focus:border-[#3B7FA6] focus:outline-none"
                  />
                </div>

                {mode === 'login' && (loginRole === 'student' || loginRole === 'parent') && (
                  <div>
                    <label
                      htmlFor="login-class-select"
                      className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]"
                    >
                      Class {loginRole === 'student' ? '*' : ''}
                    </label>
                    <select
                      id="login-class-select"
                      required={loginRole === 'student'}
                      value={loginClassLevel}
                      onChange={(e) =>
                        setLoginClassLevel(
                          e.target.value ? (Number(e.target.value) as ClassLevel) : ''
                        )
                      }
                      className="mt-1 w-full rounded-xl border border-[#DCE3EC] bg-[#FAFBFD] px-3.5 py-2.5 text-sm font-semibold text-[#1F2937] focus:border-[#3B7FA6] focus:outline-none"
                    >
                      <option value="">Select class...</option>
                      {APP_CONFIG.supportedClasses.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          Class {lvl}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                    Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={
                      mode === 'register' ? 'At least 6 characters' : 'Enter password'
                    }
                    autoComplete={
                      mode === 'register' ? 'new-password' : 'current-password'
                    }
                    className="mt-1 w-full rounded-xl border border-[#DCE3EC] bg-[#FAFBFD] px-3.5 py-2.5 text-sm font-semibold text-[#1F2937] focus:border-[#3B7FA6] focus:outline-none"
                  />
                </div>
              </>
            )}

            {error && (
              <p className="rounded-xl bg-[#FEF2F2] px-3 py-2 text-xs font-bold text-[#D44F47]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#3B7FA6] py-3 font-display text-sm font-extrabold text-white shadow-sm transition hover:bg-[#316B8C] disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : mode === 'setup' ? (
                <KeyRound className="h-4 w-4" />
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
              {mode === 'setup'
                ? 'Save Password & Enter'
                : mode === 'register'
                  ? 'Submit Registration Request'
                  : 'Sign In'}
            </button>

            {mode === 'setup' && (
              <button
                type="button"
                onClick={() => {
                  onClearSetupToken?.();
                  setMode('login');
                  setError(null);
                }}
                className="w-full py-1.5 text-xs font-bold text-[#6B7280] hover:text-[#1F2937]"
              >
                Back to Sign In
              </button>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
