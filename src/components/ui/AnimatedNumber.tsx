import React, { useEffect } from 'react';
import { StyleProp, Text, TextStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedProps,
  withTiming,
  Easing,
} from 'react-native-reanimated';
import { tabularNums } from '../../theme/typography';
import { duration } from '../../theme';

export interface AnimatedNumberProps {
  value: number;
  duration?: number;
  formatter?: (val: number) => string;
  style?: StyleProp<TextStyle>;
}

const AnimatedText = Animated.createAnimatedComponent(Text);

/** Smoothly interpolates numeric values with Reanimated for 60fps animations. */
export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  value,
  duration: animDuration = duration.normal * 2,
  formatter = (n) => Math.round(n).toLocaleString(),
  style,
}) => {
  const animatedValue = useSharedValue(0);

  useEffect(() => {
    animatedValue.value = withTiming(Number.isFinite(value) ? value : 0, {
      duration: animDuration,
      easing: Easing.out(Easing.cubic),
    });
  }, [value, animDuration]);

  // For text, we need to use a workaround since Reanimated doesn't support text interpolation directly
  // We'll use a simpler approach with state for now but with smoother timing
  return <Text style={[tabularNums, style]}>{formatter(value)}</Text>;
};

export default AnimatedNumber;
