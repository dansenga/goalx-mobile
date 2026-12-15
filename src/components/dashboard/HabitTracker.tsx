import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Feather } from '@expo/vector-icons';
import { colors, spacing, borderRadius, duration, stagger } from '../../theme';
import { fontFamilies } from '../../theme/typography';
import { useAppStore } from '../../store/useAppStore';

export const HabitTracker: React.FC = () => {
  const habits = useAppStore((s) => s.habits);
  const logHabit = useAppStore((s) => s.logHabit);
  const today = new Date().toISOString().slice(0, 10);

  const handleToggleHabit = (habitId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    logHabit(habitId, today);
  };

  const activeHabits = habits.slice(0, 6);

  if (activeHabits.length === 0) {
    return null;
  }

  return (
    <Animated.View entering={FadeInDown.duration(duration.entrance).delay(400).springify()}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Daily Habits</Text>
        <Text style={styles.count}>{activeHabits.length} active</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {activeHabits.map((habit, index) => {
          const isCompletedToday = habit.completions.some((c) => c.date === today);
          const isPerfectStreak = habit.currentStreak >= 7;

          return (
            <Animated.View
              key={habit.id}
              entering={FadeInUp.duration(duration.fast).delay(index * stagger.sm).springify()}
            >
              <Pressable
                onPress={() => handleToggleHabit(habit.id)}
                style={[
                  styles.habitButton,
                  isCompletedToday && styles.habitCompleted,
                ]}
              >
                <View style={[
                  styles.habitIconWrapper,
                  isCompletedToday && styles.habitIconCompleted,
                ]}>
                  <Text style={styles.habitIcon}>{habit.icon}</Text>
                </View>
                <Text style={styles.habitTitle} numberOfLines={1}>
                  {habit.title}
                </Text>
                <View style={styles.streakRow}>
                  <Text style={[
                    styles.habitStreak,
                    isPerfectStreak && styles.perfectStreak,
                  ]}>
                    {habit.currentStreak}
                  </Text>
                  <Text style={styles.streakLabel}>🔥</Text>
                </View>
                {isCompletedToday && (
                  <View style={styles.checkMark}>
                    <Feather name="check" size={10} color="#fff" />
                  </View>
                )}
              </Pressable>
            </Animated.View>
          );
        })}
      </ScrollView>
    </Animated.View>
  );
};

const styles = createThemedStyles(() => ({
  container: {
    marginBottom: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: 17,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    letterSpacing: -0.2,
  },
  count: {
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.muted,
  },
  scrollContent: {
    paddingRight: spacing.md,
  },
  habitButton: {
    width: 96,
    padding: spacing.sm,
    marginRight: spacing.sm,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.bg.card,
    borderWidth: 1,
    borderColor: colors.surface.border,
    alignItems: 'center',
  },
  habitCompleted: {
    borderColor: colors.accent.success,
    backgroundColor: `${colors.accent.success}08`,
  },
  habitIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.bg.elevated,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  habitIconCompleted: {
    backgroundColor: `${colors.accent.success}15`,
  },
  habitIcon: {
    fontSize: 20,
  },
  habitTitle: {
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: 4,
  },
  streakRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  habitStreak: {
    fontSize: 11,
    fontFamily: fontFamilies.bold,
    color: colors.text.muted,
  },
  perfectStreak: {
    color: colors.accent.warning,
  },
  streakLabel: {
    fontSize: 10,
  },
  checkMark: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: colors.accent.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
} satisfies ThemedStyleSheet));

export default HabitTracker;
