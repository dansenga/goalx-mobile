import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import { Dimensions } from 'react-native';
import { colors, borderRadius, shadows, spacing } from '../../theme';
import { fontFamilies } from '../../theme/typography';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export const styles = createThemedStyles(() => ({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  backgroundGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: SCREEN_HEIGHT * 0.5,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  logoWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logoIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoEmoji: {
    fontSize: 18,
  },
  logoName: {
    fontSize: 20,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
  },
  skipBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: borderRadius.full,
    backgroundColor: colors.bg.card,
    borderWidth: 1,
    borderColor: colors.surface.border,
  },
  skipBtnText: {
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
  },

  // Slides
  slidesContainer: {
    flex: 1,
  },
  slide: {
    width: SCREEN_WIDTH,
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
  },
  illustrationWrap: {
    marginBottom: spacing.xxl,
  },
  illustrationGradient: {
    width: 160,
    height: 160,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.elevated,
  },
  illustrationIcon: {
    fontSize: 72,
  },
  slideContent: {
    alignItems: 'center',
    maxWidth: 320,
  },
  slideTitle: {
    fontSize: 28,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  slideSubtitle: {
    fontSize: 16,
    fontFamily: fontFamilies.regular,
    color: colors.text.secondary,
    textAlign: 'center',
    lineHeight: 24,
  },

  // Bottom
  bottomSection: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl + spacing.sm,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginBottom: spacing.lg,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.surface.border,
  },
  dotActive: {
    width: 28,
    backgroundColor: colors.accent.primary,
  },
  navButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  backBtn: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: colors.bg.card,
    borderWidth: 1,
    borderColor: colors.surface.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextBtn: {
    flex: 1,
  },
  nextBtnGradient: {
    height: 56,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...shadows.elevated,
  },
  nextBtnText: {
    fontSize: 16,
    fontFamily: fontFamilies.bold,
    color: '#fff',
  },

  // Auth
  authKeyboardView: {
    flex: 1,
  },
  authScrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  authHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  backToSlidesBtn: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: colors.bg.card,
    borderWidth: 1,
    borderColor: colors.surface.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  authLogoWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  authLogoIcon: {
    width: 32,
    height: 32,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
  },
  authLogoEmoji: {
    fontSize: 16,
  },
  authLogoText: {
    fontSize: 18,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
  },
  secureBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: borderRadius.full,
    backgroundColor: colors.accent.successSoft,
  },
  secureText: {
    fontSize: 10,
    fontFamily: fontFamilies.semiBold,
    color: colors.accent.success,
  },
  authWelcome: {
    marginBottom: spacing.lg,
  },
  authTitle: {
    fontSize: 26,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  authSubtitle: {
    fontSize: 15,
    fontFamily: fontFamilies.regular,
    color: colors.text.secondary,
  },

  // Mode Toggle
  modeToggle: {
    flexDirection: 'row',
    backgroundColor: colors.bg.card,
    borderRadius: borderRadius.lg,
    padding: 4,
    marginBottom: spacing.lg,
  },
  modeBtn: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: borderRadius.md,
  },
  modeBtnActive: {
    backgroundColor: colors.accent.primary,
  },
  modeBtnText: {
    fontSize: 14,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
  },
  modeBtnTextActive: {
    color: '#fff',
  },

  // Social
  socialButtons: {
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  socialBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    height: 50,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.bg.card,
    borderWidth: 1,
    borderColor: colors.surface.border,
  },
  githubBtn: {
    backgroundColor: colors.bg.elevated,
  },
  socialBtnLoading: {
    opacity: 0.7,
  },
  googleIcon: {
    fontSize: 18,
    fontFamily: fontFamilies.bold,
    color: '#4285F4',
  },
  socialBtnText: {
    fontSize: 14,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.primary,
  },
  socialBtnLoadingText: {
    fontSize: 16,
    color: colors.text.muted,
  },

  // Divider
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.surface.border,
  },
  dividerText: {
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.muted,
    marginHorizontal: spacing.md,
    textTransform: 'uppercase',
  },

  // Form
  form: {
    gap: spacing.sm,
  },
  inputGroup: {
    marginBottom: spacing.xs,
  },
  inputLabel: {
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
    marginBottom: 6,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg.card,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.surface.border,
    paddingHorizontal: spacing.md,
    height: 50,
    gap: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: fontFamilies.regular,
    color: colors.text.primary,
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    paddingVertical: spacing.xs,
  },
  forgotBtnText: {
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    color: colors.accent.primary,
  },
  errorBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.accent.dangerSoft,
    borderWidth: 1,
    borderColor: colors.accent.danger,
    marginTop: spacing.xs,
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    fontFamily: fontFamilies.regular,
    color: colors.accent.danger,
  },
  submitBtn: {
    marginTop: spacing.md,
  },
  submitBtnGradient: {
    height: 54,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    ...shadows.elevated,
  },
  submitBtnText: {
    fontSize: 16,
    fontFamily: fontFamilies.bold,
    color: '#fff',
  },
  testModeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: spacing.md,
    marginTop: spacing.md,
  },
  testModeText: {
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    color: colors.accent.secondary,
  },
  legalText: {
    fontSize: 11,
    fontFamily: fontFamilies.regular,
    color: colors.text.muted,
    textAlign: 'center',
    marginTop: spacing.xl,
    lineHeight: 16,
  },
} satisfies ThemedStyleSheet));
