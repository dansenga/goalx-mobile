import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import { colors, spacing, borderRadius, shadows } from '../../theme';
import { fontFamilies, tabularNums } from '../../theme/typography';

export const styles = createThemedStyles(() => ({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  topArea: {
    paddingHorizontal: spacing.md + 4,
    paddingTop: spacing.sm + 4,
    paddingBottom: spacing.sm + 2,
  },
  listContent: {
    paddingHorizontal: spacing.md + 4,
    paddingTop: spacing.xs,
    paddingBottom: spacing.xxl,
    flexGrow: 1,
  },
  taskCard: {
    marginBottom: 10,
  },
  taskCardCompleted: {
    opacity: 0.65,
  },
  taskContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 14,
    paddingRight: 12,
    paddingLeft: 0,
  },
  priorityStripe: {
    width: 4,
    alignSelf: 'stretch',
    borderRadius: 2,
    marginRight: 12,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 8,
    borderWidth: 2,
    marginRight: 12,
    marginTop: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCompleted: {
    backgroundColor: colors.accent.success,
    borderWidth: 0,
  },
  taskInfo: {
    flex: 1,
    marginRight: spacing.sm,
  },
  taskTitle: {
    fontSize: 15,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.primary,
    lineHeight: 20,
  },
  taskTitleCompleted: {
    textDecorationLine: 'line-through',
    color: colors.text.muted,
  },
  taskDescription: {
    fontSize: 13,
    fontFamily: fontFamilies.regular,
    color: colors.text.secondary,
    marginTop: 3,
    lineHeight: 18,
  },
  checklistWrap: {
    marginTop: 8,
    gap: 5,
  },
  checklistRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  checklistText: {
    flex: 1,
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: colors.text.secondary,
  },
  checklistTextDone: {
    textDecorationLine: 'line-through',
    color: colors.text.muted,
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 8,
  },
  categoryBadge: {
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
  },
  categoryText: {
    fontSize: 11,
    fontFamily: fontFamilies.semiBold,
    textTransform: 'capitalize',
  },
  xpPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: borderRadius.full,
    backgroundColor: colors.accent.warningSoft,
  },
  xpBadge: {
    fontSize: 11,
    fontFamily: fontFamilies.bold,
    color: colors.accent.warning,
    ...tabularNums,
  },
  deleteButton: {
    padding: 6,
    marginTop: -2,
  },
  swipeCompleteAction: {
    backgroundColor: colors.accent.success,
    justifyContent: 'center',
    alignItems: 'center',
    width: 84,
    borderRadius: borderRadius.lg,
    marginBottom: 10,
    marginRight: 8,
    gap: 4,
  },
  swipeDeleteAction: {
    backgroundColor: colors.accent.danger,
    justifyContent: 'center',
    alignItems: 'center',
    width: 84,
    borderRadius: borderRadius.lg,
    marginBottom: 10,
    marginLeft: 8,
    gap: 4,
  },
  swipeActionText: {
    color: '#fff',
    fontSize: 11,
    fontFamily: fontFamilies.bold,
  },
} satisfies ThemedStyleSheet));

export const modalStyles = createThemedStyles(() => ({
  container: {
    gap: spacing.sm,
  },
  label: {
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
    marginTop: 4,
    marginBottom: 4,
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
