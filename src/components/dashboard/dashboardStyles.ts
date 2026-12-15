import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import { colors, spacing, borderRadius, shadows, duration } from '../../theme';
import { fontFamilies, tabularNums } from '../../theme/typography';

export const styles = createThemedStyles(() => ({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    paddingBottom: spacing.xxl,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 52,
    height: 52,
    borderRadius: 18,
    backgroundColor: colors.bg.elevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.accent.soft,
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 16,
  },
  avatarEmoji: {
    fontSize: 26,
  },
  headerGreeting: {
    marginLeft: spacing.md,
  },
  greetingText: {
    fontSize: 14,
    fontFamily: fontFamilies.regular,
    color: colors.text.muted,
  },
  userName: {
    fontSize: 20,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    marginTop: 2,
  },
  streakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent.warningSoft,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: borderRadius.full,
    gap: 6,
  },
  streakEmoji: {
    fontSize: 16,
  },
  streakNumber: {
    fontSize: 16,
    fontFamily: fontFamilies.bold,
    color: colors.accent.warning,
    ...tabularNums,
  },

  // Date
  dateContainer: {
    marginBottom: spacing.lg,
  },
  dateText: {
    fontSize: 13,
    fontFamily: fontFamilies.regular,
    color: colors.text.secondary,
    textTransform: 'capitalize',
  },

  // Hero Card
  heroContainer: {
    marginBottom: spacing.lg,
  },
  heroCard: {
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    position: 'relative',
    overflow: 'hidden',
    ...shadows.elevated,
  },
  heroDecorCircle1: {
    position: 'absolute',
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.08)',
    top: -80,
    right: -60,
  },
  heroDecorCircle2: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(255,255,255,0.05)',
    bottom: -40,
    left: -30,
  },
  heroTopSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm,
  },
  levelBadge: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: borderRadius.full,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  levelLabel: {
    fontSize: 10,
    fontFamily: fontFamilies.bold,
    color: 'rgba(255,255,255,0.8)',
    letterSpacing: 1,
  },
  levelNumber: {
    fontSize: 14,
    fontFamily: fontFamilies.bold,
    color: '#fff',
  },
  multiplierBadge: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: borderRadius.full,
  },
  multiplierText: {
    fontSize: 13,
    fontFamily: fontFamilies.bold,
    color: '#FDE68A',
  },
  heroTitle: {
    fontSize: 26,
    fontFamily: fontFamilies.bold,
    color: '#fff',
    marginBottom: spacing.lg,
  },
  heroProgressSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  xpInfo: {
    alignItems: 'center',
  },
  xpTotal: {
    fontSize: 28,
    fontFamily: fontFamilies.bold,
    color: '#fff',
    ...tabularNums,
  },
  xpLabel: {
    fontSize: 11,
    fontFamily: fontFamilies.regular,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 2,
  },
  progressBarContainer: {
    flex: 1,
  },
  progressBar: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#fff',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: 'rgba(255,255,255,0.8)',
    marginTop: spacing.xs,
    ...tabularNums,
  },

  // Progress Section
  progressSection: {
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm + 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
  },
  progressStats: {
    backgroundColor: colors.accent.soft,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
  },
  progressStatsText: {
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    color: colors.accent.primary,
  },
  dailyProgressCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg.card,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.surface.border,
    gap: spacing.lg,
    ...shadows.card,
  },
  ringValue: {
    fontSize: 22,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    ...tabularNums,
  },
  ringLabel: {
    fontSize: 11,
    fontFamily: fontFamilies.regular,
    color: colors.text.muted,
    marginTop: 2,
  },
  dailyProgressInfo: {
    flex: 1,
  },
  dailyProgressTitle: {
    fontSize: 20,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    marginBottom: 4,
  },
  dailyProgressSubtitle: {
    fontSize: 14,
    fontFamily: fontFamilies.regular,
    color: colors.text.secondary,
  },

  // Stats Grid
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.bg.card,
    borderRadius: borderRadius.xl,
    padding: spacing.md + 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.surface.border,
    ...shadows.card,
  },
  statIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  statValue: {
    fontSize: 24,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    ...tabularNums,
  },
  statLabel: {
    fontSize: 13,
    fontFamily: fontFamilies.regular,
    color: colors.text.secondary,
    marginTop: 2,
  },

  // Section
  section: {
    marginBottom: spacing.lg,
  },
  seeAllText: {
    fontSize: 14,
    fontFamily: fontFamilies.semiBold,
    color: colors.accent.primary,
  },

  // Tasks
  tasksList: {
    gap: spacing.sm,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg.card,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.surface.border,
    ...shadows.soft,
  },
  taskPriorityIndicator: {
    width: 4,
    height: 40,
    borderRadius: 2,
    marginRight: spacing.sm + 2,
  },
  taskCheckbox: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: colors.bg.elevated,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  taskContent: {
    flex: 1,
  },
  taskTitle: {
    fontSize: 15,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.primary,
  },
  taskCategory: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: colors.text.muted,
    marginTop: 2,
  },
  taskXpBadge: {
    backgroundColor: colors.accent.warningSoft,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: borderRadius.md,
  },
  taskXpText: {
    fontSize: 13,
    fontFamily: fontFamilies.bold,
    color: colors.accent.warning,
  },

  // Habits
  habitsScroll: {
    paddingBottom: spacing.xs,
    gap: spacing.sm,
  },
  habitCard: {
    width: 100,
    backgroundColor: colors.bg.card,
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.surface.border,
    marginRight: spacing.sm,
    ...shadows.soft,
  },
  habitCardCompleted: {
    borderColor: colors.accent.success,
    backgroundColor: `${colors.accent.success}10`,
  },
  habitIcon: {
    fontSize: 28,
    marginBottom: spacing.xs,
  },
  habitTitle: {
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.primary,
    textAlign: 'center',
  },
  habitStreakBadge: {
    marginTop: spacing.xs,
  },
  habitStreakText: {
    fontSize: 11,
    fontFamily: fontFamilies.regular,
    color: colors.text.muted,
  },

  bottomSpacing: {
    height: spacing.xxl,
  },
} satisfies ThemedStyleSheet));
