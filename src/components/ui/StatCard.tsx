import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Card } from './Card';
import { colors, spacing, borderRadius } from '../../theme';
import { fontFamilies } from '../../theme/typography';

export interface StatCardProps {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  value: string | number;
  subtitle?: string;
  color?: string;
  style?: ViewStyle;
  onPress?: () => void;
}

export const StatCard: React.FC<StatCardProps> = ({
  icon,
  label,
  value,
  subtitle,
  color = colors.accent.primary,
  style,
  onPress,
}) => {
  return (
    <Card
      onPress={onPress}
      variant="default"
      style={[styles.container, style]}
      contentStyle={styles.content}
    >
      <View style={[styles.iconWrapper, { backgroundColor: `${color}15` }]}>
        <Feather name={icon} size={20} color={color} />
      </View>
      <Text style={styles.value} numberOfLines={1}>
        {value}
      </Text>
      <Text style={styles.label} numberOfLines={1}>
        {label}
      </Text>
      {subtitle && (
        <Text style={styles.subtitle} numberOfLines={1}>
          {subtitle}
        </Text>
      )}
    </Card>
  );
};

const styles = createThemedStyles(() => ({
  container: {
    flex: 1,
    minWidth: 140,
  },
  content: {
    padding: spacing.md,
  },
  iconWrapper: {
    width: 40,
    height: 40,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  value: {
    fontSize: 24,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    marginBottom: 2,
  },
  label: {
    fontSize: 12,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.secondary,
  },
  subtitle: {
    fontSize: 11,
    fontFamily: fontFamilies.regular,
    color: colors.text.muted,
    marginTop: 2,
  },
} satisfies ThemedStyleSheet));

export default StatCard;
