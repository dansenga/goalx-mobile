import { createThemedStyles, type ThemedStyleSheet } from '../theme/dynamicStyles';
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { colors, spacing, borderRadius, shadows } from '../theme';
import { fontFamilies, tabularNums, typography } from '../theme/typography';
import { useAppStore } from '../store/useAppStore';
import { getTitle } from '../data/levels';
import type { MoreStackParamList } from './types';
import { useTranslation } from '../i18n';

import GoalsScreen from '../screens/GoalsScreen';
import SkillsScreen from '../screens/SkillsScreen';
import ProjectsScreen from '../screens/ProjectsScreen';
import CalendarScreen from '../screens/CalendarScreen';
import FinancesScreen from '../screens/FinancesScreen';
import HealthScreen from '../screens/HealthScreen';
import ReadingScreen from '../screens/ReadingScreen';
import TrainingScreen from '../screens/TrainingScreen';
import JournalScreen from '../screens/JournalScreen';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Stack = createNativeStackNavigator<MoreStackParamList>();

interface DynamicMenuItem {
  name: keyof MoreStackParamList;
  label: string;
  icon: keyof typeof Feather.glyphMap;
  getColor: () => string;
  description: string;
}

const MENU_ITEMS: DynamicMenuItem[] = [
  { name: 'Goals', label: 'Goals', icon: 'target', getColor: () => colors.accent.primary, description: 'Track your objectives' },
  { name: 'Projects', label: 'Projects', icon: 'folder', getColor: () => colors.accent.secondary, description: 'Move big ideas forward' },
  { name: 'Skills', label: 'Skills', icon: 'trending-up', getColor: () => colors.accent.info, description: 'Level up your abilities' },
  { name: 'Calendar', label: 'Calendar', icon: 'calendar', getColor: () => colors.category.social, description: 'Plan your schedule' },
  { name: 'Finances', label: 'Finances', icon: 'dollar-sign', getColor: () => colors.category.finance, description: 'Keep money in view' },
  { name: 'Health', label: 'Health', icon: 'heart', getColor: () => colors.category.health, description: 'Care for your wellbeing' },
  { name: 'Reading', label: 'Reading', icon: 'book-open', getColor: () => colors.category.learning, description: 'Books and progress' },
  { name: 'Training', label: 'Training', icon: 'award', getColor: () => colors.accent.secondary, description: 'Courses and certificates' },
  { name: 'Journal', label: 'Journal', icon: 'edit-3', getColor: () => colors.accent.info, description: 'Capture your reflections' },
  { name: 'Analytics', label: 'Analytics', icon: 'bar-chart-2', getColor: () => colors.accent.secondary, description: 'See how far you’ve come' },
  { name: 'Profile', label: 'Profile', icon: 'user', getColor: () => colors.accent.secondary, description: 'Your story and badges' },
];

const MODULE_GROUPS: { title: string; caption: string; names: (keyof MoreStackParamList)[] }[] = [
  { title: 'Build your future', caption: 'Goals, projects and skills', names: ['Goals', 'Projects', 'Skills'] },
  { title: 'Keep life in balance', caption: 'Plan, wellbeing and learning', names: ['Calendar', 'Finances', 'Health', 'Reading', 'Training', 'Journal'] },
  { title: 'Reflect and grow', caption: 'Progress and personal space', names: ['Analytics', 'Profile'] },
];

