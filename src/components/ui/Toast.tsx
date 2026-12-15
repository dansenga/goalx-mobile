import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  FadeInUp,
  FadeOutDown,
} from 'react-native-reanimated';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { colors, spacing, borderRadius, shadows, spring, duration } from '../../theme';
import { fontFamilies } from '../../theme/typography';

export type ToastType = 'success' | 'error' | 'warning' | 'info' | 'xp';

export interface ToastProps {
  visible: boolean;
  message: string;
  type?: ToastType;
  duration?: number;
  xpAmount?: number;
  onDismiss: () => void;
}

export const Toast: React.FC<ToastProps> = ({
  visible,
  message,
  type = 'info',
  duration: toastDuration = 3000,
  xpAmount,
  onDismiss,
}) => {
  const progress = useSharedValue(1);

  useEffect(() => {
    if (visible) {
      progress.value = withTiming(0, { duration: toastDuration });

      const timer = setTimeout(() => {
        onDismiss();
      }, toastDuration);

      return () => clearTimeout(timer);
    }
  }, [visible, toastDuration]);

  const getIcon = (): keyof typeof Feather.glyphMap => {
    switch (type) {
      case 'success':
        return 'check-circle';
      case 'error':
        return 'x-circle';
      case 'warning':
        return 'alert-triangle';
      case 'xp':
        return 'zap';
      case 'info':
      default:
        return 'info';
    }
  };

  const getColor = (): string => {
    switch (type) {
      case 'success':
        return colors.accent.success;
      case 'error':
        return colors.accent.danger;
      case 'warning':
        return colors.accent.warning;
      case 'xp':
        return colors.accent.primary;
      case 'info':
      default:
        return colors.accent.info;
    }
  };

  const iconColor = getColor();

  if (!visible) return null;

  return (
    <Animated.View
      entering={FadeInUp.duration(duration.entrance).springify()}
      exiting={FadeOutDown.duration(duration.exit)}
      style={[styles.container, { borderLeftColor: iconColor }]}
    >
      <View style={[styles.iconContainer, { backgroundColor: `${iconColor}20` }]}>
        <Feather name={getIcon()} size={20} color={iconColor} />
      </View>

      <View style={styles.content}>
        <Text style={styles.message}>{message}</Text>
        {type === 'xp' && xpAmount && (
          <Text style={[styles.xpText, { color: iconColor }]}>+{xpAmount} XP</Text>
        )}
      </View>

      <Pressable
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          onDismiss();
        }}
        style={styles.closeButton}
      >
        <Feather name="x" size={16} color={colors.text.muted} />
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 60,
    left: spacing.md,
    right: spacing.md,
    backgroundColor: colors.bg.card,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: colors.surface.border,
    borderLeftWidth: 4,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    ...shadows.elevated,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  content: {
    flex: 1,
  },
  message: {
    fontSize: 14,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.primary,
  },
  xpText: {
    fontSize: 18,
    fontFamily: fontFamilies.bold,
    marginTop: 2,
  },
  closeButton: {
    padding: spacing.xs,
    marginLeft: spacing.sm,
  },
});

export default Toast;
