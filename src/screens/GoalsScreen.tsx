import React, { useMemo, useState } from 'react';
import {
  View,
  FlatList,
  Text,
  Alert,
  Pressable,
  ScrollView,
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Feather } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../theme';
import { fontFamilies, tabularNums, typography } from '../theme/typography';
import { useAppStore } from '../store/useAppStore';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { ProgressBar } from '../components/ui/ProgressBar';
import { EmptyState } from '../components/ui/EmptyState';
import { Chip } from '../components/ui/Chip';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { AnimatedNumber } from '../components/ui/AnimatedNumber';
import { getPriorityColor } from '../utils/helpers';
import type { Goal } from '../data/db';
import { modalStyles, styles } from '../components/goals/goalsStyles';
import { useTranslation } from '../i18n';

const GOAL_TYPES = ['daily', 'weekly', 'monthly', 'annual', 'life'] as const;
const PRIORITIES = ['low', 'medium', 'high', 'critical'] as const;

type GoalFilter = 'active' | 'completed' | 'all';

export default function GoalsScreen() {
  const { t } = useTranslation();
  const goals = useAppStore((s) => s.goals);
  const addGoal = useAppStore((s) => s.addGoal);
  const updateGoal = useAppStore((s) => s.updateGoal);
  const deleteGoal = useAppStore((s) => s.deleteGoal);
  const completeGoal = useAppStore((s) => s.completeGoal);

  const [filter, setFilter] = useState<GoalFilter>('active');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);

  const activeGoals = goals.filter((g) => !g.completed);
  const completedGoals = goals.filter((g) => g.completed);
  const averageProgress = goals.length
    ? Math.round(goals.reduce((sum, goal) => sum + goal.progress, 0) / goals.length)
    : 0;

  const displayedGoals = useMemo(() => {
    if (filter === 'active') return activeGoals;
    if (filter === 'completed') return completedGoals;
    return [...activeGoals, ...completedGoals];
  }, [filter, activeGoals, completedGoals]);

  const handleCompleteGoal = (goalId: string) => {
    Alert.alert(
      t('Complete Goal'),
      t('Mark this goal as complete? You will earn XP!'),
      [
        { text: t('Cancel'), style: 'cancel' },
        {
          text: t('Complete'),
          style: 'default',
          onPress: () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
            completeGoal(goalId);
          },
        },
      ]
    );
  };

  const handleStepProgress = (goal: Goal) => {
    if (goal.completed) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    const next = Math.min(100, goal.progress + 10);
    if (next >= 100) {
      completeGoal(goal.id);
    } else {
      updateGoal(goal.id, { progress: next });
    }
  };

  const handleDeleteGoal = (goalId: string) => {
    Alert.alert(t('Delete Goal'), t('Are you sure?'), [
      { text: t('Cancel'), style: 'cancel' },
      {
        text: t('Delete'),
        style: 'destructive',
        onPress: () => {
          deleteGoal(goalId);
          setModalVisible(false);
          setEditingGoal(null);
        },
      },
    ]);
  };

  const renderGoal = ({ item, index }: { item: Goal; index: number }) => {
    const pColor = getPriorityColor(item.priority);

    return (
      <Animated.View entering={FadeInDown.duration(220).delay(Math.min(index, 6) * 28)}>
        <Card
          onPress={() => {
            setEditingGoal(item);
            setModalVisible(true);
          }}
          variant="default"
          style={[styles.goalCard, item.completed && styles.goalCardCompleted]}
          contentStyle={styles.goalCardContent}
        >
          <View style={styles.goalHeader}>
            <View style={styles.goalTitleRow}>
              <View style={[styles.priorityDot, { backgroundColor: pColor }]} />
              <Text style={styles.goalTitle} numberOfLines={2}>
                {item.title}
              </Text>
            </View>
            <View style={styles.goalTypeBadge}>
              <Text style={styles.goalTypeText}>
                {t(item.type.charAt(0).toUpperCase() + item.type.slice(1))}
              </Text>
            </View>
          </View>

          {item.description ? (
            <Text style={styles.goalDescription} numberOfLines={2}>
              {item.description}
            </Text>
          ) : null}

          <View style={styles.goalProgress}>
            <ProgressBar
              progress={item.progress}
              color={item.completed ? colors.accent.success : colors.accent.primary}
              height={8}
              style={styles.progressBar}
            />
            <Text style={styles.progressText}>{item.progress}%</Text>
          </View>

          <View style={styles.goalFooter}>
            <View style={styles.xpBadge}>
              <Feather name="zap" size={12} color={colors.accent.warning} />
              <Text style={styles.xpText}>+{item.xpReward || 100} XP</Text>
            </View>

            {!item.completed ? (
              <View style={styles.actionRow}>
                <Pressable
                  onPress={(e) => {
                    e.stopPropagation();
                    handleStepProgress(item);
                  }}
                  style={({ pressed }) => [styles.stepButton, pressed && styles.pressed]}
                  hitSlop={6}
                >
                  <Text style={styles.stepText}>+10%</Text>
                </Pressable>
                <Button
                  title={t('Complete')}
                  onPress={() => handleCompleteGoal(item.id)}
                  variant="primary"
                  size="sm"
                />
              </View>
            ) : (
              <View style={styles.completedPill}>
                <Feather name="check-circle" size={13} color={colors.accent.success} />
                <Text style={styles.completedText}>{t('Completed')}</Text>
              </View>
            )}
          </View>
        </Card>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={displayedGoals}
        renderItem={renderGoal}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <View style={styles.topActionRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.eyebrow}>{t('YOUR JOURNEY')}</Text>
                <Text style={styles.subtitle}>{t('Track your objectives')}</Text>
              </View>
              <Button
                title={t('Add Goal')}
                onPress={() => {
                  setEditingGoal(null);
                  setModalVisible(true);
                }}
                variant="primary"
                size="sm"
                icon={<Feather name="plus" size={15} color="#fff" />}
              />
            </View>

            {goals.length > 0 ? (
              <Card variant="default" style={styles.summaryCard} contentStyle={styles.summaryContent}>
                <View style={styles.summaryTop}>
                  <View>
                    <Text style={styles.summaryLabel}>{t('Overall Progress')}</Text>
                    <AnimatedNumber
                      value={averageProgress}
                      formatter={(n) => `${Math.round(n)}%`}
                      style={styles.summaryValue}
                    />
                  </View>
                  <View style={styles.summaryIcon}>
                    <Feather name="target" size={20} color={colors.accent.primary} />
                  </View>
                </View>
                <ProgressBar progress={averageProgress} height={7} style={styles.summaryProgress} />
                <View style={styles.summaryCounts}>
                  <Text style={styles.summaryCount}>
                    {activeGoals.length} {t('active')}
                  </Text>
                  <Text style={styles.summaryCount}>
                    {completedGoals.length} {t('completed')}
                  </Text>
                </View>
              </Card>
            ) : null}

            <SegmentedControl<GoalFilter>
              options={[
                { key: 'active', label: t('Active'), count: activeGoals.length },
                { key: 'completed', label: t('Completed'), count: completedGoals.length },
                { key: 'all', label: t('All'), count: goals.length },
              ]}
              value={filter}
              onChange={setFilter}
            />
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            icon="target"
            title={t('No goals yet')}
            description={t('Set your first goal to start tracking progress')}
            actionLabel={t('Add Goal')}
            onAction={() => setModalVisible(true)}
          />
        }
      />

      <GoalModal
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setEditingGoal(null);
        }}
        goal={editingGoal}
        onDelete={editingGoal ? () => handleDeleteGoal(editingGoal.id) : undefined}
        onSave={(goalData) => {
          if (editingGoal) {
            updateGoal(editingGoal.id, goalData);
          } else {
            addGoal({
              title: goalData.title ?? '',
              description: goalData.description ?? '',
              type: goalData.type ?? 'monthly',
              priority: goalData.priority ?? 'medium',
              category: goalData.category ?? 'personal',
              difficulty: goalData.difficulty ?? 3,
              progress: goalData.progress ?? 0,
              completed: false,
              xpReward: 100,
            });
          }
          setModalVisible(false);
          setEditingGoal(null);
        }}
      />
    </View>
  );
}

