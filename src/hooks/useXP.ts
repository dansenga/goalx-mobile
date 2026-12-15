import { useCallback } from 'react';
import * as Haptics from 'expo-haptics';
import { useAppStore } from '../store/useAppStore';
import { getLevelInfo, LevelInfo } from '../data/levels';

export interface UseXPReturn {
  awardXP: (amount: number, source: string, description: string) => Promise<void>;
  xpGain: { amount: number; source: string } | null;
  levelUpInfo: { previousLevel: number; newLevel: number; title: string } | null;
  dismissXPGain: () => void;
  dismissLevelUp: () => void;
  totalXp: number;
  level: number;
  levelInfo: LevelInfo;
}

/**
 * Custom hook wrapping gamification XP actions with haptic feedback.
 */
export function useXP(): UseXPReturn {
  const addXP = useAppStore((state) => state.addXP);
  const xpGain = useAppStore((state) => state.showXPGain);
  const levelUpInfo = useAppStore((state) => state.levelUpInfo);
  const dismissXPGain = useAppStore((state) => state.dismissXPGain);
  const dismissLevelUp = useAppStore((state) => state.dismissLevelUp);
  const totalXp = useAppStore((state) => state.user.totalXp);
  const level = useAppStore((state) => state.user.level);

  const awardXP = useCallback(
    async (amount: number, source: string, description: string): Promise<void> => {
      try {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      } catch {
        // Gracefully ignore if haptics is unavailable in simulator or web
      }

      addXP(amount, source, description);
    },
    [addXP]
  );

  const levelInfo = getLevelInfo(totalXp);

  return {
    awardXP,
    xpGain,
    levelUpInfo,
    dismissXPGain,
    dismissLevelUp,
    totalXp,
    level,
    levelInfo,
  };
}
