import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Feather } from '@expo/vector-icons';
import { Card } from '../ui/Card';
import { colors, spacing, borderRadius, duration, stagger, spring } from '../../theme';
import { fontFamilies } from '../../theme/typography';
import { useAppStore } from '../../store/useAppStore';
import { getPriorityColor, getCategoryColor } from '../../utils/helpers';
import type { Task } from '../../data/db';

export const TodayFocus: React.FC = () => {
  const tasks = useAppStore((s) => s.tasks);
  const completeTask = useAppStore((s) => s.completeTask);
  const today = new Date().toISOString().slice(0, 10);

  const todayTasks = tasks
    .filter((t) => !t.completed && (!t.dueDate || t.dueDate.startsWith(today)))
    .slice(0, 5);

  const handleComplete = (taskId: string) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    completeTask(taskId);
  };

  const renderTask = ({ item, index }: { item: Task; index: number }) => (
    <Animated.View
      entering={FadeInUp.duration(duration.fast).delay(index * stagger.sm).springify()}
    >
      <Card
        onPress={() => {}}
        variant="default"
        style={styles.taskCard}
        contentStyle={styles.taskContent}
      >
        <Pressable
          onPress={() => handleComplete(item.id)}
          style={[styles.checkbox, { borderColor: getPriorityColor(item.priority) }]}
        >
          <Feather name="circle" size={18} color={colors.text.muted} />
        </Pressable>
        <View style={styles.taskInfo}>
          <Text style={styles.taskTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <View style={styles.taskMeta}>
            {item.category && (
              <View style={[styles.categoryDot, { backgroundColor: getCategoryColor(item.category) }]} />
            )}
            <Text style={styles.taskCategory}>{item.category || 'Personal'}</Text>
            <Text style={styles.xpBadge}>+{item.xpReward || 25} XP</Text>
          </View>
        </View>
        <View style={[styles.priorityIndicator, { backgroundColor: getPriorityColor(item.priority) }]} />
      </Card>
    </Animated.View>
  );

  if (todayTasks.length === 0) {
    return (
      <Animated.View entering={FadeInDown.duration(duration.entrance).delay(300).springify()}>
        <Text style={styles.sectionTitle}>Today's Focus</Text>
        <Card variant="default" style={styles.emptyCard}>
          <View style={styles.emptyIcon}>
            <Feather name="check-circle" size={32} color={colors.accent.success} />
          </View>
          <Text style={styles.emptyTitle}>All clear!</Text>
          <Text style={styles.emptySubtitle}>No tasks for today</Text>
        </Card>
      </Animated.View>
    );
  }

  return (
    <Animated.View entering={FadeInDown.duration(duration.entrance).delay(300).springify()}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Today's Focus</Text>
        <Text style={styles.count}>{todayTasks.length} tasks</Text>
      </View>
      <FlatList
        data={todayTasks}
        keyExtractor={(item) => item.id}
        renderItem={renderTask}
        scrollEnabled={false}
      />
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
  taskCard: {
    marginBottom: spacing.sm,
  },
  taskContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  taskInfo: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 15,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.primary,
    marginBottom: 4,
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  categoryDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  taskCategory: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: colors.text.muted,
  },
  xpBadge: {
    fontSize: 11,
    fontFamily: fontFamilies.semiBold,
    color: colors.accent.primary,
    marginLeft: spacing.sm,
  },
  priorityIndicator: {
    width: 3,
    height: 24,
    borderRadius: 1.5,
    marginLeft: spacing.sm,
  },
  emptyCard: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: `${colors.accent.success}15`,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  emptyTitle: {
    fontSize: 17,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  emptySubtitle: {
    fontSize: 14,
    fontFamily: fontFamilies.regular,
    color: colors.text.muted,
  },
} satisfies ThemedStyleSheet));

export default TodayFocus;
