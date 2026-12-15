import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React from 'react';
import { View, Text, Pressable, StyleProp, ViewStyle } from 'react-native';
import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { colors, spacing, borderRadius, shadows } from '../../theme';
import { typography } from '../../theme/typography';

export interface ScreenHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  rightIcon?: keyof typeof Feather.glyphMap;
  onRightPress?: () => void;
  rightAccessibilityLabel?: string;
  addLabel?: string;
  onAddPress?: () => void;
  rightElement?: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  rightIcon,
  onRightPress,
  rightAccessibilityLabel,
  addLabel,
  onAddPress,
  rightElement,
  style,
}) => {
  return (
    <View style={[styles.container, style]}>
      <View style={styles.copy}>
        {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>

      {rightElement ? (
        rightElement
      ) : onAddPress ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={addLabel || title}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(() => {});
            onAddPress();
          }}
          style={({ pressed }) => [
            addLabel ? styles.addPill : styles.addCircle,
            pressed && styles.pressed,
          ]}
          hitSlop={8}
        >
          <Feather name="plus" size={18} color="#fff" />
          {addLabel ? <Text style={styles.addLabel}>{addLabel}</Text> : null}
        </Pressable>
      ) : rightIcon ? (
        onRightPress ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={rightAccessibilityLabel || title}
            onPress={onRightPress}
            style={({ pressed }) => [styles.iconBadge, pressed && styles.pressed]}
            hitSlop={8}
          >
            <Feather name={rightIcon} size={19} color={colors.accent.primary} />
          </Pressable>
        ) : (
          <View style={styles.iconBadge}>
            <Feather name={rightIcon} size={19} color={colors.accent.primary} />
          </View>
        )
      ) : null}
    </View>
  );
};

const styles = createThemedStyles(() => ({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
    marginBottom: spacing.md,
  },
  copy: {
    flex: 1,
  },
  eyebrow: {
    ...typography.overline,
    color: colors.accent.primary,
    marginBottom: 4,
  },
  title: {
    ...typography.headline,
    color: colors.text.primary,
  },
  subtitle: {
    ...typography.caption,
    color: colors.text.muted,
    marginTop: 3,
  },
  iconBadge: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.md,
    backgroundColor: colors.accent.soft,
    borderWidth: 1,
    borderColor: colors.surface.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addCircle: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.full,
    backgroundColor: colors.accent.primary,
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.elevated,
  },
  addPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    height: 40,
    borderRadius: borderRadius.full,
    backgroundColor: colors.accent.primary,
    ...shadows.soft,
  },
  addLabel: {
    ...typography.label,
    color: '#fff',
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.96 }],
  },
} satisfies ThemedStyleSheet));

export default ScreenHeader;
