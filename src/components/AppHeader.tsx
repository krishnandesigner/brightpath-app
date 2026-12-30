import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Flame, LogOut, ShieldCheck } from 'lucide-react';
import { APP_CONFIG, type ClassLevel } from '../config/appConfig';
import type { AuthUser } from '../services/apiClient';
import type { ModuleKey, StudentState } from '../types/domain';

interface AppHeaderProps {
  student: StudentState;
  activeUser: AuthUser;
  unreadNotifications?: number;
  onOpenAdmin?: () => void;
  onLogout?: () => void;
  onOpenModule: (module: ModuleKey) => void;
  onChangeClass: (classLevel: ClassLevel) => void;
}

export function AppHeader({
  student,
  activeUser,
  unreadNotifications = 0,
  onOpenAdmin,
  onLogout,
  onOpenModule,
  onChangeClass,
}: AppHeaderProps) {
  const [classPickerOpen, setClassPickerOpen] = useState(false);
  const [userPickerOpen, setUserPickerOpen] = useState(false);
  const headerMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!userPickerOpen && !classPickerOpen) return;
    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      if (
        headerMenuRef.current &&
        !headerMenuRef.current.contains(e.target as Node)
      ) {
        setUserPickerOpen(false);
        setClassPickerOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setUserPickerOpen(false);
        setClassPickerOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [userPickerOpen, classPickerOpen]);

  return (
    <div className="sticky top-0 z-30 border-b border-[#EEF2F6] bg-white/95 backdrop-blur-md pt-safe">
      <header className="relative mx-auto flex w-full max-w-4xl items-start justify-between px-5 py-3 sm:px-6">
        <div ref={headerMenuRef} className="relative min-w-0">
          <button
            type="button"
            onClick={() => setUserPickerOpen((prev) => !prev)}
            aria-expanded={userPickerOpen}
            aria-label="Open profile menu"
            className="inline-flex max-w-full items-center gap-1.5 rounded-2xl py-0.5 pr-1.5 text-left transition hover:bg-[#F5F7FA] active:scale-[0.98]"
          >
            <span className="shrink-0 text-xl leading-none">{activeUser.avatarEmoji}</span>
            <h1 className="truncate font-display text-[19px] font-extrabold leading-tight tracking-tight text-[#1F2937] sm:text-[22px]">
              {student.name}
            </h1>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-[#6B7280] transition-transform ${
                userPickerOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {userPickerOpen && (
            <div
              role="listbox"
              aria-label="Account menu"
              className="absolute top-10 left-0 z-40 min-w-[230px] rounded-2xl border border-[#E6EDF5] bg-white p-1.5 shadow-[0_12px_30px_rgba(31,41,55,0.14)] animate-pop-in"
            >
              <p className="px-2.5 pt-1 pb-1 text-[10px] font-extrabold uppercase tracking-wider text-[#8B98A9]">
                My Profile
              </p>
              <div className="flex w-full items-center gap-2.5 rounded-xl bg-[#E9F3FA] px-2.5 py-2 text-left text-xs font-extrabold text-[#3B7FA6]">
                <span className="text-lg">{activeUser.avatarEmoji}</span>
                <span className="flex-1 truncate">{student.name}</span>
                <span className="rounded-full bg-[#3B7FA6] px-1.5 py-0.5 text-[9px] text-white">
                  Active
                </span>
              </div>
              <div className="mt-1 space-y-0.5 border-t border-[#EEF2F6] pt-1">
                {onOpenAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      setUserPickerOpen(false);
                      onOpenAdmin();
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-bold text-[#3B7FA6] transition hover:bg-[#E9F3FA]"
                  >
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Admin Dashboard
                  </button>
                )}
                {onLogout && (
                  <button
                    type="button"
                    onClick={() => {
                      setUserPickerOpen(false);
                      onLogout();
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-bold text-[#D44F47] transition hover:bg-[#FEF2F2]"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Log Out
                  </button>
                )}
              </div>
            </div>
          )}

          <div className="relative mt-0.5 flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => onOpenModule('home')}
              className="text-[12.5px] font-medium text-[#8B98A9] transition hover:text-[#3B7FA6] sm:text-[13px]"
            >
              {APP_CONFIG.appName}
            </button>
            <span className="text-[#CBD5E1]">·</span>
            {activeUser.role === 'student' ? (
              <span className="inline-flex items-center gap-0.5 rounded-full bg-[#E9F3FA] px-2.5 py-0.5 text-[11px] font-bold text-[#3B7FA6]">
                Class {student.classLevel} ICSE
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setClassPickerOpen((prev) => !prev)}
                className="inline-flex items-center gap-0.5 rounded-full bg-[#E9F3FA] px-2.5 py-0.5 text-[11px] font-bold text-[#3B7FA6] transition hover:bg-[#DCEBF6] active:scale-95"
                aria-expanded={classPickerOpen}
                aria-label="Change class level"
              >
                Class {student.classLevel} ICSE
                <ChevronDown
                  className={`h-3 w-3 transition-transform ${classPickerOpen ? 'rotate-180' : ''}`}
                />
              </button>
            )}

            {activeUser.role !== 'student' && classPickerOpen && (
              <div
                role="listbox"
                aria-label="Select ICSE Class"
                className="absolute top-7 left-0 z-40 flex items-center gap-1 rounded-2xl border border-[#E6EDF5] bg-white p-1.5 shadow-[0_12px_30px_rgba(31,41,55,0.12)] animate-pop-in"
              >
                {APP_CONFIG.supportedClasses.map((lvl) => {
                  const selected = student.classLevel === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        onChangeClass(lvl);
                        setClassPickerOpen(false);
                      }}
                      className={`rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
                        selected
                          ? 'bg-[#3B7FA6] text-white shadow-sm'
                          : 'text-[#4B5563] hover:bg-[#F3F6F9]'
                      }`}
                    >
                      C{lvl}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right badges: Admin + Streak Flame */}
        <div className="flex shrink-0 items-center gap-2">
          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-[#E9F3FA] px-3 py-1.5 text-[11px] font-extrabold text-[#3B7FA6] ring-1 ring-[#D1E6F3] transition hover:bg-[#DCEBF6]"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin
            </button>
          )}
          <button
            type="button"
            onClick={() => onOpenModule('progress')}
            aria-label={`${student.streak} day learning streak`}
            className="relative mt-0.5 inline-flex items-center gap-1 rounded-full bg-[#FFF6EC] px-3 py-1.5 text-[#E07A28] ring-1 ring-[#FDE3C8] transition hover:bg-[#FFEFDC] active:scale-95"
          >
            <Flame className="h-4 w-4 fill-[#F48B36] text-[#E07A28] animate-flame" />
            <span className="font-display text-[15px] font-extrabold leading-none">
              {student.streak}
            </span>
            {unreadNotifications > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#D44F47] px-1 text-[9px] font-extrabold text-white">
                {unreadNotifications}
              </span>
            )}
          </button>
        </div>
      </header>
    </div>
  );
}
