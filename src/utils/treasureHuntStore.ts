import type { TreasureHuntMapChapter } from '../data/treasureHuntData';

export interface EarnedTrophy {
  chapterId: string;
  title: string;
  emoji: string;
  islandName: string;
  earnedAt: string;
}

export interface EarnedSticker {
  stopId: string;
  title: string;
  emoji: string;
  color: string;
}

export interface TreasureMapPersistState {
  completedStopsByChapter: Record<string, string[]>;
  awardedCoinKeys: string[];
  trophies: Record<string, EarnedTrophy>;
  stickers: EarnedSticker[];
  totalCoins: number;
}

function storageKey(userId: string): string {
  return `brightpath_treasure_map_v1_${userId || 'guest'}`;
}

export function loadTreasureMapState(userId: string): TreasureMapPersistState {
  try {
    const raw = window.localStorage.getItem(storageKey(userId));
    if (!raw) {
      return {
        completedStopsByChapter: {},
        awardedCoinKeys: [],
        trophies: {},
        stickers: [],
        totalCoins: 0,
      };
    }
    const parsed = JSON.parse(raw) as Partial<TreasureMapPersistState>;
    return {
      completedStopsByChapter:
        parsed.completedStopsByChapter && typeof parsed.completedStopsByChapter === 'object'
          ? parsed.completedStopsByChapter
          : {},
      awardedCoinKeys: Array.isArray(parsed.awardedCoinKeys) ? parsed.awardedCoinKeys : [],
      trophies: parsed.trophies && typeof parsed.trophies === 'object' ? parsed.trophies : {},
      stickers: Array.isArray(parsed.stickers) ? parsed.stickers : [],
      totalCoins: typeof parsed.totalCoins === 'number' ? parsed.totalCoins : 0,
    };
  } catch {
    return {
      completedStopsByChapter: {},
      awardedCoinKeys: [],
      trophies: {},
      stickers: [],
      totalCoins: 0,
    };
  }
}

function saveTreasureMapState(userId: string, state: TreasureMapPersistState): void {
  try {
    window.localStorage.setItem(storageKey(userId), JSON.stringify(state));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

/**
 * Records completion of a single map stop and awards coins strictly ONCE.
 * If this completes all stops in the chapter, also unlocks the chapter trophy + chest bonus once.
 */
export function completeTreasureStop(
  userId: string,
  chapter: TreasureHuntMapChapter,
  stopId: string,
  stopCoins: number
): {
  nextState: TreasureMapPersistState;
  coinsEarnedNow: number;
  bonusEarnedNow: number;
  chestUnlockedNow: boolean;
} {
  const state = loadTreasureMapState(userId);
  const doneList = new Set(state.completedStopsByChapter[chapter.id] ?? []);
  doneList.add(stopId);
  state.completedStopsByChapter[chapter.id] = Array.from(doneList);

  const awardedSet = new Set(state.awardedCoinKeys);
  let coinsEarnedNow = 0;
  let bonusEarnedNow = 0;
  let chestUnlockedNow = false;

  const stopKey = `${chapter.id}:${stopId}`;
  if (!awardedSet.has(stopKey)) {
    awardedSet.add(stopKey);
    state.totalCoins += stopCoins;
    coinsEarnedNow = stopCoins;
  }

  // Save the stop's collectible surprise sticker once (scoped per chapter so IDs never collide)
  const stopDef = chapter.stops.find((s) => s.id === stopId);
  const stickerKey = `${chapter.id}:${stopId}`;
  if (stopDef?.surprise && !state.stickers.some((st) => st.stopId === stickerKey)) {
    state.stickers = [
      ...state.stickers,
      {
        stopId: stickerKey,
        title: stopDef.surprise.title,
        emoji: stopDef.surprise.emoji,
        color: stopDef.surprise.color,
      },
    ];
  }

  const allDone = chapter.stops.every((st) => doneList.has(st.id));
  const bonusKey = `${chapter.id}:chest-bonus`;
  if (allDone && !awardedSet.has(bonusKey)) {
    awardedSet.add(bonusKey);
    state.totalCoins += chapter.chestBonusCoins;
    bonusEarnedNow = chapter.chestBonusCoins;
    chestUnlockedNow = true;
    state.trophies[chapter.id] = {
      chapterId: chapter.id,
      title: chapter.trophyTitle,
      emoji: chapter.trophyEmoji,
      islandName: chapter.islandName,
      earnedAt: new Date().toISOString(),
    };
  }

  state.awardedCoinKeys = Array.from(awardedSet);
  saveTreasureMapState(userId, state);

  return {
    nextState: state,
    coinsEarnedNow,
    bonusEarnedNow,
    chestUnlockedNow,
  };
}

/**
 * Resets a chapter's saved map stops back to 0/5 (Stop 1 unlocked, Stops 2–5 locked)
 * while preserving the one-time coin ledger, stickers, and earned trophies so coins cannot be farmed.
 */
export function resetChapterTreasureStops(
  userId: string,
  chapterId: string
): TreasureMapPersistState {
  const state = loadTreasureMapState(userId);
  const nextCompleted = { ...state.completedStopsByChapter };
  delete nextCompleted[chapterId];
  const nextState: TreasureMapPersistState = {
    ...state,
    completedStopsByChapter: nextCompleted,
  };
  saveTreasureMapState(userId, nextState);
  return nextState;
}
