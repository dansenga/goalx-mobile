import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React from 'react';
import { StyleProp, View, Text, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, borderRadius, spring, duration, getColorScheme } from '../../theme';
import { Feather } from '@expo/vector-icons';

export interface BadgeProps {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  size?: 'sm' | 'md' | 'lg';
  style?: StyleProp<ViewStyle>;
}

export const Badge: React.FC<BadgeProps> = ({
  icon,
  unlockedAt,
  size = 'md',
  style,
}) => {
  const scale = useSharedValue(0.85);
  const shimmer = useSharedValue(0);
  const isUnlocked = !!unlockedAt;
  const isDark = getColorScheme() === 'dark';

  React.useEffect(() => {
    scale.value = withSpring(1, spring.bouncy);

    if (isUnlocked) {
      shimmer.value = withRepeat(
        withSequence(
          withTiming(1, { duration: duration.slow * 2 }),
          withTiming(0, { duration: duration.slow * 3 })
        ),
        -1,
        false
      );
    }
  }, [isUnlocked]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const shimmerStyle = useAnimatedStyle(() => ({
    opacity: shimmer.value * 0.3,
  }));

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return { container: 52, icon: 24 };
      case 'lg':
        return { container: 88, icon: 40 };
      case 'md':
      default:
        return { container: 68, icon: 30 };
    }
  };

  const sizeStyles = getSizeStyles();

  return (
    <Animated.View
      style={[
        styles.container,
        {
          width: sizeStyles.container,
          height: sizeStyles.container,
        },
        isUnlocked ? styles.unlocked : styles.locked,
        animatedStyle,
        style,
      ]}
    >
      {isUnlocked && (
        <Animated.View style={[styles.shimmerOverlay, shimmerStyle]}>
          <LinearGradient
            colors={['transparent', isDark ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.5)', 'transparent'] as any}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.shimmerGradient}
          />
        </Animated.View>
      )}
      <View style={styles.iconWrapper}>
        <Text style={{ fontSize: sizeStyles.icon }}>{icon}</Text>
      </View>
      {isUnlocked ? (
        <View style={[styles.checkMark, isDark ? null : styles.checkMarkLight]}>
          <Feather name="check" size={10} color="#fff" />
        </View>
      ) : (
        <View style={[styles.lockMark, isDark ? null : styles.lockMarkLight]}>
          <Feather name="lock" size={9} color={colors.text.muted} />
        </View>
      )}
    </Animated.View>
  );
};

const styles = createThemedStyles(() => ({
  container: {
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  shimmerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  shimmerGradient: {
    flex: 1,
  },
  unlocked: {
    backgroundColor: colors.accent.soft,
    borderWidth: 2,
    borderColor: colors.accent.primary,
  },
  locked: {
    backgroundColor: colors.bg.elevated,
    borderWidth: 1,
    borderColor: colors.surface.border,
    opacity: 0.6,
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkMark: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 18,
    height: 18,
    backgroundColor: colors.accent.success,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.bg.card,
  },
  checkMarkLight: {
    borderColor: '#FFFFFF',
  },
  lockMark: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 18,
    height: 18,
    backgroundColor: colors.bg.secondary,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.surface.borderStrong,
  },
  lockMarkLight: {
    backgroundColor: colors.bg.elevated,
  },
} satisfies ThemedStyleSheet));

export default Badge;
