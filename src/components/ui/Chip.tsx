import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React from 'react';
import { Pressable, StyleProp, Text, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { colors, borderRadius, spring } from '../../theme';
import { fontFamilies } from '../../theme/typography';

export interface ChipProps {
  label: string;
  selected?: boolean;
  color?: string;
  icon?: keyof typeof Feather.glyphMap;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const Chip: React.FC<ChipProps> = ({
  label,
  selected = false,
  color,
  icon,
  onPress,
  style,
}) => {
  const activeColor = color ?? colors.accent.primary;
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96, spring.snappy);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, spring.bouncy);
  };

  return (
    <AnimatedPressable
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityState={onPress ? { selected } : undefined}
      onPress={() => {
        if (onPress) {
          Haptics.selectionAsync().catch(() => {});
          onPress();
        }
      }}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.chip,
        selected && {
          backgroundColor: `${activeColor}1E`,
          borderColor: activeColor,
        },
        animatedStyle,
        style,
      ]}
    >
      {icon ? (
        <Feather
          name={icon}
          size={13}
          color={selected ? activeColor : colors.text.muted}
        />
      ) : null}
      <Text
        style={[
          styles.label,
          selected && { color: activeColor, fontFamily: fontFamilies.bold },
        ]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </AnimatedPressable>
  );
};

const styles = createThemedStyles(() => ({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: borderRadius.full,
    backgroundColor: colors.bg.elevated,
    borderWidth: 1,
    borderColor: colors.surface.border,
  },
  label: {
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
  },
} satisfies ThemedStyleSheet));

export default Chip;
