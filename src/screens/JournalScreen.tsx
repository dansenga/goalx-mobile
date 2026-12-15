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
import { XP_REWARDS } from '../engine/xp';
import { useTranslation } from '../i18n';

const MOOD_EMOJIS = ['😢', '😔', '😐', '🙂', '😊'];

export default function JournalScreen() {
  const { t } = useTranslation();
  const journalEntries = useAppStore((s) => s.journalEntries);
  const addEntry = useAppStore((s) => s.addJournalEntry);
  const deleteEntry = useAppStore((s) => s.deleteJournalEntry);
  const addXP = useAppStore((s) => s.addXP);

  const [showModal, setShowModal] = useState(false);
  const [content, setContent] = useState('');
  const [mood, setMood] = useState(3);
  const [gratitudeInput, setGratitudeInput] = useState('');
  const [gratitude, setGratitude] = useState<string[]>([]);
  const [winsInput, setWinsInput] = useState('');
  const [wins, setWins] = useState<string[]>([]);
  const [challengesInput, setChallengesInput] = useState('');
  const [challenges, setChallenges] = useState<string[]>([]);
  const [ideasInput, setIdeasInput] = useState('');
  const [ideas, setIdeas] = useState<string[]>([]);
  const [lessonsInput, setLessonsInput] = useState('');
  const [lessons, setLessons] = useState<string[]>([]);

  const sorted = useMemo(
    () => [...journalEntries].sort((a, b) => b.date.localeCompare(a.date)),
    [journalEntries]
  );

  const addListItem = (
    input: string,
    setter: (v: string) => void,
    list: string[],
    listSetter: (v: string[]) => void
  ) => {
    if (input.trim()) {
      Haptics.selectionAsync().catch(() => {});
      listSetter([...list, input.trim()]);
      setter('');
    }
  };

  const removeListItem = (
    list: string[],
    listSetter: (v: string[]) => void,
    index: number
  ) => {
    listSetter(list.filter((_, i) => i !== index));
  };

  const handleCreate = () => {
    if (!content.trim() && gratitude.length === 0 && wins.length === 0) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    addEntry({
      date: format(new Date(), 'yyyy-MM-dd'),
      content: content.trim(),
      gratitude,
      wins,
      challenges,
      ideas,
      lessons,
      mood,
    });
    addXP(XP_REWARDS.journal, 'journal', 'Wrote a journal entry');
    resetForm();
  };

  const resetForm = () => {
    setContent('');
    setMood(3);
    setGratitude([]);
    setGratitudeInput('');
    setWins([]);
    setWinsInput('');
    setChallenges([]);
    setChallengesInput('');
    setIdeas([]);
    setIdeasInput('');
    setLessons([]);
    setLessonsInput('');
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    Alert.alert(t('Delete Entry'), t('Remove this journal entry?'), [
      { text: t('Cancel'), style: 'cancel' },
      { text: t('Delete'), style: 'destructive', onPress: () => deleteEntry(id) },
    ]);
  };

  const renderListInput = (
    label: string,
    emoji: string,
    input: string,
    setInput: (v: string) => void,
    list: string[],
    setList: (v: string[]) => void
  ) => (
    <View style={styles.listSection}>
      <Text style={styles.fieldLabel}>
        {emoji} {t(label)}
      </Text>
      <View style={styles.addRow}>
        <View style={{ flex: 1 }}>
          <Input
            value={input}
            onChangeText={setInput}
            placeholder={`${t('Add')} ${t(label.toLowerCase())}…`}
            containerStyle={{ marginBottom: 4 }}
          />
        </View>
        <Pressable
          style={styles.addBtn}
          onPress={() => addListItem(input, setInput, list, setList)}
        >
          <Feather name="plus" size={19} color={colors.accent.primary} />
        </Pressable>
      </View>
      {list.map((item, i) => (
        <View key={i} style={styles.chip}>
          <Text style={styles.chipText}>{item}</Text>
          <Pressable onPress={() => removeListItem(list, setList, i)} hitSlop={8}>
            <Feather name="x" size={14} color={colors.text.muted} />
          </Pressable>
        </View>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={sorted}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={
          <View style={styles.topActionRow}>
            <View style={{ flex: 1 }}>
              <Text style={styles.journalEyebrow}>
                {t('Reflect and grow').toUpperCase()}
              </Text>
              <Text style={styles.journalSubtitle}>
                {sorted.length} · {t('Capture your reflections')}
              </Text>
            </View>
            <Button
              title={t('Write Today')}
              onPress={() => setShowModal(true)}
              size="sm"
              icon={<Feather name="plus" size={15} color="#fff" />}
            />
          </View>
        }
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeInDown.duration(200).delay(Math.min(index, 6) * 26)}>
            <Card style={styles.entryCard} contentStyle={styles.entryCardContent}>
              <View style={styles.entryHeader}>
                <View style={styles.dateRow}>
                  <Feather name="book-open" size={14} color={colors.accent.info} />
                  <Text style={styles.entryDate}>{item.date}</Text>
                </View>
                <View style={styles.headerRight}>
                  <View style={styles.moodPill}>
                    <Text style={styles.moodEmoji}>
                      {MOOD_EMOJIS[item.mood - 1] || '😐'}
                    </Text>
                  </View>
                  <Pressable onPress={() => handleDelete(item.id)} hitSlop={10}>
                    <Feather name="trash-2" size={15} color={colors.text.muted} />
                  </Pressable>
                </View>
              </View>

              {item.content ? (
                <Text style={styles.entryContent} numberOfLines={4}>
                  {item.content}
                </Text>
              ) : null}

              {(item.gratitude.length > 0 ||
                item.wins.length > 0 ||
                item.challenges.length > 0 ||
                item.ideas.length > 0 ||
                item.lessons.length > 0) ? (
                <View style={styles.tagsRow}>
                  {item.gratitude.length > 0 ? (
                    <View style={styles.tag}>
                      <Text style={styles.tagText}>🙏 {item.gratitude.length}</Text>
                    </View>
                  ) : null}
                  {item.wins.length > 0 ? (
                    <View style={styles.tag}>
                      <Text style={styles.tagText}>🏆 {item.wins.length}</Text>
                    </View>
                  ) : null}
                  {item.challenges.length > 0 ? (
                    <View style={styles.tag}>
                      <Text style={styles.tagText}>⚡ {item.challenges.length}</Text>
                    </View>
                  ) : null}
                  {item.ideas.length > 0 ? (
                    <View style={styles.tag}>
                      <Text style={styles.tagText}>💡 {item.ideas.length}</Text>
                    </View>
                  ) : null}
                  {item.lessons.length > 0 ? (
                    <View style={styles.tag}>
                      <Text style={styles.tagText}>📚 {item.lessons.length}</Text>
                    </View>
                  ) : null}
                </View>
              ) : null}

              {item.gratitude.length > 0 ? (
                <View style={styles.section}>
                  <Text style={styles.sectionLabel}>{t('Gratitude')}</Text>
                  {item.gratitude.slice(0, 3).map((g, i) => (
                    <Text key={i} style={styles.listItem}>
                      • {g}
                    </Text>
                  ))}
                </View>
              ) : null}

              {item.wins.length > 0 ? (
                <View style={styles.section}>
                  <Text style={styles.sectionLabel}>{t('Wins')}</Text>
                  {item.wins.slice(0, 3).map((w, i) => (
                    <Text key={i} style={styles.listItem}>
                      ✓ {w}
                    </Text>
                  ))}
                </View>
              ) : null}
            </Card>
          </Animated.View>
        )}
        ListEmptyComponent={
          <EmptyState
            icon="edit-3"
            title={t('No journal entries')}
            description={t('Start your daily reflections')}
            actionLabel={t('Write Today')}
            onAction={() => setShowModal(true)}
          />
        }
      />

      <AppModal
        visible={showModal}
        onClose={resetForm}
        variant="bottomSheet"
        title={t('Journal Entry')}
      >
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
          label={t("What's on your mind?")}
          value={content}
          onChangeText={setContent}
          placeholder={t('Write freely...')}
          multiline
          inputStyle={{ minHeight: 84, textAlignVertical: 'top' }}
        />

        {renderListInput('Gratitude', '🙏', gratitudeInput, setGratitudeInput, gratitude, setGratitude)}
        {renderListInput('Wins', '🏆', winsInput, setWinsInput, wins, setWins)}
        {renderListInput('Challenges', '⚡', challengesInput, setChallengesInput, challenges, setChallenges)}
        {renderListInput('Ideas', '💡', ideasInput, setIdeasInput, ideas, setIdeas)}
        {renderListInput('Lessons', '📚', lessonsInput, setLessonsInput, lessons, setLessons)}

        <Button
          title={t('Save Entry (+20 XP)')}
          onPress={handleCreate}
          variant="primary"
          size="lg"
          disabled={!content.trim() && gratitude.length === 0 && wins.length === 0}
          style={{ marginTop: spacing.lg }}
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
  topActionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  journalEyebrow: {
    ...typography.overline,
    color: colors.accent.info,
  },
  journalSubtitle: {
    ...typography.caption,
    color: colors.text.secondary,
    marginTop: 2,
  },
  entryCard: {
    marginBottom: 12,
  },
  entryCardContent: {
    padding: spacing.md,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  entryDate: {
    fontSize: 13,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    ...tabularNums,
  },
  moodPill: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.bg.elevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moodEmoji: {
    fontSize: 18,
  },
  entryContent: {
    fontSize: 14,
    fontFamily: fontFamilies.regular,
    color: colors.text.secondary,
    lineHeight: 22,
    marginBottom: spacing.sm,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: spacing.xs,
  },
  tag: {
    backgroundColor: colors.bg.elevated,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.surface.border,
  },
  tagText: {
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
    ...tabularNums,
  },
  section: {
    marginTop: spacing.sm + 2,
    paddingTop: spacing.sm + 2,
    borderTopWidth: 1,
    borderTopColor: colors.surface.divider,
  },
  sectionLabel: {
    fontSize: 12,
    fontFamily: fontFamilies.bold,
    color: colors.text.muted,
    marginBottom: 4,
  },
  listItem: {
    fontSize: 13,
    fontFamily: fontFamilies.regular,
    color: colors.text.secondary,
    marginBottom: 3,
    lineHeight: 19,
  },
  fieldLabel: {
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
    marginTop: spacing.xs,
    marginBottom: spacing.sm,
  },
  moodRow: {
    flexDirection: 'row',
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
  listSection: {
    marginTop: spacing.xs,
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  addBtn: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    backgroundColor: colors.accent.soft,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.accent.primary,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.bg.elevated,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: borderRadius.sm,
    marginTop: 6,
    borderWidth: 1,
    borderColor: colors.surface.border,
  },
  chipText: {
    fontSize: 13,
    fontFamily: fontFamilies.regular,
    color: colors.text.primary,
    flex: 1,
    marginRight: 8,
  },
} satisfies ThemedStyleSheet));
