import React, { useState, useCallback, useMemo } from 'react';
import {
  View,
  FlatList,
  Pressable,
  Text,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { format, subDays } from 'date-fns';
import { colors, spacing, borderRadius, shadows } from '../theme';
import { fontFamilies, tabularNums, typography } from '../theme/typography';
import { useAppStore } from '../store/useAppStore';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { EmptyState } from '../components/ui/EmptyState';
import { FlameIcon } from '../components/ui/FlameIcon';
import { ProgressBar } from '../components/ui/ProgressBar';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { AnimatedNumber } from '../components/ui/AnimatedNumber';
import type { Habit } from '../data/db';
import { modalStyles, styles } from '../components/habits/habitsStyles';
import { useTranslation } from '../i18n';

const EMOJI_ICONS = ['💪', '📚', '💧', '🏃', '🧘', '✍️', '🎯', '💤', '🥗', '💊', '🎨', '🎵'];

export default function HabitsScreen() {
  const { width: screenWidth } = useWindowDimensions();
  const { t } = useTranslation();
  const habits = useAppStore((s) => s.habits);
  const addHabit = useAppStore((s) => s.addHabit);
  const updateHabit = useAppStore((s) => s.updateHabit);
  const deleteHabit = useAppStore((s) => s.deleteHabit);
  const logHabit = useAppStore((s) => s.logHabit);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);
  const today = new Date().toISOString().slice(0, 10);

  const last7Days = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 7 }, (_, i) => format(subDays(now, 6 - i), 'yyyy-MM-dd'));
  }, [today]);

  const handleToggleHabit = useCallback(
    (habitId: string, alreadyDone: boolean) => {
      Haptics.impactAsync(
        alreadyDone ? Haptics.ImpactFeedbackStyle.Light : Haptics.ImpactFeedbackStyle.Medium
      ).catch(() => {});
      logHabit(habitId, today);
    },
    [logHabit, today]
  );

  const todayCompleted = habits.filter((habit) =>
    habit.completions.some((completion) => completion.date === today)
  ).length;
  const completionPercent = habits.length
    ? Math.round((todayCompleted / habits.length) * 100)
    : 0;
  const bestActiveStreak = habits.reduce(
    (max, h) => Math.max(max, h.currentStreak || 0),
    0
  );
  const horizontalPad = spacing.md + 4;
  const cardGap = 12;
  const cardWidth = (screenWidth - horizontalPad * 2 - cardGap) / 2;

  const renderHabit = ({ item, index }: { item: Habit; index: number }) => {
    const isCompletedToday = item.completions.some((c) => c.date === today);
    const completionDates = new Set(item.completions.map((c) => c.date));

    return (
      <Animated.View entering={FadeInDown.duration(220).delay(Math.min(index, 6) * 30)}>
        <Pressable
          accessibilityRole="checkbox"
          accessibilityState={{ checked: isCompletedToday }}
          accessibilityLabel={`${item.title}, ${isCompletedToday ? t('Completed') : t('Complete')}`}
          onPress={() => handleToggleHabit(item.id, isCompletedToday)}
          style={({ pressed }) => [
            styles.habitCard,
            { width: cardWidth },
            isCompletedToday && styles.habitCardCompleted,
            pressed && styles.habitPressed,
          ]}
        >
          <View style={styles.habitCardTop}>
            <View style={[styles.habitIconWrapper, isCompletedToday && styles.habitIconDone]}>
              <Text style={styles.habitIcon}>{item.icon}</Text>
            </View>
            <Pressable
              onPress={(event) => {
                event.stopPropagation();
                setEditingHabit(item);
                setModalVisible(true);
              }}
              hitSlop={10}
              style={styles.moreButton}
            >
              <Feather name="more-horizontal" size={18} color={colors.text.muted} />
            </Pressable>
          </View>

          <Text style={styles.habitTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.habitDescription} numberOfLines={2}>
            {item.description || t('A small step, repeated often.')}
          </Text>

          <View style={styles.weekDotsRow} accessibilityLabel={t('Last 7 days')}>
            {last7Days.map((dayStr) => {
              const doneDay = completionDates.has(dayStr);
              const isTodayDot = dayStr === today;
              return (
                <View
                  key={dayStr}
                  style={[
                    styles.weekDot,
                    doneDay && styles.weekDotDone,
                    isTodayDot && !doneDay && styles.weekDotToday,
                  ]}
                />
              );
            })}
          </View>

          <View style={styles.habitFooter}>
            <View style={styles.streakWrapper}>
              <FlameIcon size={12} streak={item.currentStreak} isAnimated={false} />
              <Text style={styles.streakText}>
                {item.currentStreak} {t('days')}
              </Text>
            </View>
            <View style={[styles.checkButton, isCompletedToday && styles.checkButtonDone]}>
              <Feather
                name="check"
                size={14}
                color={isCompletedToday ? '#fff' : colors.text.muted}
              />
            </View>
          </View>
        </Pressable>
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <FlatList
        data={habits}
        renderItem={renderHabit}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.headerContainer}>
            <ScreenHeader
              eyebrow={t('BUILD YOUR ROUTINE')}
              title={t('Daily habits')}
              subtitle={t('Consistency beats intensity.')}
              onAddPress={() => {
                setEditingHabit(null);
                setModalVisible(true);
              }}
            />

            <LinearGradient
              colors={colors.gradient.primary as [string, string]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.summaryCard}
            >
              <View style={styles.summaryGlow} />
              <View style={styles.summaryTop}>
                <View style={{ flex: 1, marginRight: 12 }}>
                  <Text style={styles.summaryEyebrow}>{t('TODAY’S PROGRESS')}</Text>
                  <Text style={styles.summaryTitle}>
                    {t(
                      habits.length === 0
                        ? 'Start with one small ritual'
                        : todayCompleted === habits.length
                        ? 'Beautifully done'
                        : 'Keep your promise to yourself'
                    )}
                  </Text>
                </View>
                <View style={styles.percentCircle}>
                  <AnimatedNumber
                    value={completionPercent}
                    formatter={(n) => `${Math.round(n)}%`}
                    style={styles.percentValue}
                  />
                </View>
              </View>

              <ProgressBar
                progress={completionPercent}
                color="#fff"
                backgroundColor="rgba(255,255,255,0.22)"
                height={7}
                style={styles.summaryProgress}
              />

              <View style={styles.summaryBottom}>
                <Text style={styles.summaryCount}>
                  {todayCompleted} {t('of')} {habits.length} {t('habits checked off')}
                </Text>
                <View style={styles.streakPill}>
                  <Text style={{ fontSize: 12 }}>🔥</Text>
                  <Text style={styles.streakPillText}>
                    {bestActiveStreak > 0 ? `${bestActiveStreak} ${t('days')}` : t('Daily streaks')}
                  </Text>
                </View>
              </View>
            </LinearGradient>

            <View style={styles.listHeading}>
              <View>
                <Text style={styles.listTitle}>{t('Your rituals')}</Text>
                <Text style={styles.listSubtitle}>
                  {t('Tap a card when you’ve completed it')}
                </Text>
              </View>
              <Text style={styles.habitCount}>
                {habits.length} {t('TOTAL')}
              </Text>
            </View>
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            icon="repeat"
            title={t('No habits yet')}
            description={t('Start building good habits today')}
            actionLabel={t('Add Habit')}
            onAction={() => setModalVisible(true)}
          />
        }
      />

      <HabitModal
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setEditingHabit(null);
        }}
        habit={editingHabit}
        onSave={(habitData) => {
          if (editingHabit) {
            updateHabit(editingHabit.id, habitData);
          } else {
            addHabit({
              title: habitData.title ?? '',
              description: habitData.description ?? '',
              icon: habitData.icon ?? '💪',
              frequency: 'daily',
              target: 1,
              category: 'personal',
              xpReward: 15,
            });
          }
          setModalVisible(false);
          setEditingHabit(null);
        }}
        onDelete={
          editingHabit
            ? () => {
                deleteHabit(editingHabit.id);
                setModalVisible(false);
                setEditingHabit(null);
              }
            : undefined
        }
      />
    </SafeAreaView>
  );
}

