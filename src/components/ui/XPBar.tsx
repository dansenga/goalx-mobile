import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React from 'react';
import { StyleProp, View, Text, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withRepeat,
  withSequence,
  withTiming,
  FadeIn,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spacing, borderRadius, spring, duration } from '../../theme';
import { fontFamilies, tabularNums } from '../../theme/typography';
import { getLevelFromXP, getXPForLevel } from '../../data/levels';
import { useTranslation } from '../../i18n';

export interface XPBarProps {
  totalXP: number;
  currentLevel?: number;
  showLevel?: boolean;
  compact?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const XPBar: React.FC<XPBarProps> = ({
  totalXP,
  currentLevel,
  showLevel = true,
  compact = false,
  style,
}) => {
  const { t } = useTranslation();
  const level = currentLevel || getLevelFromXP(totalXP);
  const currentLevelXP = getXPForLevel(level);
  const nextLevelXP = getXPForLevel(level + 1);
  const xpInCurrentLevel = Math.max(0, totalXP - currentLevelXP);
  const xpNeeded = Math.max(1, nextLevelXP - currentLevelXP);
  const progress = Math.max(0, Math.min(100, (xpInCurrentLevel / xpNeeded) * 100));

  const animatedWidth = useSharedValue(0);
  const shimmerPosition = useSharedValue(0);

  React.useEffect(() => {
    animatedWidth.value = withSpring(progress, spring.gentle);
  }, [progress]);

  React.useEffect(() => {
    // Continuous shimmer animation
    shimmerPosition.value = withRepeat(
      withSequence(
        withTiming(1, { duration: duration.slower * 3 }),
        withTiming(0, { duration: duration.slower * 2 })
      ),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${animatedWidth.value}%`,
  }));

  const shimmerStyle = useAnimatedStyle(() => ({
    opacity: shimmerPosition.value * 0.4,
  }));

  return (
    <View style={[styles.container, style]}>
      {showLevel && (
        <Animated.View entering={FadeIn.duration(duration.entrance)} style={styles.header}>
          <View style={styles.levelBadge}>
            <Text style={styles.levelLabel}>{t('Level')}</Text>
            <Text style={styles.levelNumber}>{level}</Text>
          </View>
          <Text style={styles.xpText}>
            {xpInCurrentLevel.toLocaleString()} / {xpNeeded.toLocaleString()} XP
          </Text>
        </Animated.View>
      )}
      <View style={[styles.barContainer, compact && styles.barCompact]}>
        <Animated.View style={[styles.fillContainer, animatedStyle]}>
          <LinearGradient
            colors={colors.gradient.xp as [string, string]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradient}
          />
          <Animated.View style={[styles.shimmerOverlay, shimmerStyle]}>
            <LinearGradient
              colors={['transparent', 'rgba(255,255,255,0.5)', 'transparent'] as any}
              start={{ x: 0, y: 0.5 }}
              end={{ x: 1, y: 0.5 }}
              style={styles.shimmerGradient}
            />
          </Animated.View>
        </Animated.View>
      </View>
    </View>
  );
};

const styles = createThemedStyles(() => ({
  container: {
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  levelBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent.soft,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs + 1,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.surface.borderStrong,
  },
  levelLabel: {
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
    marginRight: spacing.xs,
  },
  levelNumber: {
    fontSize: 14,
    fontFamily: fontFamilies.bold,
    color: colors.accent.primary,
    ...tabularNums,
  },
  xpText: {
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
    ...tabularNums,
  },
  barContainer: {
    height: 10,
    backgroundColor: colors.bg.input,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  barCompact: {
    height: 7,
  },
  fillContainer: {
    height: '100%',
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  gradient: {
    flex: 1,
  },
  shimmerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  shimmerGradient: {
    flex: 1,
  },
} satisfies ThemedStyleSheet));

export default XPBar;
