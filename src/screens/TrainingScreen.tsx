import { createThemedStyles, type ThemedStyleSheet } from '../theme/dynamicStyles';
import React, { useState, useMemo } from 'react';
import { View, FlatList, Text, Pressable, Alert, ScrollView } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Feather } from '@expo/vector-icons';
import { colors, spacing, borderRadius } from '../theme';
import { fontFamilies, tabularNums, typography } from '../theme/typography';
import { useAppStore } from '../store/useAppStore';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Chip } from '../components/ui/Chip';
import AppModal from '../components/ui/Modal';
import ProgressBar from '../components/ui/ProgressBar';
import { AnimatedNumber } from '../components/ui/AnimatedNumber';
import type { Training, TrainingStatus } from '../data/db';
import { useTranslation } from '../i18n';

type TrainingFilter = 'all' | TrainingStatus;

const FILTERS: { key: TrainingFilter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'enrolled', label: 'Enrolled' },
  { key: 'in_progress', label: 'In Progress' },
  { key: 'completed', label: 'Training completed' },
];

const STATUS_LABELS: Record<TrainingStatus, string> = {
  enrolled: 'Enrolled',
  in_progress: 'In Progress',
  completed: 'Completed',
};

function getTrainingStatusColor(status: TrainingStatus): string {
  switch (status) {
    case 'enrolled':
      return colors.accent.info;
    case 'in_progress':
      return colors.accent.warning;
    case 'completed':
      return colors.accent.success;
  }
}

export default function TrainingScreen() {
  const { t } = useTranslation();
  const trainings = useAppStore((s) => s.trainings);
  const addTraining = useAppStore((s) => s.addTraining);
  const updateTraining = useAppStore((s) => s.updateTraining);
  const deleteTraining = useAppStore((s) => s.deleteTraining);

  const [filter, setFilter] = useState<TrainingFilter>('all');
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [provider, setProvider] = useState('');
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState<TrainingStatus>('enrolled');
  const [progress, setProgress] = useState('0');
  const [certificateUrl, setCertificateUrl] = useState('');

  const filtered = useMemo(() => {
    if (filter === 'all') return trainings;
    return trainings.filter((item) => item.status === filter);
  }, [trainings, filter]);

  const completedTrainings = trainings.filter((training) => training.status === 'completed').length;
  const overallProgress = trainings.length
    ? Math.round(trainings.reduce((sum, training) => sum + training.progress, 0) / trainings.length)
    : 0;

  const handleCreate = () => {
    if (!title.trim()) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    addTraining({
      title: title.trim(),
      provider: provider.trim(),
      category: category.trim() || 'General',
      status,
      progress: Math.max(0, Math.min(100, parseInt(progress, 10) || 0)),
      certificateUrl: certificateUrl.trim() || undefined,
    });
    resetForm();
  };

  const resetForm = () => {
    setTitle('');
    setProvider('');
    setCategory('');
    setStatus('enrolled');
    setProgress('0');
    setCertificateUrl('');
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    Alert.alert(t('Delete Training'), t('Remove this training?'), [
      { text: t('Cancel'), style: 'cancel' },
      { text: t('Delete'), style: 'destructive', onPress: () => deleteTraining(id) },
    ]);
  };

  const advanceTraining = (training: Training) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
    const nextProgress = Math.min(100, training.progress + 10);
    updateTraining(training.id, {
      progress: nextProgress,
      status: nextProgress >= 100 ? 'completed' : 'in_progress',
      ...(nextProgress >= 100 ? { endDate: new Date().toISOString().slice(0, 10) } : {}),
    });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <View style={styles.topActionRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.eyebrow}>
                  {t('Courses and certificates').toUpperCase()}
                </Text>
                <Text style={styles.subtitle}>
                  {completedTrainings} / {trainings.length} {t('Completed').toLowerCase()}
                </Text>
              </View>
              <Button
                title={t('Add Training')}
                onPress={() => setShowModal(true)}
                size="sm"
                icon={<Feather name="plus" size={15} color="#fff" />}
              />
            </View>

            {trainings.length > 0 ? (
              <Card variant="default" contentStyle={styles.summaryContent}>
                <View style={styles.summaryTop}>
                  <View>
                    <Text style={styles.summaryLabel}>{t('Overall Progress')}</Text>
                    <AnimatedNumber
                      value={overallProgress}
                      formatter={(n) => `${Math.round(n)}%`}
                      style={styles.summaryTitle}
                    />
                  </View>
                  <View style={styles.summaryIcon}>
                    <Feather name="award" size={19} color={colors.accent.warning} />
                  </View>
                </View>
                <ProgressBar
                  progress={overallProgress}
                  color={colors.accent.warning}
                  height={7}
                  style={styles.summaryProgress}
                />
                <Text style={styles.summaryCaption}>
                  {completedTrainings} {t('Completed').toLowerCase()} · {trainings.length}{' '}
                  {t('TOTAL').toLowerCase()}
                </Text>
              </Card>
            ) : null}

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filterBar}
            >
              {FILTERS.map((f) => (
                <Chip
                  key={f.key}
                  label={t(f.label)}
                  selected={filter === f.key}
                  onPress={() => setFilter(f.key)}
                />
              ))}
            </ScrollView>
          </View>
        }
        renderItem={({ item, index }) => {
          const statusColor = getTrainingStatusColor(item.status);
          return (
            <Animated.View entering={FadeInDown.duration(200).delay(Math.min(index, 6) * 26)}>
              <Card style={styles.trainingCard} contentStyle={styles.trainingCardContent}>
                <View style={styles.cardHeader}>
                  <View style={[styles.statusBadge, { backgroundColor: `${statusColor}1C` }]}>
                    <Text style={[styles.statusText, { color: statusColor }]}>
                      {t(STATUS_LABELS[item.status] || item.status)}
                    </Text>
                  </View>
                  <Pressable onPress={() => handleDelete(item.id)} hitSlop={10}>
                    <Feather name="trash-2" size={15} color={colors.text.muted} />
                  </Pressable>
                </View>

                <Text style={styles.trainingTitle}>{item.title}</Text>
                {item.provider ? <Text style={styles.provider}>{item.provider}</Text> : null}
                {item.category ? (
                  <View style={styles.categoryBadge}>
                    <Text style={styles.categoryText}>{t(item.category)}</Text>
                  </View>
                ) : null}

                <View style={styles.progressSection}>
                  <ProgressBar progress={item.progress} color={statusColor} height={7} />
                  <View style={styles.progressRow}>
                    <Text style={styles.progressText}>{item.progress}%</Text>
                    {item.status !== 'completed' ? (
                      <Button
                        title={t(item.status === 'enrolled' ? 'Start course' : 'Add 10%')}
                        onPress={() => advanceTraining(item)}
                        variant="soft"
                        size="sm"
                      />
                    ) : null}
                  </View>
                </View>
              </Card>
            </Animated.View>
          );
        }}
        ListEmptyComponent={
          <EmptyState
            icon="award"
            title={t('No trainings')}
            description={t('Track your learning journey')}
            actionLabel={t('Add Training')}
            onAction={() => setShowModal(true)}
          />
        }
      />

      <AppModal
        visible={showModal}
        onClose={resetForm}
        variant="bottomSheet"
        title={t('Add Training')}
      >
        <Input
          label={t('Title')}
          value={title}
          onChangeText={setTitle}
          placeholder={t('Course name')}
          autoFocus
        />
        <Input
          label={t('Provider')}
          value={provider}
          onChangeText={setProvider}
          placeholder={t('e.g., Udemy, Coursera')}
        />
        <Input
          label={t('Category')}
          value={category}
          onChangeText={setCategory}
          placeholder={t('e.g., Development')}
        />

        <Text style={styles.fieldLabel}>{t('Status')}</Text>
        <View style={styles.statusRow}>
          {(['enrolled', 'in_progress', 'completed'] as const).map((s) => (
            <Pressable
              key={s}
              onPress={() => {
                Haptics.selectionAsync().catch(() => {});
                setStatus(s);
              }}
              style={[styles.statusBtn, status === s && styles.statusBtnActive]}
            >
              <Text style={[styles.statusBtnText, status === s && styles.statusBtnTextActive]}>
                {t(STATUS_LABELS[s])}
              </Text>
            </Pressable>
          ))}
        </View>

        <Input
          label={t('Progress (%)')}
          value={progress}
          onChangeText={setProgress}
          placeholder="0"
          keyboardType="numeric"
        />
        <Input
          label={t('Certificate URL')}
          value={certificateUrl}
          onChangeText={setCertificateUrl}
          placeholder={t('Optional URL')}
          autoCapitalize="none"
        />

        <Button
          title={t('Add Training')}
          onPress={handleCreate}
          variant="primary"
          size="lg"
          disabled={!title.trim()}
          style={{ marginTop: spacing.sm }}
        />
      </AppModal>
    </View>
  );
}

