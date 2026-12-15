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
  },
  balanceHero: {
    borderRadius: borderRadius.xl,
    padding: spacing.md + 4,
    marginBottom: spacing.md,
    ...shadows.elevated,
  },
  heroTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  balanceEyebrow: {
    ...typography.overline,
    color: 'rgba(255,255,255,0.75)',
  },
  balanceCaption: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: 'rgba(255,255,255,0.65)',
    marginTop: 2,
  },
  heroIcon: {
    height: 38,
    width: 38,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.14)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  balanceValue: {
    fontSize: 34,
    fontFamily: fontFamilies.bold,
    color: '#fff',
    marginTop: 14,
  },
  monthDivider: {
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.16)',
    marginVertical: 14,
  },
  monthHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  monthTitle: {
    color: '#fff',
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    textTransform: 'capitalize',
  },
  monthNet: {
    fontSize: 13,
    fontFamily: fontFamilies.bold,
    ...tabularNums,
  },
  flowTrack: {
    height: 7,
    borderRadius: 4,
    flexDirection: 'row',
    overflow: 'hidden',
    backgroundColor: 'rgba(255,255,255,0.18)',
    marginTop: 10,
  },
  flowIncome: {
    height: '100%',
    backgroundColor: '#34D399',
  },
  flowExpense: {
    height: '100%',
    backgroundColor: '#F87171',
  },
  flowLegend: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  flowLegendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  incomeDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#34D399',
  },
  expenseDot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: '#F87171',
  },
  flowLabel: {
    color: 'rgba(255,255,255,0.82)',
    fontSize: 11,
    fontFamily: fontFamilies.semiBold,
    ...tabularNums,
  },
  summaryRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: spacing.lg,
  },
  summaryCard: {
    flex: 1,
  },
  summaryCardContent: {
    padding: 14,
  },
  summaryIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  summaryLabel: {
    color: colors.text.secondary,
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
  },
  summaryValue: {
    fontSize: 19,
    fontFamily: fontFamilies.bold,
    marginTop: 4,
    ...tabularNums,
  },
  summaryCaption: {
    color: colors.text.muted,
    fontSize: 11,
    fontFamily: fontFamilies.regular,
    marginTop: 2,
  },
  transactionsHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    ...typography.subtitle,
    color: colors.text.primary,
  },
  sectionSubtitle: {
    ...typography.caption,
    color: colors.text.muted,
    marginTop: 2,
  },
  txCard: {
    marginBottom: 9,
  },
  txCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 13,
  },
  txIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  txInfo: {
    flex: 1,
    marginRight: 8,
  },
  txDesc: {
    fontSize: 14,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.primary,
  },
  txCat: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: colors.text.muted,
    marginTop: 2,
  },
  txAmount: {
    fontSize: 14,
    fontFamily: fontFamilies.bold,
    ...tabularNums,
  },
  deleteButton: {
    padding: 6,
    marginLeft: 4,
  },
  typeToggle: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  typeBtn: {
    flex: 1,
    flexDirection: 'row',
    gap: 6,
    paddingVertical: 12,
    borderRadius: borderRadius.md,
    backgroundColor: colors.bg.elevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.surface.border,
  },
  typeBtnIncomeActive: {
    backgroundColor: colors.accent.successSoft,
    borderColor: colors.accent.success,
  },
  typeBtnExpenseActive: {
    backgroundColor: colors.accent.dangerSoft,
    borderColor: colors.accent.danger,
  },
  typeBtnText: {
    fontSize: 14,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
  },
  fieldLabel: {
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
    marginTop: spacing.xs,
    marginBottom: spacing.sm,
  },
  catGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: borderRadius.full,
    backgroundColor: colors.bg.elevated,
    borderWidth: 1,
    borderColor: colors.surface.border,
    gap: 6,
  },
  catChipActive: {
    backgroundColor: colors.accent.soft,
    borderColor: colors.accent.primary,
  },
  catText: {
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
  },
  catTextActive: {
    color: colors.accent.primary,
  },
} satisfies ThemedStyleSheet));
