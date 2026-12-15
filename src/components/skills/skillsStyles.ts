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
    color: colors.accent.warning,
  },
  subtitle: {
    ...typography.caption,
    color: colors.text.secondary,
    marginTop: 2,
  },
  summaryContent: {
    padding: 14,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  summaryMetric: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  summaryIcon: {
    width: 38,
    height: 38,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryValue: {
    fontSize: 18,
    color: colors.text.primary,
    fontFamily: fontFamilies.bold,
    ...tabularNums,
  },
  summaryLabel: {
    fontSize: 11,
    color: colors.text.muted,
    fontFamily: fontFamilies.semiBold,
    marginTop: 1,
  },
  summaryDivider: {
    width: 1,
    height: 32,
    backgroundColor: colors.surface.divider,
    marginHorizontal: 10,
  },
  levelChip: {
    backgroundColor: colors.accent.soft,
    paddingVertical: 6,
    paddingHorizontal: 11,
    borderRadius: borderRadius.full,
  },
  levelChipText: {
    color: colors.accent.primary,
    fontSize: 12,
    fontFamily: fontFamilies.bold,
    ...tabularNums,
  },
  skillCard: {
    marginBottom: 12,
  },
  skillCardContent: {
    padding: spacing.md,
  },
  skillHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  skillIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md + 2,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  skillIcon: {
    fontSize: 24,
  },
  skillInfo: {
    flex: 1,
    marginRight: 8,
  },
  skillName: {
    fontSize: 16,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    marginBottom: 4,
  },
  levelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  levelPill: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
  },
  skillLevel: {
    fontSize: 11,
    fontFamily: fontFamilies.bold,
    ...tabularNums,
  },
  categoryLabel: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: colors.text.muted,
  },
  xpGainButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: borderRadius.full,
    borderWidth: 1,
  },
  xpGainText: {
    fontSize: 12,
    fontFamily: fontFamilies.bold,
    ...tabularNums,
  },
  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.96 }],
  },
  skillDescription: {
    fontSize: 13,
    fontFamily: fontFamilies.regular,
    color: colors.text.secondary,
    lineHeight: 19,
    marginBottom: 12,
  },
  skillProgress: {
    marginBottom: 10,
  },
  progressBar: {
    marginBottom: 6,
  },
  progressRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressText: {
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
    ...tabularNums,
  },
  progressPercent: {
    fontSize: 12,
    fontFamily: fontFamilies.bold,
    color: colors.text.muted,
    ...tabularNums,
  },
  skillFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  nextLevelHint: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: colors.text.muted,
    ...tabularNums,
  },
  deleteButton: {
    padding: 4,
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
  iconRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: spacing.sm,
  },
  iconBtn: {
    width: 42,
    height: 42,
    borderRadius: borderRadius.md,
    backgroundColor: colors.bg.elevated,
    borderWidth: 1,
    borderColor: colors.surface.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  colorContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: spacing.md,
  },
  colorButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  colorButtonActive: {
    borderColor: colors.text.primary,
    transform: [{ scale: 1.12 }],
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
