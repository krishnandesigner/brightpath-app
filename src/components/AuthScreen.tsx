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
    <div className="min-h-screen bg-[#F4F0FF] pb-10">
      {/* Vibrant Purple Hero Header matching DashboardHome */}
      <div className="bp-hero-gradient relative overflow-clip rounded-b-[38px] px-5 pt-8 pb-16 text-white shadow-[0_14px_34px_rgba(103,75,232,0.24)] pt-safe sm:px-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
        >
          <span className="absolute -top-10 -right-8 h-40 w-40 rounded-full bg-white/10" />
          <span className="absolute bottom-4 -left-10 h-28 w-28 rounded-full bg-white/10" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-md">
          {onCancel && mode !== 'setup' && (
            <button
              type="button"
              onClick={onCancel}
              className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3.5 py-2 text-xs font-extrabold text-white backdrop-blur-sm transition hover:bg-white/30"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Back
            </button>
          )}

          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0 flex-1">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[10.5px] font-extrabold tracking-wide text-white backdrop-blur-sm">
                <Sparkles className="h-3 w-3 text-[#FFE45E]" />
                {APP_CONFIG.curriculum} · Classes 1–5
              </span>
              <h1 className="mt-2 font-display text-[28px] font-black leading-tight tracking-wide text-white sm:text-[32px]">
                BRIGHT<span className="text-[#FFE45E]">PATH</span>
              </h1>
              <p className="mt-1 text-[13px] font-semibold text-white/90">
                {mode === 'setup'
                  ? 'Set your password to activate your account'
                  : mode === 'register'
                    ? 'Request a new BrightPath account'
                    : 'Welcome back! Sign in to keep learning.'}
              </p>
            </div>

            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[24px] shadow-[0_10px_22px_rgba(38,21,115,0.3)] ring-2 ring-white/30 sm:h-24 sm:w-24 animate-float-gentle">
              {mode === 'setup' ? (
                <div className="flex h-full w-full items-center justify-center bg-white/20 backdrop-blur-sm">
                  <KeyRound className="h-9 w-9 text-[#FFE45E]" />
                </div>
              ) : (
                <img
                  src="/images/mascot-star-reader.jpg"
                  alt="BrightPath star mascot reading"
                  className="h-full w-full object-cover"
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Overlapping Playful White Card */}
      <div className="relative z-10 mx-auto -mt-10 w-full max-w-md px-4 sm:px-0 animate-fade-up">
        <div className="rounded-[30px] border-2 border-[#EAE4FF] bg-white p-6 shadow-[0_14px_38px_rgba(92,66,214,0.14)]">
          {mode !== 'setup' && (
            <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-[#F4F0FF] p-1">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError(null);
                }}
                className={`inline-flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-extrabold transition ${
                  mode === 'login'
                    ? 'bg-white text-[#5D3FE0] shadow-sm'
                    : 'text-[#6E7391] hover:text-[#1F2242]'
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
                    ? 'bg-white text-[#5D3FE0] shadow-sm'
                    : !publicRegEnabled && settingsLoaded
                      ? 'cursor-not-allowed text-[#A0A4BD]'
                      : 'text-[#6E7391] hover:text-[#1F2242]'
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
            <div className="mt-4 flex items-start gap-2 rounded-2xl border border-[#DDD4FF] bg-[#F7F4FF] p-3 text-[11.5px] leading-relaxed text-[#4C3A8F]">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#7C5CFC]" />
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
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6E7391]">
                    New Password
                  </label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    autoComplete="new-password"
                    className="mt-1 w-full rounded-2xl border-2 border-[#EAE4FF] bg-[#FAF8FF] px-3.5 py-2.5 text-sm font-semibold text-[#1F2242] transition focus:border-[#7C5CFC] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#7C5CFC]/15"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6E7391]">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    autoComplete="new-password"
                    className="mt-1 w-full rounded-2xl border-2 border-[#EAE4FF] bg-[#FAF8FF] px-3.5 py-2.5 text-sm font-semibold text-[#1F2242] transition focus:border-[#7C5CFC] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#7C5CFC]/15"
                  />
                </div>
              </>
            )}

            {mode === 'register' && (
              <>
                <div className="rounded-2xl border border-[#F5D97E] bg-[#FFFBEB] px-3 py-2 text-[11px] font-semibold text-[#854D0E]">
                  Self-registered accounts stay <strong>Pending Approval</strong> until an
                  Admin reviews and activates them.
                </div>
                <div>
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6E7391]">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter full name"
                    autoComplete="name"
                    className="mt-1 w-full rounded-2xl border-2 border-[#EAE4FF] bg-[#FAF8FF] px-3.5 py-2.5 text-sm font-semibold text-[#1F2242] transition focus:border-[#7C5CFC] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#7C5CFC]/15"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRequestedRole('student')}
                    className={`rounded-xl py-2.5 text-xs font-extrabold transition ${
                      requestedRole === 'student'
                        ? 'bg-[#7C5CFC] text-white shadow-sm'
                        : 'bg-[#F4F0FF] text-[#5B5F7E] hover:bg-[#EAE4FF]'
                    }`}
                  >
                    Student
                  </button>
                  <button
                    type="button"
                    onClick={() => setRequestedRole('parent')}
                    className={`rounded-xl py-2.5 text-xs font-extrabold transition ${
                      requestedRole === 'parent'
                        ? 'bg-[#7C5CFC] text-white shadow-sm'
                        : 'bg-[#F4F0FF] text-[#5B5F7E] hover:bg-[#EAE4FF]'
                    }`}
                  >
                    Parent
                  </button>
                </div>

                <div>
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6E7391]">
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
                            ? 'bg-[#EDE6FF] ring-2 ring-[#7C5CFC] scale-105'
                            : 'bg-[#F4F0FF] hover:bg-[#EAE4FF]'
                        }`}
                      >
                        {em}
                      </button>
                    ))}
                  </div>
                </div>

                {requestedRole === 'student' && (
                  <div>
                    <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6E7391]">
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
                              ? 'bg-[#7C5CFC] text-white shadow-sm'
                              : 'bg-[#F4F0FF] text-[#5B5F7E] hover:bg-[#EAE4FF]'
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
                      className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6E7391]"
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
                      className="mt-1 w-full rounded-2xl border-2 border-[#EAE4FF] bg-[#FAF8FF] px-3.5 py-2.5 text-sm font-semibold text-[#1F2242] transition focus:border-[#7C5CFC] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#7C5CFC]/15"
                    >
                      <option value="admin">Admin</option>
                      <option value="student">Student</option>
                      <option value="teacher">Teacher</option>
                      <option value="parent">Parent</option>
                    </select>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6E7391]">
                    Email
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    autoComplete="email"
                    className="mt-1 w-full rounded-2xl border-2 border-[#EAE4FF] bg-[#FAF8FF] px-3.5 py-2.5 text-sm font-semibold text-[#1F2242] transition focus:border-[#7C5CFC] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#7C5CFC]/15"
                  />
                </div>

                {mode === 'login' && (loginRole === 'student' || loginRole === 'parent') && (
                  <div>
                    <label
                      htmlFor="login-class-select"
                      className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6E7391]"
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
                      className="mt-1 w-full rounded-2xl border-2 border-[#EAE4FF] bg-[#FAF8FF] px-3.5 py-2.5 text-sm font-semibold text-[#1F2242] transition focus:border-[#7C5CFC] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#7C5CFC]/15"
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
                  <label className="block text-[11px] font-extrabold uppercase tracking-wider text-[#6E7391]">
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
                    className="mt-1 w-full rounded-2xl border-2 border-[#EAE4FF] bg-[#FAF8FF] px-3.5 py-2.5 text-sm font-semibold text-[#1F2242] transition focus:border-[#7C5CFC] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#7C5CFC]/15"
                  />
                </div>
              </>
            )}

            {error && (
              <p className="rounded-2xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-bold text-[#DC2626]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="bp-hero-gradient flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 font-display text-sm font-extrabold text-white shadow-[0_10px_22px_rgba(103,75,232,0.3)] transition hover:brightness-105 active:scale-[0.98] disabled:opacity-60"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : mode === 'setup' ? (
                <KeyRound className="h-4 w-4" />
              ) : (
                <Sparkles className="h-4 w-4 text-[#FFE45E]" />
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
                className="w-full py-1.5 text-xs font-bold text-[#6E7391] hover:text-[#1F2242]"
              >
                Back to Sign In
              </button>
            )}
          </form>
        </div>

        <p className="mt-5 text-center text-[11px] font-bold tracking-wide text-[#8A8EAF]">
          {APP_CONFIG.schoolName} · {APP_CONFIG.tagline}
        </p>
      </div>
    </div>
  );
}
