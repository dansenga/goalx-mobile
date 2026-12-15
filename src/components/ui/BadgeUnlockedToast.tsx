import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Feather } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../../theme';
import { fontFamilies, typography } from '../../theme/typography';
import { useAppStore } from '../../store/useAppStore';
import type { Badge } from '../../data/db';
import { useTranslation } from '../../i18n';

/** Celebrates newly unlocked badges automatically without altering store actions. */
export const BadgeUnlockedToast: React.FC = () => {
  const { t } = useTranslation();
  const badges = useAppStore((s) => s.badges);
  const prevUnlockedRef = useRef<Set<string> | null>(null);
  const [queue, setQueue] = useState<Badge[]>([]);
  const current = queue[0] ?? null;

  const translateY = useSharedValue(-90);
  const opacity = useSharedValue(0);

  useEffect(() => {
    const unlockedIds = new Set(badges.filter((b) => !!b.unlockedAt).map((b) => b.id));
    if (prevUnlockedRef.current === null) {
      prevUnlockedRef.current = unlockedIds;
      return;
    }

    const newlyUnlocked = badges.filter(
      (b) => !!b.unlockedAt && !prevUnlockedRef.current!.has(b.id)
    );
    prevUnlockedRef.current = unlockedIds;

    if (newlyUnlocked.length > 0) {
      setQueue((prev) => [...prev, ...newlyUnlocked]);
    }
  }, [badges]);

  const shiftQueue = () => {
    setQueue((prev) => prev.slice(1));
  };

  useEffect(() => {
    if (!current) return;

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    opacity.value = withTiming(1, { duration: 220 });
    translateY.value = withSpring(0, { damping: 16, stiffness: 200 });

    const timer = setTimeout(() => {
      opacity.value = withTiming(0, { duration: 240 });
      translateY.value = withTiming(-90, { duration: 240 }, (finished) => {
        if (finished) {
          runOnJS(shiftQueue)();
        }
      });
    }, 3400);

    return () => clearTimeout(timer);
  }, [current?.id]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  if (!current) return null;

  return (
    <Animated.View style={[styles.wrapper, animatedStyle]} pointerEvents="box-none">
      <Pressable onPress={shiftQueue} style={styles.banner}>
        <View style={styles.iconWrap}>
          <Text style={styles.emoji}>{current.icon}</Text>
        </View>
        <View style={styles.copy}>
          <Text style={styles.eyebrow}>{t('BADGE UNLOCKED')}</Text>
          <Text style={styles.name} numberOfLines={1}>
            {t(current.name)}
          </Text>
          <Text style={styles.desc} numberOfLines={1}>
            {t(current.description)}
          </Text>
        </View>
        <View style={styles.check}>
          <Feather name="award" size={16} color={colors.accent.warning} />
        </View>
      </Pressable>
    </Animated.View>
  );
};

const styles = createThemedStyles(() => ({
  wrapper: {
    position: 'absolute',
    top: 56,
    left: spacing.md,
    right: spacing.md,
    zIndex: 9990,
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg.elevated,
    borderRadius: borderRadius.lg,
    borderWidth: 1.5,
    borderColor: colors.accent.warning,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 12,
    ...shadows.floating,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    backgroundColor: colors.accent.warningSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 22,
  },
  copy: {
    flex: 1,
  },
  eyebrow: {
    ...typography.overline,
    color: colors.accent.warning,
    marginBottom: 2,
  },
  name: {
    fontSize: 15,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
  },
  desc: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: colors.text.secondary,
    marginTop: 1,
  },
  check: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.full,
    backgroundColor: colors.accent.warningSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
} satisfies ThemedStyleSheet));

export default BadgeUnlockedToast;
