import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React, { useEffect } from 'react';
import { Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Feather } from '@expo/vector-icons';
import { colors, spacing, borderRadius, shadows } from '../../theme';
import { fontFamilies, tabularNums } from '../../theme/typography';
import { useAppStore } from '../../store/useAppStore';

export const FloatingXP: React.FC = () => {
  const showXPGain = useAppStore((s) => s.showXPGain);
  const dismissXPGain = useAppStore((s) => s.dismissXPGain);

  const opacity = useSharedValue(0);
  const translateY = useSharedValue(18);
  const scale = useSharedValue(0.85);

  useEffect(() => {
    if (showXPGain) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});

      opacity.value = 0;
      translateY.value = 18;
      scale.value = 0.85;

      opacity.value = withTiming(1, { duration: 180 });
      translateY.value = withSpring(0, { damping: 16, stiffness: 220 });
      scale.value = withSpring(1, { damping: 14, stiffness: 200 });

      const timer = setTimeout(() => {
        opacity.value = withTiming(0, { duration: 260 });
        translateY.value = withTiming(-18, { duration: 260 });
        scale.value = withTiming(0.88, { duration: 260 }, (finished) => {
          if (finished) {
            runOnJS(dismissXPGain)();
          }
        });
      }, 1900);

      return () => clearTimeout(timer);
    }
  }, [showXPGain]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }, { scale: scale.value }],
  }));

  if (!showXPGain) return null;

  return (
    <Animated.View pointerEvents="none" style={[styles.container, animatedStyle]}>
      <View style={styles.zapBadge}>
        <Feather name="zap" size={16} color={colors.accent.warning} />
      </View>
      <View style={styles.copy}>
        <Text style={styles.xpText}>+{showXPGain.amount} XP</Text>
        {showXPGain.source ? (
          <Text style={styles.sourceText}>{showXPGain.source}</Text>
        ) : null}
      </View>
    </Animated.View>
  );
};

const styles = createThemedStyles(() => ({
  container: {
    position: 'absolute',
    top: 64,
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm + 2,
    backgroundColor: colors.bg.elevated,
    paddingHorizontal: spacing.md + 2,
    paddingVertical: spacing.sm + 2,
    borderRadius: borderRadius.full,
    borderWidth: 1.5,
    borderColor: colors.accent.primary,
    zIndex: 9980,
    ...shadows.elevated,
  },
  zapBadge: {
    width: 30,
    height: 30,
    borderRadius: borderRadius.full,
    backgroundColor: colors.accent.warningSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  copy: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 6,
  },
  xpText: {
    fontSize: 17,
    fontFamily: fontFamilies.bold,
    color: colors.accent.primary,
    ...tabularNums,
  },
  sourceText: {
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
    textTransform: 'capitalize',
  },
} satisfies ThemedStyleSheet));

export default FloatingXP;