const styles = createThemedStyles(() => ({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  listContent: {
    padding: spacing.md + 2,
    paddingBottom: spacing.xxl,
    flexGrow: 1,
  },
  headerBlock: {
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  topActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  eyebrow: {
    ...typography.overline,
    color: colors.accent.warning,
  },
  subtitle: {
    ...typography.caption,
    color: colors.text.secondary,
    marginTop: 2,
  },
  summaryContent: {
    padding: spacing.md,
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryLabel: {
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
  },
  summaryTitle: {
    ...typography.stat,
    color: colors.text.primary,
    marginTop: 2,
  },
  summaryIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    backgroundColor: colors.accent.warningSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryProgress: {
    marginTop: 12,
  },
  summaryCaption: {
    color: colors.text.muted,
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    marginTop: 9,
  },
  filterBar: {
    gap: 8,
  },
  trainingCard: {
    marginBottom: 12,
  },
  trainingCardContent: {
    padding: spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
  },
  statusText: {
    fontSize: 11,
    fontFamily: fontFamilies.bold,
  },
  trainingTitle: {
    fontSize: 16,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
  },
  provider: {
    fontSize: 13,
    fontFamily: fontFamilies.regular,
    color: colors.text.secondary,
    marginTop: 2,
  },
  categoryBadge: {
    backgroundColor: colors.accent.soft,
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
    alignSelf: 'flex-start',
    marginTop: spacing.sm,
  },
  categoryText: {
    fontSize: 11,
    fontFamily: fontFamilies.semiBold,
    color: colors.accent.primary,
  },
  progressSection: {
    marginTop: spacing.md,
    gap: 10,
  },
  progressText: {
    fontSize: 13,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    ...tabularNums,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fieldLabel: {
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
    marginTop: spacing.xs,
    marginBottom: spacing.sm,
  },
  statusRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: spacing.md,
  },
  statusBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: borderRadius.md,
    backgroundColor: colors.bg.elevated,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.surface.border,
  },
  statusBtnActive: {
    backgroundColor: colors.accent.soft,
    borderColor: colors.accent.primary,
  },
  statusBtnText: {
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
  },
  statusBtnTextActive: {
    color: colors.accent.primary,
  },
} satisfies ThemedStyleSheet));
