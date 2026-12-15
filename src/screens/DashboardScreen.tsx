import React from 'react';
import {
  Pressable,
  Image,
  RefreshControl,
  ScrollView,
  Text,
  View,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useNavigation } from '@react-navigation/native';
import { format } from 'date-fns';
import { enUS, fr } from 'date-fns/locale';
import { colors } from '../theme';
import { styles } from '../components/dashboard/dashboardStyles';
import { HabitCard, ProgressRing, StatCard, TaskItem } from '../components/dashboard/DashboardPrimitives';
import { useAppStore } from '../store/useAppStore';
import { getLevelInfo } from '../data/levels';
import { getStreakMultiplier } from '../engine/xp';
import { getGreeting } from '../utils/helpers';
import { useTranslation } from '../i18n';
import AnimatedNumber from '../components/ui/AnimatedNumber';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const today = () => new Date().toISOString().slice(0, 10);

export default function DashboardScreen() {
  const navigation = useNavigation<any>();
  const { t, language } = useTranslation();
  const user = useAppStore((state) => state.user);
  const tasks = useAppStore((state) => state.tasks);
  const habits = useAppStore((state) => state.habits);
  const completeTask = useAppStore((state) => state.completeTask);
  const logHabit = useAppStore((state) => state.logHabit);
  const updateStreak = useAppStore((state) => state.updateStreak);
  const [refreshing, setRefreshing] = React.useState(false);

  const date = today();
  const levelInfo = getLevelInfo(user.totalXp);
  const streakMultiplier = getStreakMultiplier(user.currentStreak);

  const todayTasks = tasks
    .filter((task) => !task.completed && (!task.dueDate || task.dueDate.startsWith(date)))
    .slice(0, 4);

  const completedToday = tasks.filter((task) => task.completedAt?.startsWith(date)).length;
  const habitsCompleted = habits.filter((habit) =>
    habit.completions.some((item) => item.date === date)
  ).length;

  const dailyProgress = habits.length > 0
    ? (completedToday + habitsCompleted) / (habits.length + Math.max(1, todayTasks.length))
    : Math.min(1, completedToday / Math.max(1, todayTasks.length));

  const onRefresh = React.useCallback(async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setRefreshing(true);
    updateStreak();
    setTimeout(() => setRefreshing(false), 600);
  }, [updateStreak]);

  const hasPhoto = user.avatar.startsWith('data:image/') ||
    user.avatar.startsWith('file:') ||
    user.avatar.startsWith('content:');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.accent.primary}
            colors={[colors.accent.primary]}
          />
        }
      >
        {/* Header Section */}
        <Animated.View entering={FadeInDown.duration(400).springify()} style={styles.header}>
          <View style={styles.headerLeft}>
            <Pressable
              style={styles.avatar}
              onPress={() => navigation.navigate('More', { screen: 'Profile' })}
            >
              {hasPhoto ? (
                <Image source={{ uri: user.avatar }} style={styles.avatarImage} />
              ) : (
                <Text style={styles.avatarEmoji}>{user.avatar || '🧙‍♂️'}</Text>
              )}
            </Pressable>
            <View style={styles.headerGreeting}>
              <Text style={styles.greetingText}>{t(getGreeting())},</Text>
              <Text style={styles.userName}>{user.name}</Text>
            </View>
          </View>
          <View style={styles.streakContainer}>
            <Text style={styles.streakEmoji}>🔥</Text>
            <Text style={styles.streakNumber}>{user.currentStreak}</Text>
          </View>
        </Animated.View>

        {/* Date Badge */}
        <Animated.View entering={FadeInDown.duration(400).delay(100)} style={styles.dateContainer}>
          <Text style={styles.dateText}>
            {format(new Date(), 'EEEE d MMMM', {
              locale: language === 'fr' ? fr : enUS,
            })}
          </Text>
        </Animated.View>

        {/* Main Hero Card */}
        <Animated.View entering={FadeInDown.duration(500).delay(150)} style={styles.heroContainer}>
          <LinearGradient
            colors={colors.gradient.primary as [string, string]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroCard}
          >
            {/* Decorative Elements */}
            <View style={styles.heroDecorCircle1} />
            <View style={styles.heroDecorCircle2} />

            <View style={styles.heroTopSection}>
              <View style={styles.levelBadge}>
                <Text style={styles.levelLabel}>LEVEL</Text>
                <Text style={styles.levelNumber}>{levelInfo.level}</Text>
              </View>
              {streakMultiplier > 1 && (
                <View style={styles.multiplierBadge}>
                  <Text style={styles.multiplierText}>×{streakMultiplier.toFixed(1)}</Text>
                </View>
              )}
            </View>

            <Text style={styles.heroTitle}>{t(levelInfo.title)}</Text>

            <View style={styles.heroProgressSection}>
              <View style={styles.xpInfo}>
                <AnimatedNumber
                  value={user.totalXp}
                  formatter={(n) => `${Math.round(n).toLocaleString()}`}
                  style={styles.xpTotal}
                />
                <Text style={styles.xpLabel}>Total XP</Text>
              </View>

              <View style={styles.progressBarContainer}>
                <View style={styles.progressBar}>
                  <View
                    style={[
                      styles.progressFill,
                      { width: `${levelInfo.progress * 100}%` }
                    ]}
                  />
                </View>
                <Text style={styles.progressText}>
                  {levelInfo.currentLevelXP} / {levelInfo.nextLevelXP} XP
                </Text>
              </View>
            </View>
          </LinearGradient>
        </Animated.View>

        {/* Daily Progress Section */}
        <Animated.View entering={FadeInDown.duration(500).delay(200)} style={styles.progressSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('Daily progress')}</Text>
            <View style={styles.progressStats}>
              <Text style={styles.progressStatsText}>
                {completedToday + habitsCompleted} {t('actions')}
              </Text>
            </View>
          </View>

          <View style={styles.dailyProgressCard}>
            <ProgressRing progress={dailyProgress} size={110} strokeWidth={10} />
            <View style={styles.dailyProgressInfo}>
              <Text style={styles.dailyProgressTitle}>
                {dailyProgress >= 1 ? t('Complete!') : t('Keep going')}
              </Text>
              <Text style={styles.dailyProgressSubtitle}>
                {dailyProgress < 1 ? `${Math.round((1 - dailyProgress) * 100)}% ${t('remaining')}` : t('Great job today!')}
              </Text>
            </View>
          </View>
        </Animated.View>

        {/* Quick Stats */}
        <View style={styles.statsGrid}>
          <StatCard
            icon="check-square"
            value={completedToday}
            label={t('Tasks')}
            color={colors.accent.primary}
            onPress={() => navigation.navigate('Tasks')}
            delay={250}
          />
          <StatCard
            icon="repeat"
            value={`${habitsCompleted}/${habits.length}`}
            label={t('Habits')}
            color={colors.accent.success}
            onPress={() => navigation.navigate('Habits')}
            delay={300}
          />
        </View>

        {/* Today's Focus */}
        {todayTasks.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{t("Today's focus")}</Text>
              <Pressable onPress={() => navigation.navigate('Tasks')}>
                <Text style={styles.seeAllText}>{t('See all')}</Text>
              </Pressable>
            </View>
            <View style={styles.tasksList}>
              {todayTasks.map((task, index) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onComplete={() => {
                    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                    completeTask(task.id);
                  }}
                  index={index}
                />
              ))}
            </View>
          </View>
        )}

        {/* Habits Section */}
        {habits.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{t('Habits')}</Text>
              <Pressable onPress={() => navigation.navigate('Habits')}>
                <Text style={styles.seeAllText}>{t('See all')}</Text>
              </Pressable>
            </View>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.habitsScroll}
            >
              {habits.slice(0, 5).map((habit, index) => {
                const isCompleted = habit.completions.some((item) => item.date === date);
                return (
                  <HabitCard
                    key={habit.id}
                    habit={habit}
                    isCompleted={isCompleted}
                    onToggle={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      logHabit(habit.id, date);
                    }}
                    index={index}
                  />
                );
              })}
            </ScrollView>
          </View>
        )}

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}
