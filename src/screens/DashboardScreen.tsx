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
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { format } from 'date-fns';
import { enUS, fr } from 'date-fns/locale';
import { styles } from '../components/dashboard/dashboardStyles';
import BrandLogo from '../components/brand/BrandLogo';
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
  const actionCount = completedToday + habitsCompleted;

  const dailyProgress = habits.length > 0
    ? actionCount / (habits.length + Math.max(1, todayTasks.length))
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
            tintColor="#3B82F6"
            colors={['#3B82F6']}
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
          <Feather name="calendar" size={14} color="#60A5FA" />
          <Text style={styles.dateText}>
            {format(new Date(), 'EEEE d MMMM', {
              locale: language === 'fr' ? fr : enUS,
            })}
          </Text>
        </Animated.View>

        {/* Main Hero Card */}
        <Animated.View entering={FadeInDown.duration(500).delay(150)} style={styles.heroContainer}>
          <LinearGradient
            colors={['#10294B', '#1D4ED8'] as const}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroCard}
          >
            {/* Decorative Elements */}
            <View style={styles.heroDecorCircle1} />
            <View style={styles.heroDecorCircle2} />

            <View style={styles.heroTopSection}>
              <View style={styles.heroLevelWrap}>
                <BrandLogo size={28} wordmark={false} />
                <View style={styles.levelBadge}>
                  <Text style={styles.levelLabel}>LEVEL</Text>
                  <Text style={styles.levelNumber}>{levelInfo.level}</Text>
                </View>
              </View>
              {streakMultiplier > 1 && (
                <View style={styles.multiplierBadge}>
                  <Text style={styles.multiplierText}>×{streakMultiplier.toFixed(1)}</Text>
                </View>
              )}
            </View>

            <Text style={styles.heroTitle}>{t(levelInfo.title)}</Text>
            <Text style={styles.heroSubtitle}>{t('One good decision at a time.')}</Text>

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
                {dailyProgress >= 1 ? t('Complete!') : actionCount === 0 ? t('Ready when you are') : t('Keep going')}
              </Text>
              <Text style={styles.dailyProgressSubtitle}>
                {dailyProgress >= 1
                  ? t('Great job today!')
                  : actionCount === 0
                    ? t('Start with one small win.')
                    : `${Math.round((1 - dailyProgress) * 100)}% ${t('remaining')}`}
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
            color="#3B82F6"
            onPress={() => navigation.navigate('Tasks')}
            delay={250}
          />
          <StatCard
            icon="repeat"
            value={`${habitsCompleted}/${habits.length}`}
            label={t('Habits')}
            color="#60A5FA"
            onPress={() => navigation.navigate('Habits')}
            delay={300}
          />
        </View>

        {/* Today's Focus */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t("Today's focus")}</Text>
            <Pressable onPress={() => navigation.navigate('Tasks')}>
              <Text style={styles.seeAllText}>{t('See all')}</Text>
            </Pressable>
          </View>
          {todayTasks.length > 0 ? (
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
          ) : (
            <Pressable style={styles.emptyActionCard} onPress={() => navigation.navigate('Tasks')}>
              <View style={styles.emptyActionIcon}>
                <Feather name="plus" size={18} color="#60A5FA" />
              </View>
              <View style={styles.emptyActionCopy}>
                <Text style={styles.emptyActionTitle}>{t('Set your first priority')}</Text>
                <Text style={styles.emptyActionSubtitle}>{t('A small task is a strong start.')}</Text>
              </View>
              <Feather name="arrow-up-right" size={16} color="#60A5FA" />
            </Pressable>
          )}
        </View>

        {/* Habits Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t('Habits')}</Text>
            <Pressable onPress={() => navigation.navigate('Habits')}>
              <Text style={styles.seeAllText}>{t('See all')}</Text>
            </Pressable>
          </View>
          {habits.length > 0 ? (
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
          ) : (
            <Pressable style={styles.emptyActionCard} onPress={() => navigation.navigate('Habits')}>
              <View style={[styles.emptyActionIcon, styles.emptyHabitIcon]}>
                <Feather name="repeat" size={17} color="#60A5FA" />
              </View>
              <View style={styles.emptyActionCopy}>
                <Text style={styles.emptyActionTitle}>{t('Build a habit that sticks')}</Text>
                <Text style={styles.emptyActionSubtitle}>{t('Make your next good choice repeatable.')}</Text>
              </View>
              <Feather name="arrow-up-right" size={16} color="#60A5FA" />
            </Pressable>
          )}
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}
