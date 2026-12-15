import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { StatCard } from '../ui/StatCard';
import { colors, spacing, duration } from '../../theme';
import { useAppStore } from '../../store/useAppStore';
import { formatNumber } from '../../utils/helpers';

export const QuickStats: React.FC = () => {
  const user = useAppStore((s) => s.user);
  const tasks = useAppStore((s) => s.tasks);
  const habits = useAppStore((s) => s.habits);
  const today = new Date().toISOString().slice(0, 10);

  const completedTasksToday = tasks.filter(
    (t) => t.completedAt && t.completedAt.startsWith(today)
  ).length;

  const totalTasksToday = tasks.filter(
    (t) => !t.completed && (!t.dueDate || t.dueDate.startsWith(today))
  ).length;

  const habitsCompletedToday = habits.filter((h) =>
    h.completions.some((c) => c.date === today)
  ).length;

  const totalHabits = habits.length;

  return (
    <Animated.View
      entering={FadeInDown.duration(duration.entrance).delay(200).springify()}
      style={styles.container}
    >
      <StatCard
        icon="zap"
        label="Total XP"
        value={formatNumber(user.totalXp)}
        color={colors.accent.primary}
        style={styles.card}
      />
      <StatCard
        icon="check-circle"
        label="Tasks Done"
        value={completedTasksToday}
        subtitle="today"
        color={colors.accent.success}
        style={styles.card}
      />
      <StatCard
        icon="target"
        label="Habits"
        value={`${habitsCompletedToday}/${totalHabits}`}
        subtitle="today"
        color={colors.accent.warning}
        style={styles.card}
      />
    </Animated.View>
  );
};

const styles = createThemedStyles(() => ({
  container: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
    marginHorizontal: -spacing.xs,
  },
  card: {
    marginHorizontal: spacing.xs,
    flex: 1,
  },
} satisfies ThemedStyleSheet));

export default QuickStats;
