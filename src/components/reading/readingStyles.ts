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
    backgroundColor: colors.accent.infoSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryProgress: {
    marginTop: 12,
  },
  summaryBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 9,
  },
  summaryCaption: {
    color: colors.text.muted,
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    ...tabularNums,
  },
  filterBar: {
    gap: 8,
  },
  bookCard: {
    marginBottom: 12,
  },
  bookCardContent: {
    padding: spacing.md,
  },
  bookHeader: {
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
  bookTitle: {
    fontSize: 16,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
  },
  bookAuthor: {
    fontSize: 13,
    fontFamily: fontFamilies.regular,
    color: colors.text.secondary,
    marginTop: 2,
  },
  progressSection: {
    marginTop: spacing.md,
    gap: 10,
  },
  progressText: {
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
    ...tabularNums,
  },
  pageControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  pagePlusGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pageButton: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 17,
    backgroundColor: colors.bg.elevated,
    borderWidth: 1,
    borderColor: colors.surface.border,
  },
  pageStepBtn: {
    paddingHorizontal: 10,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: borderRadius.full,
    backgroundColor: colors.accent.infoSoft,
  },
  pageStepText: {
    fontSize: 12,
    fontFamily: fontFamilies.bold,
    color: colors.accent.info,
    ...tabularNums,
  },
  startButton: {
    marginTop: spacing.md,
    alignSelf: 'flex-start',
  },
  starsRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: spacing.sm,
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
  statusRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.sm,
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
