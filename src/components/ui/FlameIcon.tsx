import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
  withSpring,
} from 'react-native-reanimated';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, spring, duration } from '../../theme';

export interface FlameIconProps {
  size?: number;
  streak?: number;
  isAnimated?: boolean;
  style?: StyleProp<ViewStyle>;
}

export const FlameIcon: React.FC<FlameIconProps> = ({
  size = 24,
  streak = 0,
  isAnimated = true,
  style,
}) => {
  const scale = useSharedValue(1);
  const glow = useSharedValue(0);

  React.useEffect(() => {
    if (isAnimated && streak > 0) {
      // Pulse animation
      scale.value = withRepeat(
        withSequence(
          withSpring(1.15, spring.bouncy),
          withSpring(1, spring.gentle)
        ),
        -1,
        true
      );

      // Glow pulse
      glow.value = withRepeat(
        withSequence(
          withTiming(1, { duration: duration.slow }),
          withTiming(0.5, { duration: duration.slow })
        ),
        -1,
        true
      );
    } else {
      scale.value = withSpring(1, spring.gentle);
      glow.value = 0;
    }
  }, [isAnimated, streak]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: glow.value,
    transform: [{ scale: 1.2 + glow.value * 0.3 }],
  }));

  const isActive = streak > 0;

  return (
    <Animated.View style={[styles.container, animatedStyle, style]}>
      {isActive && (
        <Animated.View style={[styles.glowEffect, glowStyle]}>
          <LinearGradient
            colors={['rgba(251, 146, 60, 0.4)', 'transparent'] as any}
            style={styles.glowGradient}
          />
        </Animated.View>
      )}
      <LinearGradient
        colors={isActive ? (colors.gradient.fire as [string, string]) : [colors.bg.elevated, colors.bg.elevated]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={styles.gradient}
      >
        <MaterialCommunityIcons name="fire" size={size} color={isActive ? '#fff' : colors.text.muted} />
      </LinearGradient>
    </Animated.View>
  );
};

const styles = createThemedStyles(() => ({
  container: {
    borderRadius: 999,
    overflow: 'visible',
    position: 'relative',
  },
  glowEffect: {
    position: 'absolute',
    top: -8,
    left: -8,
    right: -8,
    bottom: -8,
    borderRadius: 999,
  },
  glowGradient: {
    flex: 1,
    borderRadius: 999,
  },
  gradient: {
    padding: 5,
    borderRadius: 999,
    overflow: 'hidden',
  },
} satisfies ThemedStyleSheet));

export default FlameIcon;
