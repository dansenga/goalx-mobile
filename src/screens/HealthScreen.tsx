import { createThemedStyles, type ThemedStyleSheet } from '../theme/dynamicStyles';
import React, { useState, useMemo } from 'react';
import { View, FlatList, Text, Pressable, Alert } from 'react-native';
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
import AppModal from '../components/ui/Modal';
import { format } from 'date-fns';
import { useTranslation } from '../i18n';

const MOOD_EMOJIS = ['😞', '😕', '😐', '🙂', '😄'];
const NUTRITION_LABELS = ['Poor', 'Fair', 'OK', 'Good', 'Excellent'];

export default function HealthScreen() {
  const { t } = useTranslation();
  const healthEntries = useAppStore((s) => s.healthEntries);
  const addEntry = useAppStore((s) => s.addHealthEntry);
  const deleteEntry = useAppStore((s) => s.deleteHealthEntry);

  const [showModal, setShowModal] = useState(false);
  const [sleep, setSleep] = useState('7');
  const [exercise, setExercise] = useState('30');
  const [nutrition, setNutrition] = useState(3);
  const [weight, setWeight] = useState('');
  const [mood, setMood] = useState(3);
  const [notes, setNotes] = useState('');

  const sortedEntries = useMemo(
    () => [...healthEntries].sort((a, b) => b.date.localeCompare(a.date)),
    [healthEntries]
  );

  const handleCreate = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    addEntry({
      date: format(new Date(), 'yyyy-MM-dd'),
      sleep: parseFloat(sleep) || 0,
      exercise: parseFloat(exercise) || 0,
      nutrition,
      weight: parseFloat(weight) || 0,
      mood,
      notes: notes.trim(),
    });
    resetForm();
  };

  const resetForm = () => {
    setSleep('7');
    setExercise('30');
    setNutrition(3);
    setWeight('');
    setMood(3);
    setNotes('');
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    Alert.alert(t('Delete Entry'), t('Remove this health entry?'), [
      { text: t('Cancel'), style: 'cancel' },
      { text: t('Delete'), style: 'destructive', onPress: () => deleteEntry(id) },
    ]);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={sortedEntries}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.headerBlock}>
            <View style={styles.topActionRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.eyebrow}>{t('Keep life in balance').toUpperCase()}</Text>
                <Text style={styles.subtitle}>{t('Care for your wellbeing')}</Text>
              </View>
              <Button
                title={t('Log Today')}
                onPress={() => setShowModal(true)}
                size="sm"
                icon={<Feather name="plus" size={15} color="#fff" />}
              />
            </View>

            {sortedEntries.length > 0 ? (
              <Card variant="default" contentStyle={styles.summaryCardContent}>
                <View style={styles.summaryTop}>
                  <Text style={styles.summaryCaption}>
                    {sortedEntries.length} {t('entries · newest first')}
                  </Text>
                  <View style={styles.summaryBadge}>
                    <Feather name="heart" size={15} color={colors.accent.danger} />
                  </View>
                </View>

                <View style={styles.summaryMetrics}>
                  <View style={styles.summaryMetric}>
                    <Feather name="moon" size={16} color={colors.accent.info} />
                    <Text style={styles.summaryMetricValue}>{sortedEntries[0].sleep}h</Text>
                    <Text style={styles.summaryMetricLabel}>{t('Sleep')}</Text>
                  </View>
                  <View style={styles.metricDivider} />
                  <View style={styles.summaryMetric}>
                    <Feather name="activity" size={16} color={colors.accent.success} />
                    <Text style={styles.summaryMetricValue}>{sortedEntries[0].exercise}m</Text>
                    <Text style={styles.summaryMetricLabel}>{t('Exercise')}</Text>
                  </View>
                  <View style={styles.metricDivider} />
                  <View style={styles.summaryMetric}>
                    <Text style={styles.summaryMood}>
                      {MOOD_EMOJIS[sortedEntries[0].mood - 1] || '😐'}
                    </Text>
                    <Text style={styles.summaryMetricLabel}>{t('Mood')}</Text>
                  </View>
                </View>
              </Card>
            ) : null}
          </View>
        }
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeInDown.duration(200).delay(Math.min(index, 6) * 26)}>
            <Card style={styles.entryCard} contentStyle={styles.entryCardContent}>
              <View style={styles.cardHeader}>
                <View style={styles.dateRow}>
                  <Feather name="calendar" size={14} color={colors.accent.primary} />
                  <Text style={styles.entryDate}>{item.date}</Text>
                </View>
                <View style={styles.headerActions}>
                  <View style={styles.moodBadge}>
                    <Text style={styles.moodEmoji}>{MOOD_EMOJIS[item.mood - 1] || '😐'}</Text>
                  </View>
                  <Pressable onPress={() => handleDelete(item.id)} hitSlop={10}>
                    <Feather name="trash-2" size={15} color={colors.text.muted} />
                  </Pressable>
                </View>
              </View>

              <View style={styles.metricsRow}>
                <View style={styles.metricPill}>
                  <Feather name="moon" size={16} color={colors.accent.info} />
                  <Text style={styles.metricValue}>{item.sleep}h</Text>
                  <Text style={styles.metricLabel}>{t('Sleep')}</Text>
                </View>
                <View style={styles.metricPill}>
                  <Feather name="activity" size={16} color={colors.accent.success} />
                  <Text style={styles.metricValue}>{item.exercise}m</Text>
                  <Text style={styles.metricLabel}>{t('Exercise')}</Text>
                </View>
                <View style={styles.metricPill}>
                  <Feather name="coffee" size={16} color={colors.accent.warning} />
                  <Text style={styles.metricValue}>{item.nutrition}/5</Text>
                  <Text style={styles.metricLabel}>{t('Nutrition')}</Text>
                </View>
                {item.weight > 0 ? (
                  <View style={styles.metricPill}>
                    <Feather name="trending-up" size={16} color={colors.accent.primary} />
                    <Text style={styles.metricValue}>{item.weight}</Text>
                    <Text style={styles.metricLabel}>kg</Text>
                  </View>
                ) : null}
              </View>

              {item.notes ? <Text style={styles.notes}>{item.notes}</Text> : null}
            </Card>
          </Animated.View>
        )}
        ListEmptyComponent={
          <EmptyState
            icon="heart"
            title={t('No health entries')}
            description={t('Start tracking your wellness')}
            actionLabel={t('Log Today')}
            onAction={() => setShowModal(true)}
          />
        }
      />

      <AppModal
        visible={showModal}
        onClose={resetForm}
        variant="bottomSheet"
        title={t('Log Health')}
      >
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Input
              label={t('Sleep (hours)')}
              value={sleep}
              onChangeText={setSleep}
              placeholder="7"
              keyboardType="numeric"
            />
          </View>
          <View style={{ width: spacing.sm + 4 }} />
          <View style={{ flex: 1 }}>
            <Input
              label={t('Exercise (min)')}
              value={exercise}
              onChangeText={setExercise}
              placeholder="30"
              keyboardType="numeric"
            />
          </View>
        </View>
        <Input
          label={t('Weight (kg)')}
          value={weight}
          onChangeText={setWeight}
          placeholder={t('Optional')}
          keyboardType="numeric"
        />

        <Text style={styles.fieldLabel}>{t('Nutrition')}</Text>
        <View style={styles.ratingRow}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Pressable
              key={n}
              onPress={() => {
                Haptics.selectionAsync().catch(() => {});
                setNutrition(n);
              }}
              style={[styles.ratingBtn, nutrition >= n && styles.ratingBtnActive]}
            >
              <Text style={[styles.ratingText, nutrition >= n && styles.ratingTextActive]}>
                {n}
              </Text>
            </Pressable>
          ))}
        </View>
        <Text style={styles.ratingLabel}>{t(NUTRITION_LABELS[nutrition - 1])}</Text>

        <Text style={styles.fieldLabel}>{t('Mood')}</Text>
        <View style={styles.moodRow}>
          {MOOD_EMOJIS.map((emoji, i) => (
            <Pressable
              key={i}
              onPress={() => {
                Haptics.selectionAsync().catch(() => {});
                setMood(i + 1);
              }}
              style={[styles.moodBtn, mood === i + 1 && styles.moodBtnActive]}
            >
              <Text style={styles.moodBtnEmoji}>{emoji}</Text>
            </Pressable>
          ))}
        </View>

        <Input
          label={t('Notes')}
          value={notes}
          onChangeText={setNotes}
          placeholder={t('How are you feeling?')}
          multiline
          inputStyle={{ minHeight: 68, textAlignVertical: 'top' }}
        />
        <Button
          title={t('Save Entry')}
          onPress={handleCreate}
          variant="primary"
          size="lg"
          style={{ marginTop: spacing.md }}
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
    color: colors.accent.danger,
  },
  subtitle: {
    ...typography.caption,
    color: colors.text.secondary,
    marginTop: 2,
  },
  summaryCardContent: {
    padding: spacing.md,
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  summaryBadge: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: colors.accent.dangerSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryCaption: {
    color: colors.text.muted,
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
  },
  summaryMetrics: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 14,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: colors.surface.divider,
  },
  summaryMetric: {
    alignItems: 'center',
    gap: 4,
  },
  summaryMetricValue: {
    color: colors.text.primary,
    fontSize: 16,
    fontFamily: fontFamilies.bold,
    ...tabularNums,
  },
  summaryMetricLabel: {
    color: colors.text.muted,
    fontSize: 11,
    fontFamily: fontFamilies.regular,
  },
  summaryMood: {
    fontSize: 20,
  },
  metricDivider: {
    width: 1,
    height: 28,
    backgroundColor: colors.surface.divider,
  },
  entryCard: {
    marginBottom: 12,
  },
  entryCardContent: {
    padding: spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  entryDate: {
    fontSize: 13,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    ...tabularNums,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  moodBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: colors.bg.elevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moodEmoji: {
    fontSize: 18,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  metricPill: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 6,
    borderRadius: borderRadius.md,
    backgroundColor: colors.bg.elevated,
    borderWidth: 1,
    borderColor: colors.surface.border,
  },
  metricValue: {
    fontSize: 16,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    marginTop: 5,
    ...tabularNums,
  },
  metricLabel: {
    fontSize: 11,
    fontFamily: fontFamilies.regular,
    color: colors.text.muted,
    marginTop: 2,
  },
  notes: {
    fontSize: 13,
    fontFamily: fontFamilies.regular,
    color: colors.text.secondary,
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.surface.divider,
    lineHeight: 19,
  },
  row: {
    flexDirection: 'row',
  },
  fieldLabel: {
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
    marginTop: spacing.xs,
    marginBottom: spacing.sm,
  },
  ratingRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  ratingBtn: {
    flex: 1,
    height: 42,
    borderRadius: borderRadius.md,
    backgroundColor: colors.bg.elevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.surface.border,
  },
  ratingBtnActive: {
    backgroundColor: colors.accent.soft,
    borderColor: colors.accent.primary,
  },
  ratingText: {
    fontSize: 15,
    fontFamily: fontFamilies.bold,
    color: colors.text.muted,
    ...tabularNums,
  },
  ratingTextActive: {
    color: colors.accent.primary,
  },
  ratingLabel: {
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.muted,
    marginTop: 6,
    marginBottom: spacing.sm,
  },
  moodRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  moodBtn: {
    flex: 1,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: colors.bg.elevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.surface.border,
  },
  moodBtnActive: {
    borderColor: colors.accent.primary,
    backgroundColor: colors.accent.soft,
  },
  moodBtnEmoji: {
    fontSize: 22,
  },
} satisfies ThemedStyleSheet));
