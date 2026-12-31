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
  const normalizedActive: ModuleKey =
    active === 'learn' || active === 'practice' || active === 'challenge'
      ? 'home'
      : active;

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed right-0 bottom-0 left-0 z-30 w-full border-t border-[#ECE6FF] bg-white/98 pb-safe backdrop-blur-md shadow-[0_-6px_26px_rgba(92,66,214,0.1)]"
    >
      <div className="mx-auto flex w-full max-w-4xl items-center justify-between gap-2 px-4 py-2.5">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = normalizedActive === id;
          const isProfile = id === 'progress';
          const displayLabel = isProfile && userName ? shortName : label;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              aria-current={isActive ? 'page' : undefined}
              aria-label={isProfile && userName ? `${userName} Profile` : label}
              className={`flex items-center justify-center gap-2 rounded-[20px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 focus:outline-none ${
                isActive
                  ? 'bp-hero-gradient flex-1 px-4 py-3 text-white shadow-[0_6px_18px_rgba(111,82,245,0.35)]'
                  : 'h-12 w-14 shrink-0 text-[#6F7394] hover:bg-[#F3EEFF] hover:text-[#6F52F5]'
              }`}
            >
              {isProfile && userAvatar ? (
                <span className="text-[20px] leading-none">{userAvatar}</span>
              ) : (
                <Icon
                  className="h-[21px] w-[21px] shrink-0"
                  strokeWidth={isActive ? 2.4 : 2}
                />
              )}
              {isActive && (
                <span className="max-w-[96px] truncate font-display text-[13px] font-extrabold leading-none">
                  {displayLabel}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
