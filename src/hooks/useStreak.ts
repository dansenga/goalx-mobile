import { useEffect, useRef } from 'react';
import { useAppStore } from '../store/useAppStore';
import { getStreakMultiplier } from '../engine/xp';

export interface UseStreakReturn {
  currentStreak: number;
  longestStreak: number;
  streakMultiplier: number;
}

/**
 * Hook to manage daily streak tracking.
 * Automatically runs updateStreak() once on mount.
 */
export function useStreak(): UseStreakReturn {
  const updateStreak = useAppStore((state) => state.updateStreak);
  const currentStreak = useAppStore((state) => state.user.currentStreak);
  const longestStreak = useAppStore((state) => state.user.longestStreak);

  const hasCheckedRef = useRef(false);

  useEffect(() => {
    if (!hasCheckedRef.current) {
      hasCheckedRef.current = true;
      updateStreak();
    }
  }, [updateStreak]);

  const streakMultiplier = getStreakMultiplier(currentStreak);

  return {
    currentStreak,
    longestStreak,
    streakMultiplier,
  };
}
