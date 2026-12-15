import { differenceInCalendarDays, parseISO } from 'date-fns';

export const XP_REWARDS = {
  task: 25,
  goal: 100,
  habit: 15,
  journal: 20,
  skill: 50,
  project: 200,
  login: 10,
} as const;

export type XPSource = keyof typeof XP_REWARDS | string;

/**
 * Returns streak multiplier.
 * Base 1.0, +2% per streak day, max +50% (+0.5).
 */
export function getStreakMultiplier(streak: number): number {
  const safeStreak = Math.max(0, streak);
  return Number((1 + Math.min(safeStreak * 0.02, 0.5)).toFixed(2));
}

/**
 * Calculates XP earned including the streak bonus multiplier.
 */
export function calculateXPWithStreak(baseXP: number, streak: number): number {
  const multiplier = getStreakMultiplier(streak);
  return Math.round(baseXP * multiplier);
}

/**
 * Checks if more than 1 calendar day has passed since the last active date.
 */
export function isStreakBroken(lastActiveDate?: string | null): boolean {
  if (!lastActiveDate) return false;

  try {
    const lastDate = typeof lastActiveDate === 'string' && lastActiveDate.includes('T')
      ? parseISO(lastActiveDate)
      : new Date(lastActiveDate);

    if (isNaN(lastDate.getTime())) return false;

    const diff = differenceInCalendarDays(new Date(), lastDate);
    return diff > 1;
  } catch {
    return false;
  }
}

/**
 * Computes the new streak value given the previous lastActiveDate and streak count.
 * - diff === 0: already logged in today, keep streak
 * - diff === 1: consecutive day, increment streak by 1
 * - diff > 1: missed a day, streak resets to 1
 * - no previous date: initial streak = 1
 */
export function calculateStreak(
  lastActiveDate: string | null | undefined,
  currentStreak: number
): number {
  if (!lastActiveDate) {
    return 1;
  }

  try {
    const lastDate = typeof lastActiveDate === 'string' && lastActiveDate.includes('T')
      ? parseISO(lastActiveDate)
      : new Date(lastActiveDate);

    if (isNaN(lastDate.getTime())) {
      return 1;
    }

    const diff = differenceInCalendarDays(new Date(), lastDate);

    if (diff === 0) {
      return Math.max(1, currentStreak);
    } else if (diff === 1) {
      return currentStreak + 1;
    } else if (diff > 1) {
      return 1;
    } else {
      // diff < 0 (clock jitter), keep streak
      return Math.max(1, currentStreak);
    }
  } catch {
    return 1;
  }
}
