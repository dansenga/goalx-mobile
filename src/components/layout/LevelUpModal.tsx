import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React, { useEffect } from 'react';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../../theme';
import { fontFamilies, tabularNums, typography } from '../../theme/typography';
import { useAppStore } from '../../store/useAppStore';
import { useTranslation } from '../../i18n';

export const LevelUpModal: React.FC = () => {
  const { t } = useTranslation();
  const levelUpInfo = useAppStore((s) => s.levelUpInfo);
  const dismissLevelUp = useAppStore((s) => s.dismissLevelUp);

  const scale = useSharedValue(0.8);
  const opacity = useSharedValue(0);
  const rotate = useSharedValue(0);
  const pulse = useSharedValue(1);

  useEffect(() => {
    if (levelUpInfo) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      const secondHaptic = setTimeout(() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
      }, 180);

      opacity.value = withTiming(1, { duration: 240 });
      scale.value = withSpring(1, { damping: 13, stiffness: 150 });
      rotate.value = withRepeat(withTiming(360, { duration: 7000 }), -1, false);
      pulse.value = withRepeat(
        withSequence(
          withTiming(1.07, { duration: 900 }),
          withTiming(1, { duration: 900 })
        ),
        -1,
        true
      );

      const timer = setTimeout(() => {
        handleDismiss();
      }, 4500);

      return () => {
        clearTimeout(secondHaptic);
        clearTimeout(timer);
      };
    }
  }, [levelUpInfo]);

  const handleDismiss = () => {
    opacity.value = withTiming(0, { duration: 200 });
    scale.value = withTiming(0.86, { duration: 200 });
    setTimeout(() => dismissLevelUp(), 200);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  const orbitStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotate.value}deg` }, { scale: pulse.value }],
  }));

  if (!levelUpInfo) return null;

  return (
    <Pressable onPress={handleDismiss} style={styles.overlay}>
      <Animated.View style={[styles.container, animatedStyle]}>
        <View style={styles.iconWrapper}>
          <Animated.View style={[styles.orbitRing, orbitStyle]}>
            <View style={styles.orbitStar}>
              <Feather name="star" size={16} color={colors.accent.warning} />
            </View>
          </Animated.View>
          <LinearGradient
            colors={colors.gradient.primary as [string, string]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.levelCircle}
          >
            <Text style={styles.levelNumber}>{levelUpInfo.newLevel}</Text>
          </LinearGradient>
        </View>

        <Text style={styles.eyebrow}>{t('NEW MILESTONE')}</Text>
        <Text style={styles.title}>{t('Level Up!')}</Text>
        <Text style={styles.subtitle}>{t(levelUpInfo.title)}</Text>

        <View style={styles.progressWrapper}>
          <Text style={styles.progressText}>
            {t('Level')} {levelUpInfo.previousLevel} → {t('Level')} {levelUpInfo.newLevel}
          </Text>
        </View>

        <Pressable onPress={handleDismiss} style={styles.continueButton}>
          <Text style={styles.continueText}>{t('Continue')}</Text>
        </Pressable>
      </Animated.View>
    </Pressable>
  );
};

const styles = createThemedStyles(() => ({
  overlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: colors.bg.overlay,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    zIndex: 9999,
  },
  container: {
    backgroundColor: colors.bg.card,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.accent.primary,
    width: '100%',
    maxWidth: 320,
    ...shadows.floating,
  },
  iconWrapper: {
    width: 112,
    height: 112,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  orbitRing: {
    position: 'absolute',
    width: 108,
    height: 108,
    borderRadius: 54,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: colors.accent.secondary,
  },
  orbitStar: {
    position: 'absolute',
    top: -10,
    alignSelf: 'center',
    backgroundColor: colors.bg.card,
    borderRadius: borderRadius.full,
    padding: 3,
  },
  levelCircle: {
    width: 82,
    height: 82,
    borderRadius: 41,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: 'rgba(255,255,255,0.28)',
    ...shadows.elevated,
  },
  levelNumber: {
    fontSize: 34,
    fontFamily: fontFamilies.bold,
    color: '#fff',
    ...tabularNums,
  },
  eyebrow: {
    ...typography.overline,
    color: colors.accent.warning,
    marginBottom: 4,
  },
  title: {
    ...typography.headline,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    ...typography.subtitle,
    color: colors.accent.primary,
    marginBottom: spacing.md,
  },
  progressWrapper: {
    backgroundColor: colors.bg.elevated,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.surface.border,
  },
  progressText: {
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
    ...tabularNums,
  },
  continueButton: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm + 3,
    borderRadius: borderRadius.full,
    backgroundColor: colors.accent.primary,
  },
  continueText: {
    fontSize: 14,
    fontFamily: fontFamilies.bold,
    color: '#fff',
  },
} satisfies ThemedStyleSheet));

export default LevelUpModal;
