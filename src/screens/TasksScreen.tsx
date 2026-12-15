import React, { useState, useCallback, useRef } from 'react';
import {
  View,
  FlatList,
  Pressable,
  Text,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ReanimatedSwipeable, {
  type SwipeableMethods,
} from 'react-native-gesture-handler/ReanimatedSwipeable';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { colors, spacing, borderRadius, shadows } from '../theme';
import { fontFamilies, tabularNums } from '../theme/typography';
import { useAppStore } from '../store/useAppStore';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { EmptyState } from '../components/ui/EmptyState';
import { ScreenHeader } from '../components/ui/ScreenHeader';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { Chip } from '../components/ui/Chip';
import { getPriorityColor, getCategoryColor } from '../utils/helpers';
import type { Priority, Task } from '../data/db';
import { modalStyles, styles } from '../components/tasks/tasksStyles';
import { useTranslation } from '../i18n';

type FilterType = 'all' | 'pending' | 'completed';

const PRIORITIES: Priority[] = ['low', 'medium', 'high', 'critical'];
const CATEGORIES = ['personal', 'work', 'health', 'learning', 'finance', 'creative', 'other'] as const;

export default function TasksScreen() {
  const { t } = useTranslation();
  const tasks = useAppStore((s) => s.tasks);
  const addTask = useAppStore((s) => s.addTask);
  const updateTask = useAppStore((s) => s.updateTask);
  const deleteTask = useAppStore((s) => s.deleteTask);
  const completeTask = useAppStore((s) => s.completeTask);
  const toggleChecklistItem = useAppStore((s) => s.toggleChecklistItem);

  const [filter, setFilter] = useState<FilterType>('pending');
  const [modalVisible, setModalVisible] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const swipeableRefs = useRef<Record<string, SwipeableMethods | null>>({});

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'pending') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });
  const pendingCount = tasks.filter((task) => !task.completed).length;
  const completedCount = tasks.filter((task) => task.completed).length;

  const handleCompleteTask = useCallback(
    (taskId: string) => {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      completeTask(taskId);
    },
    [completeTask]
  );

  const handleDeleteTask = useCallback(
    (taskId: string) => {
      Alert.alert(t('Delete Task'), t('Are you sure you want to delete this task?'), [
        {
          text: t('Cancel'),
          style: 'cancel',
          onPress: () => swipeableRefs.current[taskId]?.close(),
        },
        {
          text: t('Delete'),
          style: 'destructive',
          onPress: () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning).catch(() => {});
            deleteTask(taskId);
          },
        },
      ]);
    },
    [deleteTask, t]
  );

  const renderTask = ({ item, index }: { item: Task; index: number }) => {
    const priorityColor = getPriorityColor(item.priority);
    const categoryColor = getCategoryColor(item.category);

    return (
      <Animated.View entering={FadeInDown.duration(220).delay(Math.min(index, 6) * 28)}>
        <ReanimatedSwipeable
          ref={(ref) => {
            swipeableRefs.current[item.id] = ref;
          }}
          overshootLeft={false}
          overshootRight={false}
          renderLeftActions={
            !item.completed
              ? () => (
                  <Pressable
                    onPress={() => {
                      swipeableRefs.current[item.id]?.close();
                      handleCompleteTask(item.id);
                    }}
                    style={styles.swipeCompleteAction}
                  >
                    <Feather name="check-circle" size={20} color="#fff" />
                    <Text style={styles.swipeActionText}>{t('Done')}</Text>
                  </Pressable>
                )
              : undefined
          }
          renderRightActions={() => (
            <Pressable
              onPress={() => handleDeleteTask(item.id)}
              style={styles.swipeDeleteAction}
            >
              <Feather name="trash-2" size={20} color="#fff" />
              <Text style={styles.swipeActionText}>{t('Delete')}</Text>
            </Pressable>
          )}
        >
          <Card
            onPress={() => {
              setEditingTask(item);
              setModalVisible(true);
            }}
            variant="default"
            style={[styles.taskCard, item.completed && styles.taskCardCompleted]}
            contentStyle={styles.taskContent}
          >
            <View style={[styles.priorityStripe, { backgroundColor: priorityColor }]} />

            <Pressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: item.completed }}
              accessibilityLabel={`${item.title}, ${item.completed ? t('Completed') : t('Complete')}`}
              onPress={(event) => {
                event.stopPropagation();
                handleCompleteTask(item.id);
              }}
              hitSlop={8}
              style={[
                styles.checkbox,
                { borderColor: priorityColor },
                item.completed && styles.checkboxCompleted,
              ]}
            >
              {item.completed ? <Feather name="check" size={14} color="#fff" /> : null}
            </Pressable>

            <View style={styles.taskInfo}>
              <Text
                style={[styles.taskTitle, item.completed && styles.taskTitleCompleted]}
                numberOfLines={2}
              >
                {item.title}
              </Text>
              {item.description ? (
                <Text style={styles.taskDescription} numberOfLines={2}>
                  {item.description}
                </Text>
              ) : null}

              {item.checklist && item.checklist.length > 0 ? (
                <View style={styles.checklistWrap}>
                  {item.checklist.slice(0, 3).map((sub, subIdx) => (
                    <Pressable
                      key={`${item.id}-sub-${subIdx}`}
                      onPress={(e) => {
                        e.stopPropagation();
                        Haptics.selectionAsync().catch(() => {});
                        toggleChecklistItem(item.id, subIdx);
                      }}
                      style={styles.checklistRow}
                    >
                      <Feather
                        name={sub.done ? 'check-circle' : 'circle'}
                        size={13}
                        color={sub.done ? colors.accent.success : colors.text.muted}
                      />
                      <Text
                        style={[styles.checklistText, sub.done && styles.checklistTextDone]}
                        numberOfLines={1}
                      >
                        {sub.text}
                      </Text>
                    </Pressable>
                  ))}
                </View>
              ) : null}

              <View style={styles.taskMeta}>
                {item.category ? (
                  <View
                    style={[
                      styles.categoryBadge,
                      { backgroundColor: `${categoryColor}1C` },
                    ]}
                  >
                    <Text style={[styles.categoryText, { color: categoryColor }]}>
                      {t(item.category)}
                    </Text>
                  </View>
                ) : null}
                <View style={styles.xpPill}>
                  <Feather name="zap" size={11} color={colors.accent.warning} />
                  <Text style={styles.xpBadge}>+{item.xpReward || 25} XP</Text>
                </View>
              </View>
            </View>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`${t('Delete')} ${item.title}`}
              onPress={(event) => {
                event.stopPropagation();
                handleDeleteTask(item.id);
              }}
              style={styles.deleteButton}
              hitSlop={10}
            >
              <Feather name="trash-2" size={16} color={colors.text.muted} />
            </Pressable>
          </Card>
        </ReanimatedSwipeable>
      </Animated.View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.topArea}>
        <ScreenHeader
          eyebrow={t('YOUR DAY')}
          title={t('Tasks')}
          subtitle={`${pendingCount} ${t('Pending').toLowerCase()} · ${completedCount} ${t('Completed').toLowerCase()}`}
          addLabel={t('Add Task')}
          onAddPress={() => {
            setEditingTask(null);
            setModalVisible(true);
          }}
        />

        <SegmentedControl<FilterType>
          options={[
            { key: 'pending', label: t('Pending'), count: pendingCount },
            { key: 'completed', label: t('Completed'), count: completedCount },
            { key: 'all', label: t('All'), count: tasks.length },
          ]}
          value={filter}
          onChange={setFilter}
        />
      </View>

      <FlatList
        data={filteredTasks}
        renderItem={renderTask}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="check-square"
            title={t(filter === 'completed' ? 'No completed tasks' : 'No tasks yet')}
            description={t(
              filter === 'completed'
                ? 'Complete some tasks to see them here'
                : 'Tap "Add Task" to create your first task'
            )}
            actionLabel={filter !== 'completed' ? t('Add Task') : undefined}
            onAction={filter !== 'completed' ? () => setModalVisible(true) : undefined}
          />
        }
      />

      <TaskModal
        visible={modalVisible}
        onClose={() => {
          setModalVisible(false);
          setEditingTask(null);
        }}
        task={editingTask}
        onSave={(taskData) => {
          if (editingTask) {
            updateTask(editingTask.id, taskData);
          } else {
            addTask({
              title: taskData.title ?? '',
              description: taskData.description ?? '',
              priority: taskData.priority ?? 'medium',
              category: taskData.category ?? 'personal',
              completed: false,
              isRecurring: false,
              checklist: [],
              xpReward: 25,
            });
          }
          setModalVisible(false);
          setEditingTask(null);
        }}
      />
    </SafeAreaView>
  );
}

