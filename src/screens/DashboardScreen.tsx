import React from 'react';
import { Image, Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Feather } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { format } from 'date-fns';
import { enUS, fr } from 'date-fns/locale';
import { styles } from '../components/dashboard/dashboardStyles';
import { colors } from '../theme';
import BrandLogo from '../components/brand/BrandLogo';
import { Badge } from '../components/ui/Badge';
import { FlameIcon } from '../components/ui/FlameIcon';
import { useAppStore } from '../store/useAppStore';
import { getLevelInfo } from '../data/levels';
import { useTranslation } from '../i18n';

const today = () => new Date().toISOString().slice(0, 10);
export default function DashboardScreen() {
  const navigation = useNavigation<any>();
  const { t, language } = useTranslation();
  const violet = colors.accent.primary;
  const cyan = colors.accent.info;
  const lime = colors.accent.success;
  const user = useAppStore((state) => state.user);
  const goals = useAppStore((state) => state.goals);
  const tasks = useAppStore((state) => state.tasks);
  const badges = useAppStore((state) => state.badges);
  const completeTask = useAppStore((state) => state.completeTask);
  const updateStreak = useAppStore((state) => state.updateStreak);
  const [refreshing, setRefreshing] = React.useState(false);

  const date = today();
  const levelInfo = getLevelInfo(user.totalXp);
  const activeGoals = goals.filter((goal) => !goal.completed).slice(0, 3);
  const completedGoals = goals.filter((goal) => goal.completed).length;
  const completionRate = goals.length ? Math.round((completedGoals / goals.length) * 100) : 0;
  const dailyMissions = tasks
    .filter((task) => (!task.dueDate || task.dueDate.startsWith(date)) && (!task.completed || task.completedAt?.startsWith(date)))
    .slice(0, 4);
  const completedMissions = dailyMissions.filter((task) => task.completed).length;
  const dailyProgress = dailyMissions.length ? completedMissions / dailyMissions.length : 0;
  const weeklyGoals = goals.filter((goal) => goal.type === 'weekly' && !goal.completed).slice(0, 2);
  const unlockedBadges = badges.filter((badge) => !!badge.unlockedAt).length;
  const hasPhoto = user.avatar.startsWith('data:image/') ||
    user.avatar.startsWith('file:') ||
    user.avatar.startsWith('content:');

  const onRefresh = React.useCallback(async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    setRefreshing(true);
    updateStreak();
    setTimeout(() => setRefreshing(false), 600);
  }, [updateStreak]);

  const openProfile = () => navigation.navigate('More', { screen: 'Profile' });
  const openGoals = () => navigation.navigate('More', { screen: 'Goals' });
  const openMore = () => navigation.navigate('More');

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={violet} colors={[violet]} />
        }
      >
        <Animated.View entering={FadeInDown.duration(350)} style={styles.navbar}>
          <BrandLogo size={34} />
          <View style={styles.navActions}>
            <Pressable style={styles.iconButton} onPress={() => navigation.navigate('Tasks')} accessibilityLabel={t('Open daily missions')}>
              <Feather name="bell" size={18} color={colors.text.secondary} />
              {dailyMissions.length > 0 && <View style={styles.notificationDot} />}
            </Pressable>
            <Pressable style={styles.avatar} onPress={openProfile} accessibilityLabel={t('Open your profile')}>
              {hasPhoto ? (
                <Image source={{ uri: user.avatar }} style={styles.avatarImage} />
              ) : (
                <Text style={styles.avatarEmoji}>{user.avatar || '🙂'}</Text>
              )}
            </Pressable>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(400).delay(40)} style={styles.hero}>
          <View style={styles.heroGlow} />
          <Text style={styles.heroEyebrow}>{t('YOUR PERSONAL PROGRESSION')}</Text>
          <Text style={styles.heroTitle}>{t('Your goals. Your journey. Your level.')}</Text>
          <Text style={styles.heroDescription}>
            {t('Turn your ambitions into achievements. Build habits, complete challenges and become a better version of yourself every day.')}
          </Text>
          <View style={styles.heroActions}>
            <Pressable style={styles.primaryButton} onPress={openGoals}>
              <Text style={styles.primaryButtonText}>{t('Start your journey')}</Text>
              <Feather name="arrow-right" size={16} color={colors.text.inverse} />
            </Pressable>
            <Pressable style={styles.secondaryButton} onPress={openMore}>
              <Text style={styles.secondaryButtonText}>{t('Explore features')}</Text>
            </Pressable>
          </View>
          <View style={styles.heroOrbOuter} />
          <View style={styles.heroOrbInner} />
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(400).delay(100)} style={styles.progressPanel}>
          <View style={styles.progressHeader}>
            <View>
              <Text style={styles.panelEyebrow}>{t('YOUR PROGRESSION')}</Text>
              <Text style={styles.panelTitle}>{t('Level')} {levelInfo.level} · {t(levelInfo.title)}</Text>
            </View>
            <View style={styles.xpTotalPill}>
              <Feather name="zap" size={13} color={cyan} />
              <Text style={styles.xpTotalText}>{Math.round(user.totalXp).toLocaleString()} XP</Text>
            </View>
          </View>
          <View style={styles.xpProgressRow}>
            <View style={styles.xpProgressTrack}>
              <View style={[styles.xpProgressFill, { width: `${levelInfo.progress * 100}%` }]} />
            </View>
            <Text style={styles.xpProgressLabel}>
              {levelInfo.nextLevelXP > 0
                ? `${Math.round(levelInfo.currentLevelXP)} / ${Math.round(levelInfo.nextLevelXP)} XP`
                : t('MAX LEVEL')}
            </Text>
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statCell}>
              <View style={[styles.statIcon, styles.violetSoft]}><Feather name="target" size={15} color={violet} /></View>
              <Text style={styles.statValue}>{completedGoals}<Text style={styles.statMuted}>/{goals.length}</Text></Text>
              <Text style={styles.statLabel}>{t('Goals complete')}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statCell}>
              <View style={[styles.statIcon, styles.cyanSoft]}><Feather name="activity" size={15} color={cyan} /></View>
              <Text style={styles.statValue}>{completionRate}<Text style={styles.statMuted}>%</Text></Text>
              <Text style={styles.statLabel}>{t('Overall progress')}</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statCell}>
              <View style={styles.flameStatIcon}><FlameIcon size={20} streak={user.currentStreak} isAnimated /></View>
              <Text style={styles.statValue}>{user.currentStreak}<Text style={styles.statMuted}>d</Text></Text>
              <Text style={styles.statLabel}>{t('day streak')}</Text>
            </View>
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(400).delay(160)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionEyebrow}>{t('MAKE TODAY COUNT')}</Text>
              <Text style={styles.sectionTitle}>{t('Daily missions')}</Text>
            </View>
            <Pressable style={styles.textAction} onPress={() => navigation.navigate('Tasks')}>
              <Text style={styles.textActionLabel}>{t('See all')}</Text>
              <Feather name="arrow-up-right" size={15} color={cyan} />
            </Pressable>
          </View>
          <View style={styles.missionPanel}>
            <View style={styles.missionProgressTop}>
              <Text style={styles.missionProgressText}>
                {dailyMissions.length ? `${completedMissions}/${dailyMissions.length} ${t('completed today')}` : t('Your next win starts here')}
              </Text>
              <Text style={styles.missionPercent}>{Math.round(dailyProgress * 100)}%</Text>
            </View>
            <View style={styles.missionTrack}>
              <View style={[styles.missionFill, { width: `${dailyProgress * 100}%` }]} />
            </View>
            {dailyMissions.length ? dailyMissions.map((task) => (
              <Pressable
                key={task.id}
                style={styles.missionRow}
                disabled={task.completed}
                onPress={() => {
                  Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
                  completeTask(task.id);
                }}
              >
                <View style={[styles.missionCheck, task.completed && styles.missionCheckDone]}>
                  {task.completed && <Feather name="check" size={13} color={colors.text.inverse} />}
                </View>
                <View style={styles.missionCopy}>
                  <Text style={[styles.missionTitle, task.completed && styles.missionTitleDone]} numberOfLines={1}>{task.title}</Text>
                  <Text style={styles.missionMeta}>{task.category || t('Personal')}</Text>
                </View>
                <Text style={styles.missionReward}>+{task.xpReward || 25} XP</Text>
              </Pressable>
            )) : (
              <Pressable style={styles.missionEmpty} onPress={() => navigation.navigate('Tasks')}>
                <View style={styles.emptyMissionIcon}><Feather name="plus" size={17} color={cyan} /></View>
                <Text style={styles.missionEmptyText}>{t('Add a mission to earn your first XP.')}</Text>
                <Feather name="arrow-right" size={16} color={cyan} />
              </Pressable>
            )}
          </View>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(400).delay(220)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionEyebrow}>{t('BUILD YOUR FUTURE')}</Text>
              <Text style={styles.sectionTitle}>{t('My goals')}</Text>
            </View>
            <Pressable style={styles.textAction} onPress={openGoals}>
              <Text style={styles.textActionLabel}>{t('See all')}</Text>
              <Feather name="arrow-up-right" size={15} color={cyan} />
            </Pressable>
          </View>
          {activeGoals.length ? activeGoals.map((goal) => (
            <Pressable key={goal.id} style={styles.goalCard} onPress={openGoals}>
              <View style={styles.goalTopRow}>
                <View style={styles.goalIcon}><Feather name="target" size={17} color={violet} /></View>
                <View style={styles.goalHeading}>
                  <Text style={styles.goalTitle} numberOfLines={1}>{goal.title}</Text>
                  <Text style={styles.goalCategory}>{t(goal.category)}</Text>
                </View>
                <Text style={styles.goalPercent}>{Math.round(goal.progress)}%</Text>
              </View>
              <Text style={styles.goalDescription} numberOfLines={1}>{goal.description || t('Keep moving toward your goal.')}</Text>
              <View style={styles.goalProgressTrack}>
                <View style={[styles.goalProgressFill, { width: `${Math.max(0, Math.min(100, goal.progress))}%` }]} />
              </View>
              <View style={styles.goalFooter}>
                <Text style={styles.goalMeta}>{t('Difficulty')} {goal.difficulty}/5</Text>
                <Text style={styles.goalReward}>+{goal.xpReward} XP</Text>
                {goal.deadline ? <Text style={styles.goalMeta}>{t('Due')} {format(new Date(`${goal.deadline}T12:00:00`), 'MMM d', { locale: language === 'fr' ? fr : enUS })}</Text> : null}
              </View>
            </Pressable>
          )) : (
            <Pressable style={styles.emptyGoalCard} onPress={openGoals}>
              <View style={styles.emptyGoalIcon}><Feather name="target" size={18} color={violet} /></View>
              <View style={styles.missionCopy}>
                <Text style={styles.emptyGoalTitle}>{t('Choose a goal worth pursuing')}</Text>
                <Text style={styles.emptyGoalText}>{t('Break a big ambition into progress you can see.')}</Text>
              </View>
              <Feather name="arrow-right" size={17} color={cyan} />
            </Pressable>
          )}
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(400).delay(280)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionEyebrow}>{t('THIS WEEK')}</Text>
              <Text style={styles.sectionTitle}>{t('Weekly challenges')}</Text>
            </View>
            <Pressable style={styles.textAction} onPress={openGoals}>
              <Text style={styles.textActionLabel}>{t('See all')}</Text>
              <Feather name="arrow-up-right" size={15} color={cyan} />
            </Pressable>
          </View>
          {weeklyGoals.length ? weeklyGoals.map((goal) => (
            <Pressable key={goal.id} style={styles.challengeCard} onPress={openGoals}>
              <View style={styles.challengeIcon}><Feather name="award" size={17} color={lime} /></View>
              <View style={styles.challengeCopy}>
                <Text style={styles.challengeTitle} numberOfLines={1}>{goal.title}</Text>
                <Text style={styles.challengeMeta}>{Math.round(goal.progress)}% · +{goal.xpReward} XP</Text>
                <View style={styles.challengeTrack}>
                  <View style={[styles.challengeFill, { width: `${Math.max(0, Math.min(100, goal.progress))}%` }]} />
                </View>
              </View>
              <Feather name="chevron-right" size={17} color={colors.text.muted} />
            </Pressable>
          )) : (
            <Pressable style={styles.emptyGoalCard} onPress={openGoals}>
              <View style={styles.challengeIcon}><Feather name="award" size={17} color={lime} /></View>
              <View style={styles.missionCopy}>
                <Text style={styles.emptyGoalTitle}>{t('Set a weekly challenge')}</Text>
                <Text style={styles.emptyGoalText}>{t('Choose a weekly goal and track your progress here.')}</Text>
              </View>
              <Feather name="arrow-right" size={17} color={cyan} />
            </Pressable>
          )}
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(400).delay(330)} style={styles.section}>
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionEyebrow}>{t('UNLOCK YOUR POTENTIAL')}</Text>
              <Text style={styles.sectionTitle}>{t('Achievements')}</Text>
            </View>
            <Text style={styles.achievementCount}>{unlockedBadges}/{badges.length} {t('unlocked')}</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.badgesRow}>
            {badges.slice(0, 8).map((badge) => (
              <View key={badge.id} style={styles.badgeItem}>
                <Badge {...badge} size="md" />
                <Text style={styles.badgeName} numberOfLines={2}>{t(badge.name)}</Text>
                <Text style={styles.badgeStatus}>{badge.unlockedAt ? t('Unlocked') : t('Locked')}</Text>
              </View>
            ))}
          </ScrollView>
        </Animated.View>

        <Animated.View entering={FadeInDown.duration(400).delay(340)} style={styles.motivationCard}>
          <View style={styles.motivationIcon}><Feather name="sparkles" size={17} color={lime} /></View>
          <View style={styles.motivationCopy}>
            <Text style={styles.motivationQuote}>{t('Small progress is still progress. Keep moving forward.')}</Text>
            <Text style={styles.motivationCaption}>{t('ONE ACTION AT A TIME')}</Text>
          </View>
        </Animated.View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}
