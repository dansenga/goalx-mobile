import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React, { useState, useEffect } from 'react';
import {
  TextInput as RNTextInput,
  View,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TextInputProps as RNTextInputProps,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  FadeIn,
} from 'react-native-reanimated';
import { colors, spacing, borderRadius, spring, duration } from '../../theme';
import { fontFamilies } from '../../theme/typography';

export interface InputProps extends RNTextInputProps {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  leftIcon,
  rightIcon,
  containerStyle,
  inputStyle,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const focusScale = useSharedValue(1);
  const borderColor = useSharedValue(0);

  useEffect(() => {
    if (isFocused) {
      focusScale.value = withSpring(1.01, spring.soft);
      borderColor.value = withSpring(1, spring.snappy);
    } else {
      focusScale.value = withSpring(1, spring.soft);
      borderColor.value = withSpring(0, spring.snappy);
    }
  }, [isFocused]);

  const animatedContainerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: focusScale.value }],
  }));

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <Animated.View
        style={[
          styles.inputWrapper,
          isFocused && styles.inputFocused,
          error && styles.inputError,
          animatedContainerStyle,
        ]}
      >
        {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
        <RNTextInput
          {...props}
          style={[
            styles.input,
            leftIcon ? styles.inputWithLeftIcon : undefined,
            rightIcon ? styles.inputWithRightIcon : undefined,
            inputStyle,
          ]}
          placeholderTextColor={colors.text.muted}
          onFocus={(event) => {
            setIsFocused(true);
            props.onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            props.onBlur?.(event);
          }}
        />
        {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
      </Animated.View>
      {error && (
        <Animated.Text
          style={styles.error}
          entering={FadeIn.duration(duration.fast)}
        >
          {error}
        </Animated.Text>
      )}
    </View>
  );
};

const styles = createThemedStyles(() => ({
  container: {
    marginBottom: spacing.md,
  },
  label: {
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
    marginBottom: spacing.sm,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg.input,
    borderWidth: 1,
    borderColor: colors.surface.border,
    borderRadius: borderRadius.md,
  },
  inputFocused: {
    borderColor: colors.accent.primary,
    borderWidth: 1.5,
  },
  inputError: {
    borderColor: colors.accent.danger,
  },
  input: {
    flex: 1,
    fontSize: 15,
    fontFamily: fontFamilies.regular,
    color: colors.text.primary,
    paddingVertical: spacing.sm + 2,
    paddingHorizontal: spacing.md,
  },
  inputWithLeftIcon: {
    paddingLeft: spacing.sm,
  },
  inputWithRightIcon: {
    paddingRight: spacing.sm,
  },
  iconLeft: {
    paddingLeft: spacing.md,
  },
  iconRight: {
    paddingRight: spacing.md,
  },
  error: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    color: colors.accent.danger,
    marginTop: spacing.xs,
  },
} satisfies ThemedStyleSheet));

export default Input;