interface HabitModalProps {
  visible: boolean;
  onClose: () => void;
  habit: Habit | null;
  onSave: (habitData: Partial<Habit>) => void;
  onDelete?: () => void;
}

function HabitModal({ visible, onClose, habit, onSave, onDelete }: HabitModalProps) {
  const { t } = useTranslation();
  const [title, setTitle] = useState(habit?.title || '');
  const [description, setDescription] = useState(habit?.description || '');
  const [selectedIcon, setSelectedIcon] = useState(habit?.icon || '💪');

  React.useEffect(() => {
    if (visible) {
      setTitle(habit?.title || '');
      setDescription(habit?.description || '');
      setSelectedIcon(habit?.icon || '💪');
    }
  }, [visible, habit]);

  const handleSave = () => {
    if (!title.trim()) return;
    onSave({
      title: title.trim(),
      description: description.trim(),
      icon: selectedIcon,
    });
  };

  return (
    <Modal
      visible={visible}
      onClose={onClose}
      variant="bottomSheet"
      title={t(habit ? 'Edit Habit' : 'New Habit')}
    >
      <View style={modalStyles.container}>
        <Input
          label={t('Habit Name')}
          placeholder={t('Enter habit name...')}
          value={title}
          onChangeText={setTitle}
          autoFocus
        />

        <Input
          label={t('Description (optional)')}
          placeholder={t('Add a description...')}
          value={description}
          onChangeText={setDescription}
        />

        <Text style={modalStyles.label}>{t('Choose an Icon')}</Text>
        <View style={modalStyles.iconGrid}>
          {EMOJI_ICONS.map((icon) => (
            <Pressable
              key={icon}
              onPress={() => {
                Haptics.selectionAsync().catch(() => {});
                setSelectedIcon(icon);
              }}
              style={[
                modalStyles.iconButton,
                selectedIcon === icon && modalStyles.iconButtonActive,
              ]}
            >
              <Text style={modalStyles.iconText}>{icon}</Text>
            </Pressable>
          ))}
        </View>

        <View style={modalStyles.buttons}>
          {onDelete ? (
            <Button
              title={t('Delete')}
              onPress={onDelete}
              variant="danger"
              style={modalStyles.button}
            />
          ) : null}
          <Button
            title={t(habit ? 'Save Changes' : 'Create Habit')}
            onPress={handleSave}
            variant="primary"
            disabled={!title.trim()}
            style={modalStyles.button}
          />
        </View>
      </View>
    </Modal>
  );
}