interface GoalModalProps {
  visible: boolean;
  onClose: () => void;
  goal: Goal | null;
  onSave: (goalData: Partial<Goal>) => void;
  onDelete?: () => void;
}

function GoalModal({ visible, onClose, goal, onSave, onDelete }: GoalModalProps) {
  const { t } = useTranslation();
  const [title, setTitle] = useState(goal?.title || '');
  const [description, setDescription] = useState(goal?.description || '');
  const [type, setType] = useState<Goal['type']>(goal?.type || 'monthly');
  const [priority, setPriority] = useState<Goal['priority']>(goal?.priority || 'medium');

  React.useEffect(() => {
    if (visible) {
      setTitle(goal?.title || '');
      setDescription(goal?.description || '');
      setType(goal?.type || 'monthly');
      setPriority(goal?.priority || 'medium');
    }
  }, [visible, goal]);

  const handleSave = () => {
    if (!title.trim()) return;
    onSave({
      title: title.trim(),
      description: description.trim(),
      type,
      priority,
      category: 'personal',
      difficulty: 3,
      progress: goal?.progress || 0,
    });
  };

  return (
    <Modal
      visible={visible}
      onClose={onClose}
      variant="bottomSheet"
      title={t(goal ? 'Edit Goal' : 'New Goal')}
    >
      <View style={modalStyles.container}>
        <Input
          label={t('Goal Title')}
          placeholder={t('Enter goal title...')}
          value={title}
          onChangeText={setTitle}
          autoFocus
        />
        <Input
          label={t('Description (optional)')}
          placeholder={t('Add a description...')}
          value={description}
          onChangeText={setDescription}
          multiline
          numberOfLines={3}
          inputStyle={{ minHeight: 74, textAlignVertical: 'top' }}
        />

        <Text style={modalStyles.label}>{t('Goal Type')}</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={modalStyles.chipContainer}
        >
          {GOAL_TYPES.map((goalType) => (
            <Chip
              key={goalType}
              label={t(goalType.charAt(0).toUpperCase() + goalType.slice(1))}
              selected={type === goalType}
              onPress={() => setType(goalType)}
            />
          ))}
        </ScrollView>

        <Text style={modalStyles.label}>{t('Priority')}</Text>
        <View style={modalStyles.chipWrap}>
          {PRIORITIES.map((p) => (
            <Chip
              key={p}
              label={t(p.charAt(0).toUpperCase() + p.slice(1))}
              selected={priority === p}
              color={getPriorityColor(p)}
              onPress={() => setPriority(p)}
            />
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
          ) : (
            <Button
              title={t('Cancel')}
              onPress={onClose}
              variant="ghost"
              style={modalStyles.button}
            />
          )}
          <Button
            title={t(goal ? 'Save Changes' : 'Create Goal')}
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
