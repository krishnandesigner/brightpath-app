/**
 * Persistent Daily 3-Mission Quest Board + Bonus Spin Wheel ledger.
 * Resets automatically each calendar day (YYYY-MM-DD local time).
 */

export type DailyMissionId = 'read' | 'activity' | 'game';

export interface DailyMissionDef {
  id: DailyMissionId;
  title: string;
  subtitle: string;
  emoji: string;
  coins: number;
  targetModule: 'learn' | 'practice' | 'treasure-hunt' | 'puzzle';
  accentColor: string;
  bgColor: string;
}

export interface SpinWheelReward {
  id: string;
  label: string;
  shortLabel: string;
  emoji: string;
  kind: 'coins' | 'sticker' | 'shield' | 'treat';
  value: number;
  sliceColor: string;
}

export interface EarnedDailySticker {
  id: string;
  emoji: string;
  title: string;
  date: string;
}

export interface DailyQuestState {
  dateKey: string;
  completedMissions: DailyMissionId[];
  wheelSpun: boolean;
  lastReward: SpinWheelReward | null;
  totalCoins: number;
  streakShields: number;
  buddyTreats: number;
  stickers: EarnedDailySticker[];
}

export const DAILY_MISSIONS: DailyMissionDef[] = [
  {
    id: 'read',
    title: 'Read 1 Chapter Page',
    subtitle: 'Open any chapter or complete reading',
    emoji: '📖',
    coins: 10,
    targetModule: 'learn',
    accentColor: '#5B4CE6',
    bgColor: '#EDE9FE',
  },
  {
    id: 'activity',
    title: 'Complete 1 Activity Quiz',
    subtitle: 'Finish any quiz inside Activities',
    emoji: '✅',
    coins: 15,
    targetModule: 'practice',
    accentColor: '#15803D',
    bgColor: '#DCFCE7',
  },
  {
    id: 'game',
    title: 'Clear 1 Puzzle or Treasure Stop',
    subtitle: 'Solve a jigsaw, word search, or island stop',
    emoji: '🧭',
    coins: 15,
    targetModule: 'treasure-hunt',
    accentColor: '#0F766E',
    bgColor: '#CCFBF1',
  },
];

export const SPIN_WHEEL_REWARDS: SpinWheelReward[] = [
  { id: 'coins-50', label: '+50 Bonus Coins', shortLabel: '+50 🪙', emoji: '🪙', kind: 'coins', value: 50, sliceColor: '#FACC15' },
  { id: 'shield-1', label: '1 Streak Shield', shortLabel: 'Shield', emoji: '🛡️', kind: 'shield', value: 1, sliceColor: '#38BDF8' },
  { id: 'treat-1', label: '1 Buddy Treat', shortLabel: 'Treat', emoji: '🍪', kind: 'treat', value: 1, sliceColor: '#FB923C' },
  { id: 'sticker-1', label: 'Mystery Sticker', shortLabel: 'Sticker', emoji: '⭐', kind: 'sticker', value: 1, sliceColor: '#A78BFA' },
  { id: 'coins-30', label: '+30 Bonus Coins', shortLabel: '+30 🪙', emoji: '💰', kind: 'coins', value: 30, sliceColor: '#4ADE80' },
  { id: 'coins-100', label: 'Jackpot +100 Coins!', shortLabel: '+100 🎉', emoji: '🎁', kind: 'coins', value: 100, sliceColor: '#FB7185' },
];

const RANDOM_STICKERS = [
  { emoji: '🦄', title: 'Magic Star Unicorn' },
  { emoji: '🚀', title: 'Speedy Learner Rocket' },
  { emoji: '🐼', title: 'Super Panda Badge' },
  { emoji: '🌈', title: 'Rainbow Genius' },
  { emoji: '🦉', title: 'Wise Owl Emblem' },
  { emoji: '🦋', title: 'Golden Butterfly' },
];

function getTodayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function storageKey(userId: string): string {
  return `brightpath_daily_quests_v1_${userId || 'guest'}`;
}

export function loadDailyQuestState(userId: string): DailyQuestState {
  const today = getTodayKey();
  const empty: DailyQuestState = {
    dateKey: today,
    completedMissions: [],
    wheelSpun: false,
    lastReward: null,
    totalCoins: 0,
    streakShields: 0,
    buddyTreats: 0,
    stickers: [],
  };
  try {
    const raw = window.localStorage.getItem(storageKey(userId));
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<DailyQuestState>;
    const isSameDay = parsed.dateKey === today;
    return {
      dateKey: today,
      completedMissions:
        isSameDay && Array.isArray(parsed.completedMissions)
          ? parsed.completedMissions
          : [],
      wheelSpun: isSameDay ? Boolean(parsed.wheelSpun) : false,
      lastReward: isSameDay ? (parsed.lastReward ?? null) : null,
      totalCoins: typeof parsed.totalCoins === 'number' ? parsed.totalCoins : 0,
      streakShields: typeof parsed.streakShields === 'number' ? parsed.streakShields : 0,
      buddyTreats: typeof parsed.buddyTreats === 'number' ? parsed.buddyTreats : 0,
      stickers: Array.isArray(parsed.stickers) ? parsed.stickers : [],
    };
  } catch {
    return empty;
  }
}

function saveDailyQuestState(userId: string, state: DailyQuestState): void {
  try {
    window.localStorage.setItem(storageKey(userId), JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

/** Marks one of today's 3 missions complete (strictly once per day). */
export function markDailyMissionDone(
  userId: string,
  missionId: DailyMissionId
): DailyQuestState {
  const state = loadDailyQuestState(userId);
  if (state.completedMissions.includes(missionId)) return state;

  const def = DAILY_MISSIONS.find((m) => m.id === missionId);
  const next: DailyQuestState = {
    ...state,
    completedMissions: [...state.completedMissions, missionId],
    totalCoins: state.totalCoins + (def?.coins ?? 0),
  };
  saveDailyQuestState(userId, next);
  return next;
}

/** Records today's bonus spin wheel reward (strictly once per day). */
export function claimDailyWheelReward(
  userId: string,
  rewardIndex: number
): { nextState: DailyQuestState; reward: SpinWheelReward; sticker?: EarnedDailySticker } {
  const state = loadDailyQuestState(userId);
  const reward = SPIN_WHEEL_REWARDS[rewardIndex % SPIN_WHEEL_REWARDS.length];
  if (state.wheelSpun) {
    return { nextState: state, reward: state.lastReward ?? reward };
  }

  let nextCoins = state.totalCoins;
  let nextShields = state.streakShields;
  let nextTreats = state.buddyTreats;
  let nextStickers = state.stickers;
  let wonSticker: EarnedDailySticker | undefined;

  if (reward.kind === 'coins') {
    nextCoins += reward.value;
  } else if (reward.kind === 'shield') {
    nextShields += reward.value;
  } else if (reward.kind === 'treat') {
    nextTreats += reward.value;
  } else if (reward.kind === 'sticker') {
    const pick = RANDOM_STICKERS[Math.floor(Math.random() * RANDOM_STICKERS.length)];
    wonSticker = {
      id: `${state.dateKey}-${pick.title}`,
      emoji: pick.emoji,
      title: pick.title,
      date: state.dateKey,
    };
    nextStickers = [...state.stickers, wonSticker];
  }

  const nextState: DailyQuestState = {
    ...state,
    wheelSpun: true,
    lastReward: reward,
    totalCoins: nextCoins,
    streakShields: nextShields,
    buddyTreats: nextTreats,
    stickers: nextStickers,
  };
  saveDailyQuestState(userId, nextState);
  return { nextState, reward, sticker: wonSticker };
}
