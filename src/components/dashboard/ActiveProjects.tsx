import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React from 'react';
import { View, Text, FlatList, StyleSheet, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useAppStore } from '../../store/useAppStore';
import { colors, spacing, borderRadius, shadows } from '../../theme';
import ProgressBar from '../ui/ProgressBar';

const STATUS_COLORS: Record<string, string> = {
  planning: colors.accent.info,
  active: colors.accent.success,
  paused: colors.accent.warning,
  completed: colors.accent.primary,
};

export default function ActiveProjects() {
  // Keep the Zustand selector referentially stable. Filtering inside the
  // selector creates a fresh snapshot on every read with Zustand v5.
  const allProjects = useAppStore((s) => s.projects);
  const projects = allProjects.filter((p) => p.status === 'active' || p.status === 'planning');

  if (projects.length === 0) return null;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>Active Projects</Text>
        <Text style={styles.count}>{projects.length}</Text>
      </View>
      <FlatList
        horizontal
        data={projects}
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={[styles.statusDot, { backgroundColor: STATUS_COLORS[item.status] || colors.text.muted }]} />
              <Text style={styles.statusText}>{item.status.charAt(0).toUpperCase() + item.status.slice(1)}</Text>
            </View>
            <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
            {item.description ? (
              <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
            ) : null}
            <View style={styles.progressSection}>
              <ProgressBar progress={item.progress} color={STATUS_COLORS[item.status]} height={6} />
              <Text style={styles.progressText}>{item.progress}%</Text>
            </View>
            {item.technologies.length > 0 && (
              <View style={styles.tags}>
                {item.technologies.slice(0, 3).map((tech, i) => (
                  <View key={i} style={styles.tag}>
                    <Text style={styles.tagText}>{tech}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
      />
    </View>
  );
}

const styles = createThemedStyles(() => ({
  container: {
    marginBottom: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: colors.text.primary,
  },
  count: {
    fontSize: 14,
    fontFamily: 'Inter_600SemiBold',
    color: colors.text.muted,
    backgroundColor: colors.bg.elevated,
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  list: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  card: {
    width: 220,
    backgroundColor: colors.bg.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.surface.border,
    ...shadows.card,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: colors.text.secondary,
    textTransform: 'capitalize',
  },
  title: {
    fontSize: 15,
    fontFamily: 'Inter_600SemiBold',
    color: colors.text.primary,
    marginBottom: 4,
  },
  description: {
    fontSize: 12,
    fontFamily: 'Inter_400Regular',
    color: colors.text.muted,
    marginBottom: spacing.sm,
    lineHeight: 16,
  },
  progressSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  progressText: {
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
    color: colors.text.secondary,
    minWidth: 32,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 4,
    marginTop: spacing.sm,
  },
  tag: {
    backgroundColor: colors.accent.primary + '20',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
  },
  tagText: {
    fontSize: 10,
    fontFamily: 'Inter_600SemiBold',
    color: colors.accent.secondary,
  },
} satisfies ThemedStyleSheet));
