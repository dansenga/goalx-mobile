import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Card } from '../ui/Card';
import { XPBar } from '../ui/XPBar';
import { FlameIcon } from '../ui/FlameIcon';
import { colors, spacing, borderRadius, shadows, duration } from '../../theme';
import { fontFamilies } from '../../theme/typography';
import { useAppStore } from '../../store/useAppStore';
import { getTitle, getLevelFromXP } from '../../data/levels';

export const LevelCard: React.FC = () => {
  const user = useAppStore((s) => s.user);
  const level = user.level || getLevelFromXP(user.totalXp);
  const title = getTitle(level);

  return (
    <Animated.View entering={FadeInDown.duration(duration.entrance).delay(100).springify()}>
      <Card variant="elevated" style={styles.container}>
        <LinearGradient
          colors={[`${colors.accent.primary}08`, 'transparent'] as any}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradient}
        />
        <View style={styles.header}>
          <View style={styles.levelCircle}>
            <LinearGradient
              colors={colors.gradient.primary as any}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.levelGradient}
            >
              <Text style={styles.levelNumber}>{level}</Text>
            </LinearGradient>
          </View>
          <View style={styles.infoWrapper}>
            <Text style={styles.title}>{title}</Text>
            <View style={styles.streakWrapper}>
              <FlameIcon size={14} streak={user.currentStreak} isAnimated={false} />
              <Text style={styles.streakText}>
                {user.currentStreak > 0 ? `${user.currentStreak} day streak` : 'Start your streak!'}
              </Text>
            </View>
          </View>
        </View>
        <XPBar totalXP={user.totalXp} currentLevel={level} showLevel={false} style={styles.xpBar} />
      </Card>
    </Animated.View>
  );
};

const styles = createThemedStyles(() => ({
  container: {
    marginBottom: spacing.lg,
    overflow: 'hidden',
  },
  gradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  levelCircle: {
    marginRight: spacing.md,
  },
  levelGradient: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  levelNumber: {
    fontSize: 22,
    fontFamily: fontFamilies.bold,
    color: '#fff',
  },
  infoWrapper: {
    flex: 1,
  },
  title: {
    fontSize: 17,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    marginBottom: spacing.xs,
    letterSpacing: -0.2,
  },
  streakWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  streakText: {
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
  },
  xpBar: {
    marginTop: spacing.sm,
  },
} satisfies ThemedStyleSheet));

export default LevelCard;
