import React, { useMemo, useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as ImagePicker from 'expo-image-picker';
import { colors, borderRadius, shadows, spacing } from '../theme';
import { fontFamilies, tabularNums, typography } from '../theme/typography';
import { styles } from '../components/profile/profileStyles';
import { useAppStore } from '../store/useAppStore';
import { getTitle } from '../data/levels';
import type { Badge as BadgeType } from '../data/db';
import { useTranslation } from '../i18n';
import { useAuth } from '../auth/AuthContext';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { AnimatedNumber } from '../components/ui/AnimatedNumber';
import AppModal from '../components/ui/Modal';
import { formatDate } from '../utils/helpers';

type BadgeFilter = 'all' | 'unlocked' | 'locked';

export default function ProfileScreen() {
  const user = useAppStore((state) => state.user);
  const badges = useAppStore((state) => state.badges);
  const tasks = useAppStore((state) => state.tasks);
  const resetStore = useAppStore((state) => state.resetStore);
  const updateUser = useAppStore((state) => state.updateUser);
  const themeMode = useAppStore((state) => state.themeMode);
  const language = useAppStore((state) => state.language);
  const setThemeMode = useAppStore((state) => state.setThemeMode);
  const setLanguage = useAppStore((state) => state.setLanguage);
  const { t } = useTranslation();
  const { session, signOut } = useAuth();

  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [bio, setBio] = useState(user.bio);
  const [badgeFilter, setBadgeFilter] = useState<BadgeFilter>('all');
  const [selectedBadge, setSelectedBadge] = useState<BadgeType | null>(null);

  const unlockedBadges = badges.filter((badge) => !!badge.unlockedAt).length;
  const lockedBadges = badges.length - unlockedBadges;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const hasPhoto =
    user.avatar.startsWith('data:image/') ||
    user.avatar.startsWith('file:') ||
    user.avatar.startsWith('content:');

  const filteredBadges = useMemo(() => {
    if (badgeFilter === 'unlocked') return badges.filter((b) => !!b.unlockedAt);
    if (badgeFilter === 'locked') return badges.filter((b) => !b.unlockedAt);
    return badges;
  }, [badges, badgeFilter]);

  const pickPhoto = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert(
        t('Permission required'),
        t('Allow photo library access to choose a profile photo.')
      );
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.55,
      base64: true,
    });
    if (result.canceled || !result.assets[0]) return;
    const asset = result.assets[0];
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    updateUser({
      avatar: asset.base64
        ? `data:${asset.mimeType || 'image/jpeg'};base64,${asset.base64}`
        : asset.uri,
    });
  };

  const saveProfile = () => {
    if (!name.trim()) {
      Alert.alert(t('Name required'), t('Add a name before saving your profile.'));
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    updateUser({ name: name.trim(), bio: bio.trim() });
    setEditing(false);
  };

  const cancelEdit = () => {
    setName(user.name);
    setBio(user.bio);
    setEditing(false);
  };

  const handleResetData = () => {
    Alert.alert(
      t('Reset all data'),
      t('This removes your progress, tasks, habits, and XP from this device.'),
      [
        { text: t('Cancel'), style: 'cancel' },
        { text: t('Reset data'), style: 'destructive', onPress: () => resetStore() },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <Animated.View entering={FadeInDown.duration(240)}>
          <LinearGradient
            colors={colors.gradient.primary as [string, string]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.profileCard}
          >
            <View style={styles.heroGlow} />
            <View style={styles.profileTopLine}>
              <Text style={styles.eyebrow}>{t('YOUR PROFILE')}</Text>
              <Pressable
                onPress={() => (editing ? cancelEdit() : setEditing(true))}
                style={styles.editIcon}
                hitSlop={8}
              >
                <Feather name={editing ? 'x' : 'edit-2'} size={16} color="#fff" />
              </Pressable>
            </View>

            <View style={styles.identityRow}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Choose profile photo"
                onPress={pickPhoto}
                style={styles.avatarWrap}
              >
                {hasPhoto ? (
                  <Image source={{ uri: user.avatar }} style={styles.avatarPhoto} />
                ) : (
                  <Text style={styles.avatarEmoji}>{user.avatar || '🧙‍♂️'}</Text>
                )}
                <View style={styles.cameraButton}>
                  <Feather name="camera" size={12} color="#fff" />
                </View>
              </Pressable>

              <View style={styles.identityCopy}>
                {editing ? (
                  <TextInput
                    value={name}
                    onChangeText={setName}
                    placeholder={t('Your name')}
                    placeholderTextColor="rgba(255,255,255,0.55)"
                    style={styles.nameInput}
                    maxLength={32}
                  />
                ) : (
                  <Text style={styles.name} numberOfLines={1}>
                    {user.name}
                  </Text>
                )}
                <View style={styles.rankPill}>
                  <Feather name="award" size={12} color="#FDE68A" />
                  <Text style={styles.rankText}>
                    {t(getTitle(user.level))} · {t('Level')} {user.level}
                  </Text>
                </View>
              </View>
            </View>

            {editing ? (
              <>
                <TextInput
                  value={bio}
                  onChangeText={setBio}
                  placeholder={t('A little about you')}
                  placeholderTextColor="rgba(255,255,255,0.55)"
                  style={styles.bioInput}
                  maxLength={100}
                />
                <View style={styles.editActions}>
                  <Pressable onPress={cancelEdit} style={styles.cancelButton}>
                    <Text style={styles.cancelText}>{t('Cancel')}</Text>
                  </Pressable>
                  <Pressable onPress={saveProfile} style={styles.saveButton}>
                    <Feather name="check" size={15} color={colors.accent.primary} />
                    <Text style={styles.saveText}>{t('Save profile')}</Text>
                  </Pressable>
                </View>
              </>
            ) : (
              <Text style={styles.bio}>
                {user.bio || t('Add a short bio to your profile.')}
              </Text>
            )}

            <View style={styles.profileDivider} />

            <View style={styles.quickStats}>
              <View style={styles.quickStatItem}>
                <AnimatedNumber value={user.totalXp} style={styles.quickValue} />
                <Text style={styles.quickLabel}>{t('TOTAL XP')}</Text>
              </View>
              <View style={styles.quickSeparator} />
              <View style={styles.quickStatItem}>
                <AnimatedNumber value={completedTasks} style={styles.quickValue} />
                <Text style={styles.quickLabel}>{t('TASKS DONE')}</Text>
              </View>
              <View style={styles.quickSeparator} />
              <View style={styles.quickStatItem}>
                <AnimatedNumber value={user.longestStreak} style={styles.quickValue} />
                <Text style={styles.quickLabel}>{t('BEST STREAK')}</Text>
              </View>
            </View>
          </LinearGradient>
        </Animated.View>

        <View style={styles.badgesHeading}>
          <View>
            <Text style={styles.sectionTitle}>{t('Badge collection')}</Text>
            <Text style={styles.sectionSubtitle}>{t('Every milestone tells your story')}</Text>
          </View>
          <View style={styles.badgeCounter}>
            <Feather name="award" size={13} color={colors.accent.warning} />
            <Text style={styles.badgeCounterText}>
              {unlockedBadges}/{badges.length}
            </Text>
          </View>
        </View>

        <SegmentedControl<BadgeFilter>
          options={[
            { key: 'all', label: t('All'), count: badges.length },
            { key: 'unlocked', label: t('Unlocked'), count: unlockedBadges },
            { key: 'locked', label: t('Locked'), count: lockedBadges },
          ]}
          value={badgeFilter}
          onChange={setBadgeFilter}
          style={styles.badgeFilter}
        />

        <View style={styles.badgeGrid}>
          {filteredBadges.map((badge) => {
            const isUnlocked = !!badge.unlockedAt;
            return (
              <Pressable
                key={badge.id}
                onPress={() => {
                  Haptics.selectionAsync().catch(() => {});
                  setSelectedBadge(badge);
                }}
                style={({ pressed }) => [
                  styles.badgeCard,
                  !isUnlocked && styles.badgeLocked,
                  pressed && styles.pressed,
                ]}
              >
                <Badge
                  id={badge.id}
                  name={badge.name}
                  description={badge.description}
                  icon={badge.icon}
                  unlockedAt={badge.unlockedAt}
                  size="sm"
                  style={styles.badgeVisual}
                />
                <Text
                  style={[styles.badgeName, !isUnlocked && styles.badgeNameLocked]}
                  numberOfLines={1}
                >
                  {t(badge.name)}
                </Text>
                <Text style={styles.badgeDescription} numberOfLines={2}>
                  {t(isUnlocked ? badge.description : badge.condition)}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.preferencesHeading}>
          <Text style={styles.sectionTitle}>{t('Preferences')}</Text>
          <Text style={styles.sectionSubtitle}>
            {t('Personalize how GoalX looks and reads')}
          </Text>
        </View>

        <Card style={styles.preferenceCard} contentStyle={styles.preferenceCardContent}>
          <View style={styles.preferenceTitleRow}>
            <View style={styles.preferenceIcon}>
              <Feather name="sun" size={16} color={colors.accent.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.preferenceTitle}>{t('Appearance')}</Text>
              <Text style={styles.preferenceHint}>{t('Choose how GoalX looks')}</Text>
            </View>
          </View>
          <View style={styles.optionRow}>
            {(['system', 'light', 'dark'] as const).map((mode) => {
              const active = themeMode === mode;
              return (
                <Pressable
                  key={mode}
                  onPress={() => {
                    Haptics.selectionAsync().catch(() => {});
                    setThemeMode(mode);
                  }}
                  style={[styles.optionButton, active && styles.optionButtonActive]}
                >
                  <Feather
                    name={mode === 'system' ? 'smartphone' : mode === 'light' ? 'sun' : 'moon'}
                    size={15}
                    color={active ? colors.accent.primary : colors.text.muted}
                  />
                  <Text style={[styles.optionText, active && styles.optionTextActive]}>
                    {t(mode === 'system' ? 'System' : mode === 'light' ? 'Light' : 'Dark')}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Card>

        <Card style={styles.preferenceCard} contentStyle={styles.preferenceCardContent}>
          <View style={styles.preferenceTitleRow}>
            <View style={[styles.preferenceIcon, { backgroundColor: colors.accent.infoSoft }]}>
              <Feather name="globe" size={16} color={colors.accent.info} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.preferenceTitle}>{t('Language')}</Text>
              <Text style={styles.preferenceHint}>{t('Choose your app language')}</Text>
            </View>
          </View>
          <View style={styles.optionRow}>
            {(['en', 'fr'] as const).map((choice) => {
              const active = language === choice;
              return (
                <Pressable
                  key={choice}
                  onPress={() => {
                    Haptics.selectionAsync().catch(() => {});
                    setLanguage(choice);
                  }}
                  style={[styles.languageButton, active && styles.optionButtonActive]}
                >
                  <Text style={styles.flag}>{choice === 'en' ? '🇬🇧' : '🇫🇷'}</Text>
                  <Text style={[styles.optionText, active && styles.optionTextActive]}>
                    {choice === 'en' ? t('English') : t('French')}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </Card>

        <Card style={styles.accountCard} contentStyle={styles.accountCardContent}>
          <View style={styles.accountIcon}>
            <Feather name="user-check" size={17} color={colors.accent.success} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.resetTitle} numberOfLines={1}>
              {session.isTestMode ? t('Local test session') : session.email}
            </Text>
            <Text style={styles.resetDescription}>{t(session.isTestMode ? 'Test mode · no authentication' : 'Connected GoalX account')}</Text>
          </View>
          <Pressable
            onPress={() =>
              Alert.alert(
                t('Sign out of GoalX'),
                t('Are you sure you want to sign out of GoalX?'),
                [
                  { text: t('Cancel'), style: 'cancel' },
                  {
                    text: t('Sign out'),
                    style: 'destructive',
                    onPress: () => {
                      void signOut();
                    },
                  },
                ]
              )
            }
            style={({ pressed }) => [styles.signOutButton, pressed && styles.pressed]}
          >
            <Feather name="log-out" size={14} color={colors.accent.danger} />
            <Text style={styles.signOutText}>{t('Sign out')}</Text>
          </Pressable>
        </Card>

        <Pressable
          onPress={handleResetData}
          style={({ pressed }) => [styles.resetRow, pressed && styles.pressed]}
        >
          <View style={styles.resetIcon}>
            <Feather name="trash-2" size={17} color={colors.accent.danger} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.resetTitle}>{t('Reset app data')}</Text>
            <Text style={styles.resetDescription}>
              {t('Remove local progress from this device')}
            </Text>
          </View>
          <Feather name="chevron-right" size={18} color={colors.text.muted} />
        </Pressable>
      </ScrollView>

      <AppModal
        visible={!!selectedBadge}
        onClose={() => setSelectedBadge(null)}
        variant="bottomSheet"
        title={selectedBadge ? t(selectedBadge.name) : ''}
      >
        {selectedBadge ? (
          <View style={styles.badgeDetail}>
            <Badge
              id={selectedBadge.id}
              name={selectedBadge.name}
              description={selectedBadge.description}
              icon={selectedBadge.icon}
              unlockedAt={selectedBadge.unlockedAt}
              size="lg"
            />
            <Text style={styles.badgeDetailDesc}>{t(selectedBadge.description)}</Text>
            <View style={styles.badgeDetailBox}>
              <Text style={styles.badgeDetailLabel}>{t('Unlock condition')}</Text>
              <Text style={styles.badgeDetailValue}>{t(selectedBadge.condition)}</Text>
            </View>
            {selectedBadge.unlockedAt ? (
              <Text style={styles.badgeUnlockedDate}>
                {t('Unlocked on')} {formatDate(selectedBadge.unlockedAt)}
              </Text>
            ) : null}
          </View>
        ) : null}
      </AppModal>
    </SafeAreaView>
  );
}
