import { Bot, Home, Trophy, User } from 'lucide-react';
import type { ModuleKey } from '../types/domain';

interface BottomNavProps {
  active: ModuleKey;
  userName?: string;
  userAvatar?: string;
  onSelect: (tab: ModuleKey) => void;
}

const NAV_ITEMS: { id: ModuleKey; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'competition', label: 'Exam', icon: Trophy },
  { id: 'ai-tutor', label: 'AI Tutor', icon: Bot },
  { id: 'progress', label: 'Profile', icon: User },
];

export function BottomNav({ active, userName, userAvatar, onSelect }: BottomNavProps) {
  const shortName = userName ? userName.trim().split(' ')[0] : 'Profile';
  // Highlight Home when browsing Learn, Practice, or Challenge sub-modules
  const normalizedActive: ModuleKey =
    active === 'learn' || active === 'practice' || active === 'challenge'
      ? 'home'
      : active;

  const activeIndex = Math.max(
    0,
    NAV_ITEMS.findIndex((item) => item.id === normalizedActive)
  );

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed right-0 bottom-0 left-0 z-30 bg-white pb-safe shadow-[0_-4px_24px_rgba(31,41,55,0.03)]"
    >
      <div className="relative mx-auto h-[78px] max-w-4xl px-2">
        {/* Sliding concave curved cradle notch matching the reference */}
        <div
          aria-hidden="true"
          style={{
            transform: `translateX(${activeIndex * 100}%)`,
          }}
          className="pointer-events-none absolute top-0 left-2 w-[calc((100%-1rem)/4)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          <div className="flex flex-col items-center">
            <svg
              viewBox="0 0 116 64"
              fill="none"
              className="h-[62px] w-[112px] overflow-visible"
            >
              <path
                d="M0 0 C17 0 21 9 25 24 C31 48 42 62 58 62 C74 62 85 48 91 24 C95 9 99 0 116 0 Z"
                fill="#F2F3F4"
              />
            </svg>
          </div>
        </div>

        {/* 4 evenly spaced interactive icon slots */}
        <div className="relative z-10 grid h-full grid-cols-4 items-center">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = normalizedActive === id;
            const isProfile = id === 'progress';
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelect(id)}
                aria-current={isActive ? 'page' : undefined}
                aria-label={isProfile && userName ? `${userName} Profile` : label}
                className="group flex h-full w-full flex-col items-center justify-center focus:outline-none"
              >
                <span
                  className={`flex items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? '-translate-y-[18px] h-[56px] w-[56px] bg-[#0A80A7] text-white shadow-[0_8px_18px_rgba(10,128,167,0.28)]'
                      : 'h-11 w-11 bg-transparent text-[#0A80A7] group-hover:bg-[#EBF5F8] group-active:scale-90'
                  }`}
                >
                  {isProfile && userAvatar ? (
                    <span className={isActive ? 'text-2xl leading-none' : 'text-[22px] leading-none'}>
                      {userAvatar}
                    </span>
                  ) : (
                    <Icon
                      className={isActive ? 'h-[26px] w-[26px]' : 'h-[23px] w-[23px]'}
                      strokeWidth={isActive ? 2 : 1.9}
                    />
                  )}
                </span>
                {isProfile && userName && (
                  <span
                    className={`max-w-[74px] truncate text-[10px] font-bold leading-none transition-all ${
                      isActive ? '-translate-y-[11px] text-[#0A80A7]' : 'mt-0.5 text-[#0A80A7]'
                    }`}
                  >
                    {shortName}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
