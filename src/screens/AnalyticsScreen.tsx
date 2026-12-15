import { createThemedStyles, type ThemedStyleSheet } from '../theme/dynamicStyles';
import React, { useMemo, useState } from 'react';
import { View, ScrollView, Text, Pressable } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Feather } from '@expo/vector-icons';
import { format, subDays } from 'date-fns';
import { enUS, fr } from 'date-fns/locale';
import { colors, spacing, borderRadius } from '../theme';
import { fontFamilies, tabularNums, typography } from '../theme/typography';
import { useAppStore } from '../store/useAppStore';
import { Card } from '../components/ui/Card';
import { XPBar } from '../components/ui/XPBar';
import { AnimatedNumber } from '../components/ui/AnimatedNumber';
import ProgressBar from '../components/ui/ProgressBar';
import { formatNumber } from '../utils/helpers';
import { getStreakMultiplier } from '../engine/xp';
import { useTranslation } from '../i18n';

export default function AnalyticsScreen() {
  const { t, language } = useTranslation();
  const user = useAppStore((s) => s.user);
  const tasks = useAppStore((s) => s.tasks);
  const habits = useAppStore((s) => s.habits);
  const skills = useAppStore((s) => s.skills);
  const goals = useAppStore((s) => s.goals);
  const xpLog = useAppStore((s) => s.xpLog);

  const todayStr = new Date().toISOString().slice(0, 10);
  const completedTasks = tasks.filter((item) => item.completed).length;
  const completedGoals = goals.filter((item) => item.completed).length;
  const totalSkillsXP = skills.reduce((sum, item) => sum + item.xp, 0);
  const totalHabitLogs = habits.reduce((sum, h) => sum + h.completions.length, 0);
  const completedHabitsToday = habits.filter((habit) =>
    habit.completions.some((completion) => completion.date === todayStr)
  ).length;
  const streakMultiplier = getStreakMultiplier(user.currentStreak);

  const taskCompletion = tasks.length ? Math.round((completedTasks / tasks.length) * 100) : 0;
  const goalCompletion = goals.length ? Math.round((completedGoals / goals.length) * 100) : 0;
  const habitTodayRate = habits.length ? Math.round((completedHabitsToday / habits.length) * 100) : 0;

  const last7Days = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 7 }, (_, i) => {
      const dateObj = subDays(now, 6 - i);
      const iso = format(dateObj, 'yyyy-MM-dd');
      const dayLabel = format(dateObj, 'EEE', { locale: language === 'fr' ? fr : enUS }).slice(0, 3);
      const fullLabel = format(dateObj, 'EEE d MMM', { locale: language === 'fr' ? fr : enUS });
      const xp = xpLog
        .filter((entry) => entry.timestamp.startsWith(iso))
        .reduce((sum, entry) => sum + entry.amount, 0);
      return { iso, dayLabel, fullLabel, xp };
    });
  }, [xpLog, language]);

  const weeklyXP = useMemo(
    () => last7Days.reduce((sum, d) => sum + d.xp, 0),
    [last7Days]
  );
  const maxDayXP = useMemo(
    () => Math.max(10, ...last7Days.map((d) => d.xp)),
    [last7Days]
  );

  const [selectedDayIso, setSelectedDayIso] = useState<string>(last7Days[last7Days.length - 1].iso);
  const selectedDay = last7Days.find((d) => d.iso === selectedDayIso) || last7Days[last7Days.length - 1];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Animated.View entering={FadeInDown.duration(240)}>
        <Card variant="elevated" style={styles.mainCard} contentStyle={styles.mainCardContent}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.eyebrow}>{t('Reflect and grow').toUpperCase()}</Text>
              <Text style={styles.cardTitle}>{t('Overall Progress')}</Text>
            </View>
            <View style={styles.multiplierBadge}>
              <Feather name="zap" size={13} color={colors.accent.warning} />
              <Text style={styles.multiplierText}>×{streakMultiplier.toFixed(2)}</Text>
            </View>
          </View>

          <XPBar totalXP={user.totalXp} style={styles.xpBar} />

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <AnimatedNumber
                value={user.totalXp}
                formatter={(n) => formatNumber(Math.round(n))}
                style={styles.statValue}
              />
              <Text style={styles.statLabel}>{t('Total XP')}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <AnimatedNumber value={user.level} style={styles.statValue} />
              <Text style={styles.statLabel}>{t('Level')}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <AnimatedNumber value={user.longestStreak} style={styles.statValue} />
              <Text style={styles.statLabel}>{t('Best Streak')}</Text>
            </View>
          </View>
        </Card>
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(260).delay(50)} style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { marginBottom: 0 }]}>{t('Last 7 days XP')}</Text>
          <Text style={styles.weekXP}>+{formatNumber(weeklyXP)} XP</Text>
        </View>

        <Card variant="default" contentStyle={styles.chartCardContent}>
          <View style={styles.chartHeader}>
            <Text style={styles.selectedDayLabel}>{selectedDay.fullLabel}</Text>
            <Text style={styles.selectedDayXP}>+{selectedDay.xp.toLocaleString()} XP</Text>
          </View>

          <View style={styles.barsContainer}>
            {last7Days.map((day) => {
              const ratio = day.xp / maxDayXP;
              const barHeight = Math.max(8, Math.round(ratio * 108));
              const isSelected = day.iso === selectedDay.iso;
              const isToday = day.iso === todayStr;

              return (
                <Pressable
                  key={day.iso}
                  onPress={() => {
                    Haptics.selectionAsync().catch(() => {});
                    setSelectedDayIso(day.iso);
                  }}
                  style={styles.barColumn}
                >
                  <View style={styles.barTrack}>
                    <View
                      style={[
                        styles.barFill,
                        {
                          height: barHeight,
                          backgroundColor: isSelected
                            ? colors.accent.primary
                            : day.xp > 0
                            ? colors.accent.secondary
                            : colors.surface.borderStrong,
                          opacity: isSelected ? 1 : day.xp > 0 ? 0.68 : 0.45,
                        },
                      ]}
                    />
                  </View>
                  <Text
                    style={[
                      styles.barLabel,
                      (isSelected || isToday) && styles.barLabelActive,
                    ]}
                  >
                    {day.dayLabel}
                  </Text>
                </Pressable>
              );
            })}
          </View>
          <Text style={styles.chartHint}>{t('Tap a bar for details')}</Text>
        </Card>
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(260).delay(90)} style={styles.section}>
        <Text style={styles.sectionTitle}>{t('Personal Records')}</Text>
        <View style={styles.summaryGrid}>
          <Card style={styles.summaryCard} contentStyle={styles.summaryCardContent}>
            <View style={[styles.recordIcon, { backgroundColor: colors.accent.successSoft }]}>
              <Feather name="check-square" size={18} color={colors.accent.success} />
            </View>
            <AnimatedNumber value={completedTasks} style={styles.summaryValue} />
            <Text style={styles.summaryLabel}>{t('Tasks Done')}</Text>
          </Card>

          <Card style={styles.summaryCard} contentStyle={styles.summaryCardContent}>
            <View style={[styles.recordIcon, { backgroundColor: colors.accent.soft }]}>
              <Feather name="target" size={18} color={colors.accent.primary} />
            </View>
            <AnimatedNumber value={completedGoals} style={styles.summaryValue} />
            <Text style={styles.summaryLabel}>{t('Goals Complete')}</Text>
          </Card>

          <Card style={styles.summaryCard} contentStyle={styles.summaryCardContent}>
            <View style={[styles.recordIcon, { backgroundColor: colors.accent.warningSoft }]}>
              <Feather name="zap" size={18} color={colors.accent.warning} />
            </View>
            <AnimatedNumber value={user.currentStreak} style={styles.summaryValue} />
            <Text style={styles.summaryLabel}>{t('Active streak')}</Text>
          </Card>

          <Card style={styles.summaryCard} contentStyle={styles.summaryCardContent}>
            <View style={[styles.recordIcon, { backgroundColor: colors.accent.infoSoft }]}>
              <Feather name="repeat" size={18} color={colors.accent.info} />
            </View>
            <AnimatedNumber value={totalHabitLogs} style={styles.summaryValue} />
            <Text style={styles.summaryLabel}>{t('Habit logs')}</Text>
          </Card>
        </View>
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(260).delay(130)} style={styles.section}>
        <Text style={styles.sectionTitle}>{t('Completion')}</Text>
        <Card contentStyle={styles.completionCardContent}>
          <View style={styles.completionRow}>
            <Text style={styles.completionLabel}>{t('Tasks')}</Text>
            <Text style={styles.completionValue}>
              {completedTasks}/{tasks.length} · {taskCompletion}%
            </Text>
          </View>
          <ProgressBar progress={taskCompletion} color={colors.accent.success} style={styles.progress} />

          <View style={styles.completionRow}>
            <Text style={styles.completionLabel}>{t('Goals')}</Text>
            <Text style={styles.completionValue}>
              {completedGoals}/{goals.length} · {goalCompletion}%
            </Text>
          </View>
          <ProgressBar progress={goalCompletion} color={colors.accent.primary} style={styles.progress} />

          <View style={styles.completionRow}>
            <Text style={styles.completionLabel}>{t('Habits completed today')}</Text>
            <Text style={styles.completionValue}>
              {completedHabitsToday}/{habits.length} · {habitTodayRate}%
            </Text>
          </View>
          <ProgressBar progress={habitTodayRate} color={colors.accent.warning} style={styles.progressLast} />
        </Card>
      </Animated.View>

      <Animated.View entering={FadeInDown.duration(260).delay(160)}>
        <Text style={styles.sectionTitle}>{t('Skill experience')}</Text>
        <Card contentStyle={styles.skillExpContent}>
          <View style={styles.skillExpLeft}>
            <Text style={styles.weekXP}>{formatNumber(totalSkillsXP)} XP</Text>
            <Text style={styles.weekCaption}>
              {t('Accumulated across')} {skills.length} {t('Skills').toLowerCase()}
            </Text>
          </View>
          <View style={styles.skillExpIcon}>
            <Feather name="trending-up" size={20} color={colors.accent.primary} />
          </View>
        </Card>
      </Animated.View>
    </ScrollView>
  );
}

