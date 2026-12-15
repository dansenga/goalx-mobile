import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import { colors, spacing, borderRadius, shadows } from '../../theme';
import { fontFamilies, tabularNums, typography } from '../../theme/typography';

export const styles = createThemedStyles(() => ({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  headerContainer: {
    paddingHorizontal: spacing.md + 4,
    paddingTop: spacing.sm + 4,
  },
  summaryCard: {
    marginBottom: spacing.lg,
    borderRadius: borderRadius.xl,
    padding: spacing.md + 4,
    overflow: 'hidden',
    ...shadows.elevated,
  },
  summaryGlow: {
    position: 'absolute',
    width: 170,
    height: 170,
    borderRadius: 85,
    backgroundColor: 'rgba(255,255,255,0.09)',
    right: -50,
    top: -60,
  },
  summaryTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryEyebrow: {
    ...typography.overline,
    color: 'rgba(255,255,255,0.72)',
  },
  summaryTitle: {
    color: '#fff',
    fontSize: 16,
    fontFamily: fontFamilies.bold,
    marginTop: 5,
    lineHeight: 22,
  },
  percentCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.72)',
    backgroundColor: 'rgba(15, 12, 38, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  percentValue: {
    color: '#fff',
    fontSize: 14,
    fontFamily: fontFamilies.bold,
    ...tabularNums,
  },
  summaryProgress: {
    marginTop: 14,
  },
  summaryBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  summaryCount: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    ...tabularNums,
  },
  streakPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(15, 12, 38, 0.26)',
    borderRadius: borderRadius.full,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  streakPillText: {
    color: '#fff',
    fontSize: 11,
    fontFamily: fontFamilies.semiBold,
    ...tabularNums,
  },
  listHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  listTitle: {
    ...typography.subtitle,
    color: colors.text.primary,
  },
  listSubtitle: {
    ...typography.caption,
    color: colors.text.muted,
    marginTop: 2,
  },
  habitCount: {
    ...typography.overline,
    color: colors.text.muted,
    ...tabularNums,
  },
  row: {
    paddingHorizontal: spacing.md + 4,
    justifyContent: 'space-between',
  },
  listContent: {
    paddingBottom: spacing.xxl,
    flexGrow: 1,
  },
  habitCard: {
    minHeight: 178,
    marginBottom: 12,
    padding: 14,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.bg.card,
    borderWidth: 1,
    borderColor: colors.surface.border,
    ...shadows.card,
  },
  habitPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.975 }],
  },
  habitCardCompleted: {
    borderColor: colors.accent.success,
    backgroundColor: colors.accent.successSoft,
  },
  habitCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  moreButton: {
    padding: 4,
    marginTop: -2,
    marginRight: -4,
  },
  habitIconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 14,
    backgroundColor: colors.bg.elevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  habitIconDone: {
    backgroundColor: colors.bg.card,
  },
  habitIcon: {
    fontSize: 22,
  },
  habitTitle: {
    fontSize: 14,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
  },
  habitDescription: {
    color: colors.text.secondary,
    fontSize: 12,
    lineHeight: 16,
    fontFamily: fontFamilies.regular,
    marginTop: 3,
    minHeight: 32,
  },
  weekDotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 10,
  },
  weekDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.surface.borderStrong,
  },
  weekDotDone: {
    backgroundColor: colors.accent.success,
  },
  weekDotToday: {
    borderWidth: 1.5,
    borderColor: colors.accent.primary,
    backgroundColor: 'transparent',
  },
  habitFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 'auto',
    paddingTop: 12,
  },
  streakWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  streakText: {
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    color: colors.accent.warning,
    marginLeft: 5,
    ...tabularNums,
  },
  checkButton: {
    width: 28,
    height: 28,
    borderRadius: 10,
    backgroundColor: colors.bg.elevated,
    borderWidth: 1,
    borderColor: colors.surface.borderStrong,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkButtonDone: {
    backgroundColor: colors.accent.success,
    borderColor: colors.accent.success,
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
    marginBottom: spacing.sm,
  },
  iconGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  iconButton: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: colors.bg.elevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.surface.border,
  },
  iconButtonActive: {
    borderColor: colors.accent.primary,
    backgroundColor: colors.accent.soft,
  },
  iconText: {
    fontSize: 24,
  },
  buttons: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  button: {
    flex: 1,
  },
} satisfies ThemedStyleSheet));
