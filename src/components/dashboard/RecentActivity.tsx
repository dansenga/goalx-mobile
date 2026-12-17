import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useAppStore } from '../../store/useAppStore';
import { colors, spacing, borderRadius } from '../../theme';
import { getRelativeTime } from '../../utils/helpers';

const SOURCE_ICONS: Record<string, { icon: string; color: string }> = {
  task: { icon: 'check-square', color: colors.accent.success },
  goal: { icon: 'target', color: colors.accent.primary },
  habit: { icon: 'repeat', color: colors.accent.info },
  journal: { icon: 'edit-3', color: '#7DD3FC' },
  skill: { icon: 'trending-up', color: colors.accent.warning },
  project: { icon: 'folder', color: colors.accent.secondary },
  login: { icon: 'log-in', color: colors.text.secondary },
};

export default function RecentActivity() {
  const xpLog = useAppStore((s) => s.xpLog);
  const recentEntries = xpLog.slice(-7).reverse();

  if (recentEntries.length === 0) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Recent Activity</Text>
      <View style={styles.timeline}>
        {recentEntries.map((entry, index) => {
          const sourceInfo = SOURCE_ICONS[entry.source] || SOURCE_ICONS.login;
          return (
            <View key={entry.id} style={styles.entry}>
              <View style={styles.timelineLeft}>
                <View style={[styles.dot, { backgroundColor: sourceInfo.color }]}>
                  <Feather name={sourceInfo.icon as any} size={12} color="#fff" />
                </View>
                {index < recentEntries.length - 1 && <View style={styles.line} />}
              </View>
              <View style={styles.entryContent}>
                <View style={styles.entryHeader}>
                  <Text style={styles.entryDescription} numberOfLines={1}>
                    {entry.description}
                  </Text>
                  <Text style={styles.xpAmount}>+{entry.amount} XP</Text>
                </View>
                <Text style={styles.entryTime}>
                  {getRelativeTime(entry.timestamp)}
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = createThemedStyles(() => ({
  container: {
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  timeline: {
    gap: 0,
  },
  entry: {
    flexDirection: 'row',
    minHeight: 52,
  },
  timelineLeft: {
    alignItems: 'center',
    width: 32,
    marginRight: spacing.sm,
  },
  dot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: colors.surface.border,
    marginVertical: 2,
  },
  entryContent: {
    flex: 1,
    paddingBottom: spacing.md,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  entryDescription: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: colors.text.primary,
    flex: 1,
    marginRight: spacing.sm,
  },
  xpAmount: {
    fontSize: 14,
    fontFamily: 'Inter_700Bold',
    color: colors.accent.primary,
  },
  entryTime: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: colors.text.muted,
    marginTop: 2,
  },
} satisfies ThemedStyleSheet));