const styles = createThemedStyles(() => ({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  content: {
    padding: spacing.md + 2,
    paddingBottom: spacing.xxl,
  },
  mainCard: {
    marginBottom: spacing.lg,
  },
  mainCardContent: {
    padding: spacing.md + 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
  },
  eyebrow: {
    ...typography.overline,
    color: colors.accent.primary,
  },
  cardTitle: {
    ...typography.title,
    color: colors.text.primary,
    marginTop: 2,
  },
  multiplierBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.accent.warningSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: borderRadius.full,
  },
  multiplierText: {
    fontSize: 12,
    fontFamily: fontFamilies.bold,
    color: colors.accent.warning,
    ...tabularNums,
  },
  xpBar: {
    marginBottom: spacing.md + 4,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.surface.divider,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: colors.surface.divider,
  },
  statValue: {
    ...typography.stat,
    color: colors.text.primary,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.muted,
    marginTop: 3,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    ...typography.subtitle,
    color: colors.text.primary,
    marginBottom: 12,
  },
  chartCardContent: {
    padding: spacing.md,
  },
  chartHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  selectedDayLabel: {
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
    textTransform: 'capitalize',
  },
  selectedDayXP: {
    fontSize: 15,
    fontFamily: fontFamilies.bold,
    color: colors.accent.primary,
    ...tabularNums,
  },
  barsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 134,
    paddingTop: 8,
  },
  barColumn: {
    flex: 1,
    alignItems: 'center',
    gap: 8,
  },
  barTrack: {
    width: 22,
    height: 108,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.bg.elevated,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  barFill: {
    width: '100%',
    borderRadius: borderRadius.sm,
  },
  barLabel: {
    fontSize: 11,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.muted,
    textTransform: 'capitalize',
  },
  barLabelActive: {
    color: colors.accent.primary,
    fontFamily: fontFamilies.bold,
  },
  chartHint: {
    fontSize: 11,
    fontFamily: fontFamilies.regular,
    color: colors.text.muted,
    textAlign: 'center',
    marginTop: 12,
  },
  summaryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  summaryCard: {
    width: '48.3%',
  },
  summaryCardContent: {
    alignItems: 'flex-start',
    padding: spacing.md,
  },
  recordIcon: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.sm + 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  summaryValue: {
    fontSize: 24,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    ...tabularNums,
  },
  summaryLabel: {
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.muted,
    marginTop: 2,
  },
  weekXP: {
    fontSize: 18,
    fontFamily: fontFamilies.bold,
    color: colors.accent.primary,
    ...tabularNums,
  },
  weekCaption: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: colors.text.muted,
    marginTop: 4,
  },
  completionCardContent: {
    padding: spacing.md,
  },
  completionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  completionLabel: {
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
  },
  completionValue: {
    fontSize: 12,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    ...tabularNums,
  },
  progress: {
    marginTop: 8,
    marginBottom: spacing.md,
  },
  progressLast: {
    marginTop: 8,
  },
  skillExpContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.md,
  },
  skillExpLeft: {
    flex: 1,
    marginRight: spacing.md,
  },
  skillExpIcon: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    backgroundColor: colors.accent.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
} satisfies ThemedStyleSheet));
