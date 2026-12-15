import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React, { useState } from 'react';
import { LayoutChangeEvent, Pressable, StyleProp, Text, View, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, withSpring } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { colors, borderRadius, shadows } from '../../theme';
import { fontFamilies, tabularNums } from '../../theme/typography';

export interface SegmentedOption<T extends string> {
  key: T;
  label: string;
  count?: number;
}

export interface SegmentedControlProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  style?: StyleProp<ViewStyle>;
}

const PADDING = 4;

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  style,
}: SegmentedControlProps<T>) {
  const [containerWidth, setContainerWidth] = useState(0);
  const activeIndex = Math.max(0, options.findIndex((o) => o.key === value));
  const segmentWidth = containerWidth > 0 ? (containerWidth - PADDING * 2) / Math.max(1, options.length) : 0;

  const indicatorStyle = useAnimatedStyle(() => {
    if (segmentWidth <= 0) {
      return { opacity: 0, width: 0, transform: [{ translateX: 0 }] };
    }
    return {
      opacity: 1,
      width: segmentWidth,
      transform: [
        {
          translateX: withSpring(activeIndex * segmentWidth, {
            damping: 20,
            stiffness: 240,
          }),
        },
      ],
    };
  }, [activeIndex, segmentWidth]);

  const handleLayout = (event: LayoutChangeEvent) => {
    setContainerWidth(event.nativeEvent.layout.width);
  };

  return (
    <View onLayout={handleLayout} style={[styles.container, style]}>
      <Animated.View style={[styles.indicator, indicatorStyle]} />
      {options.map((option) => {
        const selected = option.key === value;
        return (
          <Pressable
            key={option.key}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            onPress={() => {
              if (!selected) {
                Haptics.selectionAsync().catch(() => {});
                onChange(option.key);
              }
            }}
            style={styles.segment}
          >
            <Text style={[styles.label, selected && styles.labelSelected]} numberOfLines={1}>
              {option.label}
            </Text>
            {typeof option.count === 'number' ? (
              <View style={[styles.countPill, selected && styles.countPillSelected]}>
                <Text style={[styles.countText, selected && styles.countTextSelected]}>
                  {option.count}
                </Text>
              </View>
            ) : null}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = createThemedStyles(() => ({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.bg.elevated,
    borderRadius: borderRadius.md,
    padding: PADDING,
    borderWidth: 1,
    borderColor: colors.surface.border,
    position: 'relative',
  },
  indicator: {
    position: 'absolute',
    top: PADDING,
    bottom: PADDING,
    left: PADDING,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.bg.card,
    borderWidth: 1,
    borderColor: colors.surface.borderStrong,
    ...shadows.soft,
  },
  segment: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 9,
    paddingHorizontal: 8,
    zIndex: 1,
  },
  label: {
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    color: colors.text.muted,
  },
  labelSelected: {
    color: colors.text.primary,
  },
  countPill: {
    minWidth: 20,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: borderRadius.full,
    backgroundColor: colors.surface.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countPillSelected: {
    backgroundColor: colors.accent.soft,
  },
  countText: {
    fontSize: 11,
    fontFamily: fontFamilies.bold,
    color: colors.text.muted,
    ...tabularNums,
  },
  countTextSelected: {
    color: colors.accent.primary,
  },
} satisfies ThemedStyleSheet));

export default SegmentedControl;
