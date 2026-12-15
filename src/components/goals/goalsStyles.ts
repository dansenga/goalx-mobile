import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import { colors, spacing, borderRadius, shadows } from '../../theme';
import { fontFamilies, tabularNums, typography } from '../../theme/typography';

export const styles = createThemedStyles(() => ({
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
    color: colors.accent.primary,
  },
  subtitle: {
    ...typography.caption,
    color: colors.text.secondary,
    marginTop: 2,
  },
  summaryCard: {
    marginBottom: 0,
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
    color: colors.text.secondary,
    fontFamily: fontFamilies.semiBold,
  },
  summaryValue: {
    ...typography.stat,
    color: colors.text.primary,
    marginTop: 2,
  },
  summaryIcon: {
    width: 42,
    height: 42,
    borderRadius: borderRadius.md,
    backgroundColor: colors.accent.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryProgress: {
    marginTop: 12,
  },
  summaryCounts: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  summaryCount: {
    fontSize: 12,
    color: colors.text.muted,
    fontFamily: fontFamilies.semiBold,
    ...tabularNums,
  },
  goalCard: {
    marginBottom: 12,
  },
  goalCardContent: {
    padding: spacing.md,
  },
  goalCardCompleted: {
    opacity: 0.72,
  },
  goalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  goalTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: spacing.sm,
  },
  priorityDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 10,
  },
  goalTitle: {
    fontSize: 16,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    flex: 1,
  },
  goalTypeBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
    backgroundColor: colors.bg.elevated,
    borderWidth: 1,
    borderColor: colors.surface.border,
  },
  goalTypeText: {
    fontSize: 11,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
  },
  goalDescription: {
    fontSize: 13,
    fontFamily: fontFamilies.regular,
    color: colors.text.secondary,
    lineHeight: 19,
    marginBottom: 12,
  },
  goalProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  progressBar: {
    flex: 1,
    marginRight: spacing.sm + 2,
  },
  progressText: {
    fontSize: 13,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    minWidth: 40,
    textAlign: 'right',
    ...tabularNums,
  },
  goalFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  xpBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
    backgroundColor: colors.accent.warningSoft,
  },
  xpText: {
    fontSize: 12,
    fontFamily: fontFamilies.bold,
    color: colors.accent.warning,
    ...tabularNums,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepButton: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.accent.soft,
  },
  stepText: {
    fontSize: 12,
    fontFamily: fontFamilies.bold,
    color: colors.accent.primary,
    ...tabularNums,
  },
  completedPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: borderRadius.full,
    backgroundColor: colors.accent.successSoft,
  },
  completedText: {
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    color: colors.accent.success,
  },
  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.96 }],
  },
} satisfies ThemedStyleSheet));

export const modalStyles = createThemedStyles(() => ({
  container: {
    gap: spacing.xs,
  },
  label: {
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
    marginTop: 4,
    marginBottom: 6,
  },
  chipContainer: {
    gap: 8,
    paddingBottom: spacing.sm,
  },
  chipWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: spacing.sm,
  },
  buttons: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  button: {
    flex: 1,
  },
} satisfies ThemedStyleSheet));
