import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React from 'react';
import {
  Pressable,
  StyleProp,
  View,
  ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { borderRadius, colors, shadows } from '../../theme';

export type CardVariant = 'default' | 'elevated' | 'glass' | 'tinted' | 'outlined';

export interface CardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  tintColor?: string;
  onPress?: () => void;
  haptic?: boolean;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
  activeScale?: number;
  accessibilityLabel?: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  tintColor,
  onPress,
  haptic = false,
  style,
  contentStyle,
  activeScale = 0.985,
  accessibilityLabel,
}) => {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const getVariantStyle = (): StyleProp<ViewStyle> => {
    switch (variant) {
      case 'elevated':
        return styles.elevated;
      case 'glass':
        return styles.glass;
      case 'tinted':
        return [
          styles.tinted,
          tintColor
            ? {
                backgroundColor: `${tintColor}14`,
                borderColor: `${tintColor}33`,
              }
            : undefined,
        ];
      case 'outlined':
        return styles.outlined;
      case 'default':
      default:
        return styles.default;
    }
  };

  if (onPress) {
    return (
      <AnimatedPressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        onPress={() => {
          if (haptic) {
            Haptics.selectionAsync().catch(() => {});
          }
          onPress();
        }}
        onPressIn={() => {
          scale.value = withSpring(activeScale, { damping: 18, stiffness: 320 });
        }}
        onPressOut={() => {
          scale.value = withSpring(1, { damping: 18, stiffness: 320 });
        }}
        style={[styles.base, getVariantStyle(), animatedStyle, style]}
      >
        <View style={[styles.innerContent, contentStyle]}>{children}</View>
      </AnimatedPressable>
    );
  }

  return (
    <View style={[styles.base, getVariantStyle(), style]}>
      <View style={[styles.innerContent, contentStyle]}>{children}</View>
    </View>
  );
};

const styles = createThemedStyles(() => ({
  base: {
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  innerContent: {
    padding: 16,
  },
  default: {
    backgroundColor: colors.bg.card,
    borderWidth: 1,
    borderColor: colors.surface.border,
    ...shadows.card,
  },
  elevated: {
    backgroundColor: colors.bg.elevated,
    borderWidth: 1,
    borderColor: colors.accent.soft,
    ...shadows.elevated,
  },
  glass: {
    backgroundColor: colors.surface.glass,
    borderWidth: 1,
    borderColor: colors.surface.glassBorder,
    ...shadows.card,
  },
  tinted: {
    backgroundColor: colors.accent.soft,
    borderWidth: 1,
    borderColor: colors.surface.borderStrong,
  },
  outlined: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.surface.borderStrong,
  },
} satisfies ThemedStyleSheet));

export default Card;
