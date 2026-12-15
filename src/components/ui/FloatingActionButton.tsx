import React from 'react';
import { Pressable, StyleSheet, ViewStyle, StatusBar } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { Feather } from '@expo/vector-icons';
import { colors, shadows, spring, duration, borderRadius } from '../../theme';

export interface FloatingActionButtonProps {
  icon: keyof typeof Feather.glyphMap;
  onPress: () => void;
  size?: 'sm' | 'md' | 'lg';
  color?: 'primary' | 'success' | 'warning' | 'danger';
  style?: ViewStyle;
  badge?: number;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const FloatingActionButton: React.FC<FloatingActionButtonProps> = ({
  icon,
  onPress,
  size = 'md',
  color = 'primary',
  style,
  badge,
}) => {
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    // Pop animation
    scale.value = withSequence(
      withSpring(0.9, spring.snappy),
      withSpring(1.1, spring.bouncy),
      withSpring(1, spring.gentle)
    );

    // Slight rotation
    rotation.value = withSequence(
      withTiming(10, { duration: duration.fast }),
      withTiming(0, { duration: duration.fast })
    );

    onPress();
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: scale.value },
      { rotate: `${rotation.value}deg` },
    ],
  }));

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return { container: 44, icon: 18 };
      case 'lg':
        return { container: 60, icon: 26 };
      case 'md':
      default:
        return { container: 52, icon: 22 };
    }
  };

  const getColorGradient = (): readonly [string, string] => {
    switch (color) {
      case 'success':
        return colors.gradient.success as readonly [string, string];
      case 'warning':
        return colors.gradient.fire as readonly [string, string];
      case 'danger':
        return [colors.accent.danger, colors.accent.danger] as const;
      case 'primary':
      default:
        return colors.gradient.primary as readonly [string, string];
    }
  };

  const sizeStyles = getSizeStyles();
  const gradientColors = getColorGradient();

  return (
    <AnimatedPressable
      onPress={handlePress}
      style={[
        styles.container,
        {
          width: sizeStyles.container,
          height: sizeStyles.container,
          borderRadius: sizeStyles.container / 2,
        },
        animatedStyle,
        style,
      ]}
    >
      <LinearGradient
        colors={gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[
          styles.gradient,
          {
            borderRadius: sizeStyles.container / 2,
          },
        ]}
      >
        <Feather name={icon} size={sizeStyles.icon} color="#fff" />
      </LinearGradient>

      {badge !== undefined && badge > 0 && (
        <Animated.View style={styles.badge}>
          <Animated.Text style={styles.badgeText}>
            {badge > 99 ? '99+' : badge}
          </Animated.Text>
        </Animated.View>
      )}
    </AnimatedPressable>
  );
};

const styles = StyleSheet.create({
  container: {
    ...shadows.elevated,
    overflow: 'visible',
  },
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.accent.danger,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
    borderWidth: 2,
    borderColor: colors.bg.primary,
  },
  badgeText: {
    color: '#fff',
    fontSize: 11,
    fontWeight: '700',
  },
});

export default FloatingActionButton;
