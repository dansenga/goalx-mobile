import { createThemedStyles, type ThemedStyleSheet } from '../theme/dynamicStyles';
import React, { useState, useMemo } from 'react';
import { View, ScrollView, Text, Pressable } from 'react-native';
import { Calendar, DateData } from 'react-native-calendars';
import Animated, { FadeInDown } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Feather } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows, getColorScheme } from '../theme';
import { fontFamilies, tabularNums, typography } from '../theme/typography';
import { useAppStore } from '../store/useAppStore';
import { EmptyState } from '../components/ui/EmptyState';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Chip } from '../components/ui/Chip';
import AppModal from '../components/ui/Modal';
import { format } from 'date-fns';
import { enUS, fr } from 'date-fns/locale';
import { useTranslation } from '../i18n';

const CATEGORIES = ['Work', 'Personal', 'Health', 'Social', 'Learning', 'Other'] as const;

function getEventColors(): string[] {
  return [
    colors.accent.primary,
    colors.accent.info,
    colors.accent.success,
    colors.accent.warning,
    colors.accent.danger,
    '#f472b6',
    '#fb923c',
    '#06b6d4',
  ];
}

export default function CalendarScreen() {
  const { t, language } = useTranslation();
  const events = useAppStore((s) => s.calendarEvents);
  const addEvent = useAppStore((s) => s.addCalendarEvent);
  const deleteEvent = useAppStore((s) => s.deleteCalendarEvent);

  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [category, setCategory] = useState<string>('Personal');
  const [eventColor, setEventColor] = useState<string>(colors.accent.primary);

  const scheme = getColorScheme();
  const palette = getEventColors();

  const markedDates = useMemo(() => {
    const marks: Record<string, any> = {};
    events.forEach((e) => {
      const dotColor = e.color || colors.accent.primary;
      if (marks[e.date]) {
        marks[e.date].dots.push({ color: dotColor });
      } else {
        marks[e.date] = { dots: [{ color: dotColor }] };
      }
    });
    if (marks[selectedDate]) {
      marks[selectedDate] = {
        ...marks[selectedDate],
        selected: true,
        selectedColor: colors.accent.primary,
      };
    } else {
      marks[selectedDate] = {
        selected: true,
        selectedColor: colors.accent.primary,
        dots: [],
      };
    }
    return marks;
  }, [events, selectedDate, scheme]);

  const dayEvents = useMemo(
    () =>
      events
        .filter((e) => e.date === selectedDate)
        .sort((a, b) => (a.startTime || '').localeCompare(b.startTime || '')),
    [events, selectedDate]
  );

  const handleCreate = () => {
    if (!title.trim()) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    addEvent({
      title: title.trim(),
      date: selectedDate,
      startTime: startTime.trim() || undefined,
      endTime: endTime.trim() || undefined,
      category,
      color: eventColor,
      description: description.trim(),
    });
    resetForm();
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setStartTime('');
    setEndTime('');
    setCategory('Personal');
    setEventColor(colors.accent.primary);
    setShowModal(false);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <View>
            <Text style={styles.eyebrow}>{t('Plan your schedule').toUpperCase()}</Text>
            <Text style={styles.subtitle}>
              {events.length} {t('Events').toLowerCase()} · {dayEvents.length} {t('today')}
            </Text>
          </View>
          <Button
            title={t('New Event')}
            onPress={() => setShowModal(true)}
            size="sm"
            icon={<Feather name="plus" size={15} color="#fff" />}
          />
        </View>

        <Card variant="default" style={styles.calendarCard} contentStyle={styles.calendarCardContent}>
          <Calendar
            key={scheme}
            markingType="multi-dot"
            markedDates={markedDates}
            onDayPress={(day: DateData) => {
              Haptics.selectionAsync().catch(() => {});
              setSelectedDate(day.dateString);
            }}
            theme={{
              backgroundColor: colors.bg.card,
              calendarBackground: colors.bg.card,
              textSectionTitleColor: colors.text.muted,
              selectedDayBackgroundColor: colors.accent.primary,
              selectedDayTextColor: '#fff',
              todayTextColor: colors.accent.primary,
              dayTextColor: colors.text.primary,
              textDisabledColor: colors.text.muted,
              arrowColor: colors.accent.primary,
              monthTextColor: colors.text.primary,
              textDayFontFamily: fontFamilies.regular,
              textMonthFontFamily: fontFamilies.bold,
              textDayHeaderFontFamily: fontFamilies.semiBold,
              textDayFontSize: 14,
              textMonthFontSize: 16,
              textDayHeaderFontSize: 12,
            }}
          />
        </Card>

        <View style={styles.eventsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              {format(new Date(selectedDate + 'T12:00:00'), 'EEEE d MMM', {
                locale: language === 'fr' ? fr : enUS,
              })}
            </Text>
            <View style={styles.eventCountPill}>
              <Text style={styles.eventCount}>{dayEvents.length}</Text>
            </View>
          </View>

          {dayEvents.length === 0 ? (
            <EmptyState
              icon="calendar"
              title={t('No events')}
              description={t('Tap + to add an event for this day')}
              actionLabel={t('New Event')}
              onAction={() => setShowModal(true)}
              style={styles.emptyState}
            />
          ) : (
            dayEvents.map((event, idx) => {
              const barColor = event.color || colors.accent.primary;
              return (
                <Animated.View
                  key={event.id}
                  entering={FadeInDown.duration(200).delay(Math.min(idx, 6) * 28)}
                >
                  <Card style={styles.eventCard} contentStyle={styles.eventCardContent}>
                    <View style={[styles.colorBar, { backgroundColor: barColor }]} />
                    <View style={styles.eventInfo}>
                      <View style={styles.eventTop}>
                        <Text style={styles.eventTitle} numberOfLines={1}>
                          {event.title}
                        </Text>
                        <View style={[styles.catBadge, { backgroundColor: `${barColor}1C` }]}>
                          <Text style={[styles.catText, { color: barColor }]}>
                            {t(event.category)}
                          </Text>
                        </View>
                      </View>
                      {(event.startTime || event.endTime) ? (
                        <View style={styles.timeRow}>
                          <Feather name="clock" size={12} color={colors.accent.info} />
                          <Text style={styles.eventTime}>
                            {event.startTime || '—'} → {event.endTime || '—'}
                          </Text>
                        </View>
                      ) : null}
                      {event.description ? (
                        <Text style={styles.eventDesc} numberOfLines={2}>
                          {event.description}
                        </Text>
                      ) : null}
                    </View>
                    <Pressable
                      onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
                        deleteEvent(event.id);
                      }}
                      hitSlop={10}
                      style={styles.deleteBtn}
                    >
                      <Feather name="trash-2" size={16} color={colors.text.muted} />
                    </Pressable>
                  </Card>
                </Animated.View>
              );
            })
          )}
        </View>
      </ScrollView>

      <AppModal
        visible={showModal}
        onClose={resetForm}
        variant="bottomSheet"
        title={t('New Event')}
      >
        <Input
          label={t('Title')}
          value={title}
          onChangeText={setTitle}
          placeholder={t('Event title')}
          autoFocus
        />
        <Input
          label={t('Description')}
          value={description}
          onChangeText={setDescription}
          placeholder={t('Optional description')}
          multiline
          inputStyle={{ minHeight: 68, textAlignVertical: 'top' }}
        />
        <View style={styles.row}>
          <View style={{ flex: 1 }}>
            <Input
              label={t('Start Time')}
              value={startTime}
              onChangeText={setStartTime}
              placeholder="09:00"
            />
          </View>
          <View style={{ width: spacing.sm + 4 }} />
          <View style={{ flex: 1 }}>
            <Input
              label={t('End Time')}
              value={endTime}
              onChangeText={setEndTime}
              placeholder="10:00"
            />
          </View>
        </View>

        <Text style={styles.fieldLabel}>{t('Category')}</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipRow}
        >
          {CATEGORIES.map((c) => (
            <Chip
              key={c}
              label={t(c)}
              selected={category === c}
              onPress={() => setCategory(c)}
            />
          ))}
        </ScrollView>

        <Text style={styles.fieldLabel}>{t('Color')}</Text>
        <View style={styles.colorRow}>
          {palette.map((c) => (
            <Pressable
              key={c}
              onPress={() => {
                Haptics.selectionAsync().catch(() => {});
                setEventColor(c);
              }}
              style={[
                styles.colorDot,
                { backgroundColor: c },
                eventColor === c && styles.colorDotActive,
              ]}
            />
          ))}
        </View>

        <Button
          title={t('Create Event')}
          onPress={handleCreate}
          variant="primary"
          size="lg"
          disabled={!title.trim()}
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
  content: {
    padding: spacing.md + 2,
    paddingBottom: spacing.xxl,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  eyebrow: {
    ...typography.overline,
    color: colors.accent.primary,
  },
  subtitle: {
    ...typography.caption,
    color: colors.text.secondary,
    marginTop: 2,
  },
  calendarCard: {
    marginBottom: spacing.lg,
  },
  calendarCardContent: {
    padding: spacing.sm,
  },
  eventsSection: {
    flex: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.subtitle,
    color: colors.text.primary,
    textTransform: 'capitalize',
  },
  eventCountPill: {
    backgroundColor: colors.accent.soft,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  eventCount: {
    fontSize: 12,
    fontFamily: fontFamilies.bold,
    color: colors.accent.primary,
    ...tabularNums,
  },
  emptyState: {
    paddingVertical: spacing.xl,
  },
  eventCard: {
    marginBottom: 10,
  },
  eventCardContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 14,
    paddingRight: 14,
    paddingLeft: 0,
  },
  colorBar: {
    width: 4,
    borderRadius: 2,
    minHeight: 40,
    marginRight: 12,
    alignSelf: 'stretch',
  },
  eventInfo: {
    flex: 1,
    marginRight: spacing.sm,
  },
  eventTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  eventTitle: {
    flex: 1,
    fontSize: 15,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
  },
  catBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  catText: {
    fontSize: 11,
    fontFamily: fontFamilies.semiBold,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 5,
  },
  eventTime: {
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    color: colors.accent.info,
    ...tabularNums,
  },
  eventDesc: {
    fontSize: 13,
    fontFamily: fontFamilies.regular,
    color: colors.text.secondary,
    marginTop: 5,
    lineHeight: 18,
  },
  deleteBtn: {
    padding: 4,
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
  chipRow: {
    gap: 8,
    paddingBottom: spacing.md,
  },
  colorRow: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
  },
  colorDot: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorDotActive: {
    borderColor: colors.text.primary,
    borderWidth: 3,
    transform: [{ scale: 1.1 }],
  },
} satisfies ThemedStyleSheet));
