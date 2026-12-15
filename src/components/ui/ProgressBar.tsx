import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React from 'react';
import { StyleProp, View, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { colors, borderRadius } from '../../theme';

export interface ProgressBarProps {
  progress: number; // 0-100
  color?: string;
  backgroundColor?: string;
  height?: number;
  style?: StyleProp<ViewStyle>;
  animated?: boolean;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  color,
  backgroundColor,
  height = 8,
  style,
  animated = true,
}) => {
  const clampedProgress = Math.max(0, Math.min(100, Number.isFinite(progress) ? progress : 0));
  const animatedWidth = useSharedValue(clampedProgress);

  React.useEffect(() => {
    if (animated) {
      animatedWidth.value = withSpring(clampedProgress, {
        damping: 22,
        stiffness: 130,
      });
    } else {
      animatedWidth.value = clampedProgress;
    }
  }, [clampedProgress, animated]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${animatedWidth.value}%`,
  }));

  const fillColor = color ?? colors.accent.primary;
  const trackColor = backgroundColor ?? colors.bg.input;

  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(clampedProgress) }}
      style={[styles.container, { height, backgroundColor: trackColor }, style]}
    >
      <Animated.View
        style={[
          styles.fill,
          { backgroundColor: fillColor },
          animated ? animatedStyle : { width: `${clampedProgress}%` },
        ]}
      />
    </View>
  );
};

const styles = createThemedStyles(() => ({
  container: {
    borderRadius: borderRadius.full,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: borderRadius.full,
  },
} satisfies ThemedStyleSheet));

export default ProgressBar;
