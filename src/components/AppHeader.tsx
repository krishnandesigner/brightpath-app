import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Flame, LogOut, ShieldCheck } from 'lucide-react';
import { APP_CONFIG, type ClassLevel } from '../config/appConfig';
import type { AuthUser } from '../services/apiClient';
import type { ModuleKey, StudentState } from '../types/domain';

interface AppHeaderProps {
  student: StudentState;
  activeUser: AuthUser;
  unreadNotifications?: number;
  seamlessBottom?: boolean;
  onOpenAdmin?: () => void;
  onLogout?: () => void;
  onOpenModule: (module: ModuleKey) => void;
  onChangeClass: (classLevel: ClassLevel) => void;
}

export function AppHeader({
  student,
  activeUser,
  unreadNotifications = 0,
  seamlessBottom = false,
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
    <div
      className={`sticky top-0 z-30 bp-hero-gradient text-white pt-safe ${
        seamlessBottom
          ? 'shadow-none md:shadow-[0_6px_22px_rgba(103,75,232,0.22)]'
          : 'shadow-[0_6px_22px_rgba(103,75,232,0.22)]'
      }`}
    >
      <header className="relative mx-auto flex w-full max-w-4xl items-center justify-between px-5 py-3 sm:px-6">
        <div ref={headerMenuRef} className="relative min-w-0">
          <button
            type="button"
            onClick={() => setUserPickerOpen((prev) => !prev)}
            aria-expanded={userPickerOpen}
            aria-label="Open profile menu"
            className="inline-flex max-w-full items-center gap-2 rounded-2xl py-0.5 pr-2 text-left transition hover:bg-white/15 active:scale-[0.98]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/95 text-xl leading-none shadow-[0_3px_10px_rgba(31,34,66,0.18)] ring-2 ring-white/50">
              {activeUser.avatarEmoji}
            </span>
            <h1 className="truncate font-display text-[19px] font-extrabold leading-tight tracking-tight text-white sm:text-[22px]">
              {student.name}
            </h1>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-white/85 transition-transform ${
                userPickerOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {userPickerOpen && (
            <div
              role="listbox"
              aria-label="Account menu"
              className="absolute top-12 left-0 z-40 min-w-[230px] rounded-2xl border border-[#E5DCFF] bg-white p-1.5 text-[#1F2242] shadow-[0_14px_34px_rgba(82,54,217,0.22)] animate-pop-in"
            >
              <p className="px-2.5 pt-1 pb-1 text-[10px] font-extrabold uppercase tracking-wider text-[#8C8FA8]">
                My Profile
              </p>
              <div className="flex w-full items-center gap-2.5 rounded-xl bg-[#F2EEFF] px-2.5 py-2 text-left text-xs font-extrabold text-[#5D3FE0]">
                <span className="text-lg">{activeUser.avatarEmoji}</span>
                <span className="flex-1 truncate">{student.name}</span>
                <span className="rounded-full bg-[#6F52F5] px-2 py-0.5 text-[9px] text-white">
                  Active
                </span>
              </div>
              <div className="mt-1 space-y-0.5 border-t border-[#F0ECFA] pt-1">
                {onOpenAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      setUserPickerOpen(false);
                      onOpenAdmin();
                    }}
                    className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-bold text-[#5D3FE0] transition hover:bg-[#F2EEFF]"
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
                    className="flex w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-xs font-bold text-[#E04352] transition hover:bg-[#FFF0F2]"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Log Out
                  </button>
                )}
              </div>
            </div>
          )}

          <div className="relative mt-0.5 flex flex-wrap items-center gap-1.5 pl-11">
            <button
              type="button"
              onClick={() => onOpenModule('home')}
              className="text-[12px] font-bold text-white/85 transition hover:text-white sm:text-[13px]"
            >
              {APP_CONFIG.appName}
            </button>
            <span className="text-white/50">·</span>
            {activeUser.role === 'student' ? (
              <span className="inline-flex items-center gap-0.5 rounded-full bg-white/20 px-2.5 py-0.5 text-[10.5px] font-extrabold text-white backdrop-blur-sm">
                Class {student.classLevel} ICSE
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setClassPickerOpen((prev) => !prev)}
                className="inline-flex items-center gap-0.5 rounded-full bg-white/20 px-2.5 py-0.5 text-[10.5px] font-extrabold text-white backdrop-blur-sm transition hover:bg-white/30 active:scale-95"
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
                className="absolute top-7 left-11 z-40 flex items-center gap-1 rounded-2xl border border-[#E5DCFF] bg-white p-1.5 text-[#1F2242] shadow-[0_12px_30px_rgba(82,54,217,0.22)] animate-pop-in"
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
                      className={`rounded-xl px-2.5 py-1.5 text-xs font-extrabold transition ${
                        selected
                          ? 'bg-[#6F52F5] text-white shadow-sm'
                          : 'text-[#4B5070] hover:bg-[#F2EEFF]'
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
              className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1.5 text-[11px] font-extrabold text-white ring-1 ring-white/30 backdrop-blur-sm transition hover:bg-white/30"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Admin
            </button>
          )}
          <button
            type="button"
            onClick={() => onOpenModule('progress')}
            aria-label={`${student.streak} day learning streak`}
            className="relative inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[#E56A1E] shadow-[0_4px_12px_rgba(31,34,66,0.16)] transition hover:scale-105 active:scale-95"
          >
            <Flame className="h-4 w-4 fill-[#FF9533] text-[#E56A1E] animate-flame" />
            <span className="font-display text-[15px] font-extrabold leading-none">
              {student.streak}
            </span>
            {unreadNotifications > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F04F5B] px-1 text-[9px] font-extrabold text-white ring-2 ring-white">
                {unreadNotifications}
              </span>
            )}
          </button>
        </div>
      </header>
    </div>
  );
}
