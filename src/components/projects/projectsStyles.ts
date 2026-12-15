import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import { colors, spacing, borderRadius } from '../../theme';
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
    color: colors.accent.info,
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
    backgroundColor: colors.accent.infoSoft,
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
  filterRow: {
    gap: 8,
  },
  projectCard: {
    marginBottom: 12,
  },
  projectCardContent: {
    padding: spacing.md,
  },
  projectHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  projectIcon: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
  },
  projectInfo: {
    flex: 1,
    marginRight: spacing.sm,
  },
  projectTitle: {
    fontSize: 16,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
  },
  projectCategory: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: colors.text.muted,
    marginTop: 2,
  },
  projectDescription: {
    fontSize: 13,
    fontFamily: fontFamilies.regular,
    color: colors.text.secondary,
    lineHeight: 19,
    marginBottom: 12,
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
  projectProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  progressBar: {
    flex: 1,
    marginRight: 10,
  },
  progressText: {
    fontSize: 13,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    minWidth: 40,
    textAlign: 'right',
    ...tabularNums,
  },
  techList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 12,
  },
  techBadge: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.bg.elevated,
    borderWidth: 1,
    borderColor: colors.surface.border,
  },
  techText: {
    fontSize: 11,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
  },
  techMore: {
    fontSize: 11,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.muted,
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  projectFooter: {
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
    backgroundColor: colors.accent.infoSoft,
  },
  stepText: {
    fontSize: 12,
    fontFamily: fontFamilies.bold,
    color: colors.accent.info,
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
