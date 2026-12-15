import React from 'react';
import { Pressable, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import Animated, { FadeInDown, FadeIn, SlideInRight } from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient as SvgGradient, Stop } from 'react-native-svg';
import type { Habit, Task } from '../../data/db';
import { colors } from '../../theme';
import { getPriorityColor } from '../../utils/helpers';
import { styles } from './dashboardStyles';

// Progress Ring Component
export function ProgressRing({
  progress,
  size = 100,
  strokeWidth = 8,
  gradientColors = ['#7C5CFC', '#38BDF8'],
}: {
  progress: number;
  size?: number;
  strokeWidth?: number;
  gradientColors?: string[];
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const clampedProgress = Math.max(0, Math.min(1, progress));
  const strokeDashoffset = circumference * (1 - clampedProgress);

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size}>
        <Defs>
          <SvgGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={gradientColors[0]} />
            <Stop offset="100%" stopColor={gradientColors[1]} />
          </SvgGradient>
        </Defs>
        {/* Background Circle */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={colors.surface.border}
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Progress Circle */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#progressGradient)"
          strokeWidth={strokeWidth}
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          fill="none"
        />
      </Svg>
      <View style={{ position: 'absolute', alignItems: 'center' }}>
        <Text style={styles.ringValue}>{Math.round(clampedProgress * 100)}%</Text>
        <Text style={styles.ringLabel}>Today</Text>
      </View>
    </View>
  );
}

// Stat Card Component
export function StatCard({
  icon,
  value,
  label,
  color,
  onPress,
  delay = 0,
}: {
  icon: keyof typeof Feather.glyphMap;
  value: string | number;
  label: string;
  color: string;
  onPress?: () => void;
  delay?: number;
}) {
  return (
    <Animated.View entering={FadeInDown.duration(400).delay(delay).springify()}>
      <Pressable
        style={styles.statCard}
        onPress={onPress}
      >
        <View style={[styles.statIconContainer, { backgroundColor: `${color}15` }]}>
          <Feather name={icon} size={20} color={color} />
        </View>
        <Text style={styles.statValue}>{value}</Text>
        <Text style={styles.statLabel}>{label}</Text>
      </Pressable>
    </Animated.View>
  );
}

// Task Item Component
export function TaskItem({
  task,
  onComplete,
  index,
}: {
  task: Task;
  onComplete: () => void;
  index: number;
}) {
  return (
    <Animated.View entering={SlideInRight.duration(300).delay(index * 80).springify()}>
      <Pressable
        style={styles.taskItem}
        onPress={onComplete}
      >
        <View style={[styles.taskPriorityIndicator, { backgroundColor: getPriorityColor(task.priority) }]} />
        <View style={styles.taskCheckbox}>
          <Feather name="circle" size={20} color={colors.text.muted} />
        </View>
        <View style={styles.taskContent}>
          <Text style={styles.taskTitle} numberOfLines={1}>{task.title}</Text>
          <Text style={styles.taskCategory}>{task.category || 'Personal'}</Text>
        </View>
        <View style={styles.taskXpBadge}>
          <Text style={styles.taskXpText}>+{task.xpReward || 25}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

// Habit Card Component
export function HabitCard({
  habit,
  isCompleted,
  onToggle,
  index,
}: {
  habit: Habit;
  isCompleted: boolean;
  onToggle: () => void;
  index: number;
}) {
  return (
    <Animated.View entering={FadeIn.duration(300).delay(index * 60)}>
      <Pressable
        style={[styles.habitCard, isCompleted && styles.habitCardCompleted]}
        onPress={onToggle}
      >
        <Text style={styles.habitIcon}>{habit.icon}</Text>
        <Text style={styles.habitTitle} numberOfLines={1}>{habit.title}</Text>
        <View style={styles.habitStreakBadge}>
          <Text style={styles.habitStreakText}>🔥 {habit.currentStreak}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}