interface TaskModalProps {
  visible: boolean;
  onClose: () => void;
  task: Task | null;
  onSave: (taskData: Partial<Task>) => void;
}

function TaskModal({ visible, onClose, task, onSave }: TaskModalProps) {
  const { t } = useTranslation();
  const [title, setTitle] = useState(task?.title || '');
  const [description, setDescription] = useState(task?.description || '');
  const [priority, setPriority] = useState<Priority>(task?.priority || 'medium');
  const [category, setCategory] = useState(task?.category || 'personal');

  React.useEffect(() => {
    if (visible) {
      setTitle(task?.title || '');
      setDescription(task?.description || '');
      setPriority(task?.priority || 'medium');
      setCategory(task?.category || 'personal');
    }
  }, [visible, task]);

  const handleSave = () => {
    if (!title.trim()) return;
    onSave({
      title: title.trim(),
      description: description.trim(),
      priority,
      category,
    });
  };

  return (
    <Modal
      visible={visible}
      onClose={onClose}
      variant="bottomSheet"
      title={t(task ? 'Edit Task' : 'New Task')}
    >
      <View style={modalStyles.container}>
        <Input
          label={t('Task Title')}
          placeholder={t('Enter task title...')}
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

        <Text style={modalStyles.label}>{t('Category')}</Text>
        <View style={modalStyles.chipWrap}>
          {CATEGORIES.map((c) => (
            <Chip
              key={c}
              label={t(c)}
              selected={category === c}
              color={getCategoryColor(c)}
              onPress={() => setCategory(c)}
            />
          ))}
        </View>

        <View style={modalStyles.buttons}>
          <Button
            title={t('Cancel')}
            onPress={onClose}
            variant="ghost"
            style={modalStyles.button}
          />
          <Button
            title={t(task ? 'Save Changes' : 'Create Task')}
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
