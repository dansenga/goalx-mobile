export const MAX_LEVEL = 100;

export const TITLES: { level: number; title: string }[] = [
  { level: 100, title: 'Immortal' },
  { level: 75, title: 'Transcendent' },
  { level: 60, title: 'Mythic' },
  { level: 50, title: 'Legend' },
  { level: 45, title: 'Champion' },
  { level: 40, title: 'Hero' },
  { level: 35, title: 'Grandmaster' },
  { level: 30, title: 'Master' },
  { level: 25, title: 'Expert' },
  { level: 20, title: 'Specialist' },
  { level: 15, title: 'Adventurer' },
  { level: 10, title: 'Explorer' },
  { level: 5, title: 'Apprentice' },
  { level: 1, title: 'Novice' },
];

export interface LevelInfo {
  level: number;
  title: string;
  currentLevelXP: number;
  nextLevelXP: number;
  progress: number;
}

/**
 * Returns cumulative XP needed to reach that level.
 * Formula: 100 * Math.pow(level - 1, 1.5)
 */
export function getXPForLevel(level: number): number {
  if (level <= 1) return 0;
  return Math.round(100 * Math.pow(level - 1, 1.5));
}

/**
 * Returns the current player level (1-100) based on cumulative XP.
 */
export function getLevelFromXP(totalXP: number): number {
  if (totalXP <= 0) return 1;

  for (let lvl = MAX_LEVEL; lvl >= 1; lvl--) {
    if (totalXP >= getXPForLevel(lvl)) {
      return lvl;
    }
  }

  return 1;
}

/**
 * Returns the player's title based on level.
 */
export function getTitle(level: number): string {
  const matched = TITLES.find((t) => level >= t.level);
  return matched ? matched.title : 'Novice';
}

/**
 * Returns comprehensive level progression info.
 */
export function getLevelInfo(totalXP: number): LevelInfo {
  const safeXP = Math.max(0, totalXP);
  const level = getLevelFromXP(safeXP);
  const title = getTitle(level);

  const currentLevelBaseXP = getXPForLevel(level);

  if (level >= MAX_LEVEL) {
    return {
      level: MAX_LEVEL,
      title,
      currentLevelXP: safeXP - currentLevelBaseXP,
      nextLevelXP: 0,
      progress: 1,
    };
  }

  const nextLevelBaseXP = getXPForLevel(level + 1);
  const xpNeededForThisLevel = nextLevelBaseXP - currentLevelBaseXP;
  const currentLevelXP = safeXP - currentLevelBaseXP;
  const progress = xpNeededForThisLevel > 0
    ? Math.min(1, Math.max(0, currentLevelXP / xpNeededForThisLevel))
    : 1;

  return {
    level,
    title,
    currentLevelXP,
    nextLevelXP: xpNeededForThisLevel,
    progress,
  };
}