function MoreMenuScreen({ navigation }: { navigation: any }) {
  const user = useAppStore((state) => state.user);
  const goals = useAppStore((state) => state.goals);
  const projects = useAppStore((state) => state.projects);
  const skills = useAppStore((state) => state.skills);
  const calendarEvents = useAppStore((state) => state.calendarEvents);
  const transactions = useAppStore((state) => state.transactions);
  const healthEntries = useAppStore((state) => state.healthEntries);
  const books = useAppStore((state) => state.books);
  const trainings = useAppStore((state) => state.trainings);
  const journalEntries = useAppStore((state) => state.journalEntries);
  const badges = useAppStore((state) => state.badges);
  const { t } = useTranslation();

  const photo =
    user.avatar.startsWith('data:image/') ||
    user.avatar.startsWith('file:') ||
    user.avatar.startsWith('content:');

  const getCountBadge = (name: keyof MoreStackParamList): string | null => {
    switch (name) {
      case 'Goals': {
        const active = goals.filter((g) => !g.completed).length;
        return active > 0 ? String(active) : null;
      }
      case 'Projects': {
        const active = projects.filter((p) => p.status !== 'completed').length;
        return active > 0 ? String(active) : null;
      }
      case 'Skills':
        return skills.length > 0 ? String(skills.length) : null;
      case 'Calendar':
        return calendarEvents.length > 0 ? String(calendarEvents.length) : null;
      case 'Finances':
        return transactions.length > 0 ? String(transactions.length) : null;
      case 'Health':
        return healthEntries.length > 0 ? String(healthEntries.length) : null;
      case 'Reading':
        return books.length > 0 ? String(books.length) : null;
      case 'Training':
        return trainings.length > 0 ? String(trainings.length) : null;
      case 'Journal':
        return journalEntries.length > 0 ? String(journalEntries.length) : null;
      case 'Profile': {
        const unlocked = badges.filter((b) => !!b.unlockedAt).length;
        return `${unlocked}/${badges.length}`;
      }
      default:
        return null;
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Animated.View entering={FadeInDown.duration(260)}>
        <Pressable
          onPress={() => {
            Haptics.selectionAsync().catch(() => {});
            navigation.navigate('Profile');
          }}
          style={({ pressed }) => [pressed && styles.cardPressed]}
        >
          <LinearGradient
            colors={colors.gradient.primary as [string, string]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.profileCard}
          >
            <View style={styles.heroGlow} />
            <View style={styles.profileInfo}>
              <View style={styles.avatar}>
                {photo ? (
                  <Image source={{ uri: user.avatar }} style={styles.avatarPhoto} />
                ) : (
                  <Text style={styles.avatarEmoji}>{user.avatar || '🧙‍♂️'}</Text>
                )}
              </View>
              <View style={styles.profileCopy}>
                <Text style={styles.eyebrow}>{t('YOUR GOALX SPACE')}</Text>
                <Text style={styles.userName} numberOfLines={1}>
                  {user.name}
                </Text>
                <Text style={styles.userLevel}>
                  {t(getTitle(user.level))} · {t('Level')} {user.level}
                </Text>
              </View>
              <View style={styles.profileArrow}>
                <Feather name="arrow-up-right" size={18} color="#fff" />
              </View>
            </View>
            <View style={styles.profileFooter}>
              <Text style={styles.xpText}>
                {user.totalXp.toLocaleString()} {t('XP collected')}
              </Text>
              <View style={styles.streak}>
                <Text style={{ fontSize: 13 }}>🔥</Text>
                <Text style={styles.streakText}>
                  {user.currentStreak} {t('day streak')}
                </Text>
              </View>
            </View>
          </LinearGradient>
        </Pressable>
      </Animated.View>

      {MODULE_GROUPS.map((group, groupIndex) => (
        <Animated.View
          key={group.title}
          entering={FadeInDown.duration(240).delay(groupIndex * 50)}
          style={styles.group}
        >
          <View style={styles.groupHeading}>
            <View>
              <Text style={styles.groupTitle}>{t(group.title)}</Text>
              <Text style={styles.groupCaption}>{t(group.caption)}</Text>
            </View>
          </View>
          <View style={styles.grid}>
            {MENU_ITEMS.filter((item) => group.names.includes(item.name)).map((item) => {
              const itemColor = item.getColor();
              const badge = getCountBadge(item.name);

              return (
                <Pressable
                  key={item.name}
                  style={({ pressed }) => [styles.moduleCard, pressed && styles.cardPressed]}
                  onPress={() => {
                    Haptics.selectionAsync().catch(() => {});
                    navigation.navigate(item.name);
                  }}
                >
                  <View style={styles.moduleTop}>
                    <View style={[styles.moduleIcon, { backgroundColor: `${itemColor}1D` }]}>
                      <Feather name={item.icon} size={19} color={itemColor} />
                    </View>
                    {badge ? (
                      <View style={styles.countPill}>
                        <Text style={styles.countText}>{badge}</Text>
                      </View>
                    ) : (
                      <Feather name="chevron-right" size={16} color={colors.text.muted} />
                    )}
                  </View>
                  <Text style={styles.moduleLabel} numberOfLines={1}>
                    {t(item.label)}
                  </Text>
                  <Text style={styles.moduleDescription} numberOfLines={1}>
                    {t(item.description)}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Animated.View>
      ))}
    </ScrollView>
  );
}

export default function MainStackNavigator() {
  const { t } = useTranslation();
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.bg.primary },
        headerTintColor: colors.text.primary,
        headerTitleStyle: { fontFamily: fontFamilies.bold, fontSize: 18 },
        headerShadowVisible: false,
        headerBackButtonDisplayMode: 'minimal',
        contentStyle: { backgroundColor: colors.bg.primary },
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="MoreMenu" component={MoreMenuScreen} options={{ title: t('Explore') }} />
      <Stack.Screen name="Goals" component={GoalsScreen} options={{ title: t('Goals') }} />
      <Stack.Screen name="Skills" component={SkillsScreen} options={{ title: t('Skills') }} />
      <Stack.Screen name="Projects" component={ProjectsScreen} options={{ title: t('Projects') }} />
      <Stack.Screen name="Calendar" component={CalendarScreen} options={{ title: t('Calendar') }} />
      <Stack.Screen name="Finances" component={FinancesScreen} options={{ title: t('Finances') }} />
      <Stack.Screen name="Health" component={HealthScreen} options={{ title: t('Health') }} />
      <Stack.Screen name="Reading" component={ReadingScreen} options={{ title: t('Reading') }} />
      <Stack.Screen name="Training" component={TrainingScreen} options={{ title: t('Training') }} />
      <Stack.Screen name="Journal" component={JournalScreen} options={{ title: t('Journal') }} />
      <Stack.Screen name="Analytics" component={AnalyticsScreen} options={{ title: t('Analytics') }} />
      <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: t('Profile') }} />
    </Stack.Navigator>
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
  profileCard: {
    borderRadius: borderRadius.xl,
    padding: spacing.md + 2,
    marginBottom: spacing.lg,
    overflow: 'hidden',
    ...shadows.elevated,
  },
  heroGlow: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: 'rgba(255,255,255,0.10)',
    right: -50,
    top: -60,
  },
  profileInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.34)',
  },
  avatarPhoto: {
    width: '100%',
    height: '100%',
  },
  avatarEmoji: {
    fontSize: 28,
  },
  profileCopy: {
    flex: 1,
    marginLeft: 13,
  },
  eyebrow: {
    ...typography.overline,
    color: 'rgba(255,255,255,0.72)',
  },
  userName: {
    color: '#fff',
    fontSize: 19,
    fontFamily: fontFamilies.bold,
    marginTop: 2,
  },
  userLevel: {
    color: 'rgba(255,255,255,0.88)',
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    marginTop: 2,
  },
  profileArrow: {
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.16)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.16)',
    marginTop: 14,
    paddingTop: 12,
  },
  xpText: {
    color: '#fff',
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    ...tabularNums,
  },
  streak: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(15, 12, 38, 0.25)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
  },
  streakText: {
    color: '#fff',
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    ...tabularNums,
  },
  group: {
    marginBottom: spacing.lg,
  },
  groupHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  groupTitle: {
    ...typography.subtitle,
    color: colors.text.primary,
  },
  groupCaption: {
    ...typography.caption,
    color: colors.text.muted,
    marginTop: 2,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  moduleCard: {
    width: '48.3%',
    minHeight: 112,
    backgroundColor: colors.bg.card,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.surface.border,
    padding: 14,
    justifyContent: 'space-between',
    ...shadows.soft,
  },
  cardPressed: {
    opacity: 0.78,
    transform: [{ scale: 0.98 }],
  },
  moduleTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  moduleIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countPill: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
    backgroundColor: colors.bg.elevated,
    borderWidth: 1,
    borderColor: colors.surface.border,
  },
  countText: {
    fontSize: 11,
    fontFamily: fontFamilies.bold,
    color: colors.text.secondary,
    ...tabularNums,
  },
  moduleLabel: {
    color: colors.text.primary,
    fontSize: 15,
    fontFamily: fontFamilies.bold,
  },
  moduleDescription: {
    color: colors.text.muted,
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    marginTop: 2,
  },
} satisfies ThemedStyleSheet));
