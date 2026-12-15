import React from 'react';
import { Image, Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { format } from 'date-fns';
import { enUS, fr } from 'date-fns/locale';
import { colors } from '../theme';
import { styles } from '../components/dashboard/dashboardStyles';
import BrandLogo from '../components/brand/BrandLogo';
import { useAppStore } from '../store/useAppStore';
import { getLevelInfo } from '../data/levels';
import { getGreeting } from '../utils/helpers';
import { useTranslation } from '../i18n';
import AnimatedNumber from '../components/ui/AnimatedNumber';

const today = () => new Date().toISOString().slice(0, 10);
const blue = '#3B82F6';
const sky = '#60A5FA';

const exploreItems = [
  { name: 'Goals', screen: 'Goals', icon: 'target', countKey: 'goals' },
  { name: 'Projects', screen: 'Projects', icon: 'folder', countKey: 'projects' },
  { name: 'Skills', screen: 'Skills', icon: 'trending-up', countKey: 'skills' },
  { name: 'Health', screen: 'Health', icon: 'heart', countKey: 'healthEntries' },
  { name: 'Reading', screen: 'Reading', icon: 'book-open', countKey: 'books' },
  { name: 'Analytics', screen: 'Analytics', icon: 'bar-chart-2', countKey: null },
] as const;

export default function DashboardScreen() {
  const navigation = useNavigation<any>();
  const { t, language } = useTranslation();
  const user = useAppStore((state) => state.user);
  const tasks = useAppStore((state) => state.tasks);
  const habits = useAppStore((state) => state.habits);
  const goals = useAppStore((state) => state.goals);
  const projects = useAppStore((state) => state.projects);
  const skills = useAppStore((state) => state.skills);
  const healthEntries = useAppStore((state) => state.healthEntries);
  const books = useAppStore((state) => state.books);
  const completeTask = useAppStore((state) => state.completeTask);
  const logHabit = useAppStore((state) => state.logHabit);
  const updateStreak = useAppStore((state) => state.updateStreak);
  const [refreshing, setRefreshing] = React.useState(false);

  const date = today();
  const levelInfo = getLevelInfo(user.totalXp);
  const todayTasks = tasks
    .filter((task) => !task.completed && (!task.dueDate || task.dueDate.startsWith(date)))
    .slice(0, 4);
  const featuredTask = todayTasks[0];
  const nextTask = todayTasks[1];
  const focusHabit = habits.find((habit) => !habit.completions.some((item) => item.date === date)) || habits[0];
  const focusHabitDone = !!focusHabit?.completions.some((item) => item.date === date);
  const checkpointDays = user.currentStreak === 0 ? 0 : ((user.currentStreak - 1) % 7) + 1;
  const streakProgress = Math.min(1, checkpointDays / 7);

  const onRefresh = React.useCallback(async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setRefreshing(true);
    updateStreak();
    setTimeout(() => setRefreshing(false), 600);
  }, [updateStreak]);

  const hasPhoto = user.avatar.startsWith('data:image/') ||
    user.avatar.startsWith('file:') ||
    user.avatar.startsWith('content:');

  const getCategoryCount = (key: (typeof exploreItems)[number]['countKey']) => {
    if (!key) return null;
    const count = { goals: goals.length, projects: projects.length, skills: skills.length, healthEntries: healthEntries.length, books: books.length }[key];
    return count > 0 ? count : null;
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={blue} colors={[blue]} />
        }
      >
        <Animated.View entering={FadeInDown.duration(360)} style={styles.topBar}>
          <BrandLogo size={34} />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('Open your profile')}
            style={styles.avatar}
            onPress={() => navigation.navigate('More', { screen: 'Profile' })}
          >
            {hasPhoto ? (
              <Image source={{ uri: user.avatar }} style={styles.avatarImage} />
            ) : (
              <Text style={styles.avatarEmoji}>{user.avatar || '🙂'}</Text>
            )}
          </Pressable>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(380).delay(40)} style={styles.welcomeBlock}>
          <Text style={styles.greetingText}>{t(getGreeting())}, {user.name.trim().split(/\s+/)[0] || t('there')} 👋</Text>
          <Text style={styles.dateText}>
            {format(new Date(), 'EEEE, d MMMM', { locale: language === 'fr' ? fr : enUS })}
          </Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(400).delay(90)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionEyebrow}>{t('MAKE TODAY COUNT')}</Text>
              <Text style={styles.sectionTitle}>{t("Today's focus")}</Text>
            </View>
            <Pressable style={styles.seeAllButton} onPress={() => navigation.navigate('Tasks')}>
              <Text style={styles.seeAllText}>{t('See all')}</Text>
              <Feather name="arrow-up-right" size={15} color={sky} />
            </Pressable>
          </View>

          <View style={styles.focusGrid}>
            <LinearGradient
              colors={['#0D1A30', '#10294B']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.featuredFocusCard}
            >
              <View style={styles.focusCardTop}>
                <View style={styles.focusIcon}>
                  <Feather name={featuredTask ? 'target' : 'flag'} size={19} color="#93C5FD" />
                </View>
                <Text style={styles.focusEyebrow}>{featuredTask ? t('TOP PRIORITY') : t('YOUR NEXT WIN')}</Text>
              </View>
              <Text style={styles.featuredFocusTitle} numberOfLines={3}>
                {featuredTask ? featuredTask.title : t('Plan your first win')}
              </Text>
              <Text style={styles.featuredFocusDescription} numberOfLines={2}>
                {featuredTask?.description || t('Choose one important thing to move forward today.')}
              </Text>
              <View style={styles.featuredFocusFooter}>
                <View style={styles.xpPill}>
                  <Feather name="zap" size={12} color="#BFDBFE" />
                  <Text style={styles.xpPillText}>+{featuredTask?.xpReward || 25} XP</Text>
                </View>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={featuredTask ? t('Complete priority task') : t('Create a task')}
                  style={styles.focusActionButton}
                  onPress={() => {
                    if (featuredTask) {
                      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
                      completeTask(featuredTask.id);
                    } else {
                      navigation.navigate('Tasks');
                    }
                  }}
                >
                  <Feather name={featuredTask ? 'check' : 'arrow-up-right'} size={18} color="#07111F" />
                </Pressable>
              </View>
            </LinearGradient>

            <View style={styles.focusAside}>
              <Pressable
                style={[styles.smallFocusCard, styles.smallFocusBlue]}
                onPress={() => nextTask ? navigation.navigate('Tasks') : navigation.navigate('More', { screen: 'Goals' })}
              >
                <View style={styles.smallCardIcon}>
                  <Feather name={nextTask ? 'check-square' : 'flag'} size={17} color="#60A5FA" />
                </View>
                <Text style={styles.smallCardEyebrow}>{nextTask ? t('UP NEXT') : t('SET A GOAL')}</Text>
                <Text style={styles.smallCardTitle} numberOfLines={2}>
                  {nextTask?.title || t('Goals')}
                </Text>
                <Text style={styles.smallCardMeta}>{nextTask ? `+${nextTask.xpReward || 25} XP` : t('Make it measurable')}</Text>
              </Pressable>

              <Pressable
                style={[styles.smallFocusCard, styles.smallFocusSky]}
                onPress={() => {
                  if (focusHabit && !focusHabitDone) {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                    logHabit(focusHabit.id, date);
                  } else {
                    navigation.navigate('Habits');
                  }
                }}
              >
                <View style={styles.smallCardIcon}>
                  <Feather name={focusHabitDone ? 'check-circle' : 'repeat'} size={17} color="#7DD3FC" />
                </View>
                <Text style={styles.smallCardEyebrow}>{t("TODAY'S HABIT")}</Text>
                <Text style={styles.smallCardTitle} numberOfLines={2}>
                  {focusHabit?.title || t('Create a habit')}
                </Text>
                <Text style={styles.smallCardMeta}>{focusHabitDone ? t('Completed') : focusHabit ? t('Tap to complete') : t('Start small')}</Text>
              </Pressable>
            </View>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(400).delay(150)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionEyebrow}>{t('YOUR MOMENTUM')}</Text>
              <Text style={styles.sectionTitle}>{t('Your journey')}</Text>
            </View>
            <View style={styles.levelPill}>
              <Feather name="award" size={13} color="#BFDBFE" />
              <Text style={styles.levelPillText}>{t('LEVEL')} {levelInfo.level}</Text>
            </View>
          </View>

          <LinearGradient
            colors={['#08152A', '#0D2140']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.journeyCard}
          >
            <View style={styles.journeyMainRow}>
              <AnimatedNumber
                value={user.currentStreak}
                formatter={(value) => `${Math.round(value)}`}
                style={styles.streakValue}
              />
              <View style={styles.journeyCopy}>
                <Text style={styles.journeyTitle}>{t('day streak')}</Text>
                <Text style={styles.journeySubtitle}>
                  {t('Best streak')}: {user.longestStreak} {t('days')}
                </Text>
              </View>
              <View style={styles.journeyFlame}>
                <Feather name="zap" size={21} color="#60A5FA" />
              </View>
            </View>

            <View style={styles.streakTrack}>
              <View style={[styles.streakFill, { width: `${streakProgress * 100}%` }]} />
            </View>
            <View style={styles.journeyFooter}>
              <Text style={styles.journeyHint}>
                {checkpointDays === 7 ? t('Weekly checkpoint reached!') : `${checkpointDays}/7 ${t('days to your next checkpoint')}`}
              </Text>
              <Text style={styles.journeyXp}>
                {Math.round(levelInfo.currentLevelXP)} / {Math.round(levelInfo.nextLevelXP)} XP
              </Text>
            </View>
          </LinearGradient>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(400).delay(210)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionEyebrow}>{t('FIND YOUR NEXT STEP')}</Text>
              <Text style={styles.sectionTitle}>{t('Explore categories')}</Text>
            </View>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesScroll}>
            {exploreItems.map((item) => {
              const count = getCategoryCount(item.countKey);
              return (
                <Pressable
                  key={item.screen}
                  style={styles.categoryCard}
                  onPress={() => navigation.navigate('More', { screen: item.screen })}
                >
                  <View style={styles.categoryIcon}>
                    <Feather name={item.icon as any} size={20} color={sky} />
                  </View>
                  <Text style={styles.categoryTitle}>{t(item.name)}</Text>
                  {count !== null && <Text style={styles.categoryCount}>{count} {t('items')}</Text>}
                  {count === null && <Feather name="arrow-up-right" size={13} color={colors.text.muted} />}
                </Pressable>
              );
            })}
          </ScrollView>
        </Animated.View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}
