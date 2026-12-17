import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Path, Rect } from 'react-native-svg';
import { colors } from '../../theme';
import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import { fontFamilies } from '../../theme/typography';

/** A focused target and an ascending path form the GoalX mark. */
export function GoalXMark({ size = 42 }: { size?: number }) {
  const brandViolet = colors.accent.primary;
  const brandCyan = colors.accent.info;

  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Rect
        x="1.5"
        y="1.5"
        width="45"
        height="45"
        rx="15"
        fill={colors.bg.card}
        stroke={colors.surface.borderStrong}
        strokeWidth="1.5"
      />
      <Path
        d="M35.4 13.1a16.5 16.5 0 1 0 3.9 22.7"
        fill="none"
        stroke={brandCyan}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <Path
        d="m13.7 29.4 7.2 7.2 14.9-17m-8.4 0h8.4V28"
        fill="none"
        stroke={brandViolet}
        strokeWidth="3.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

export default function BrandLogo({ size = 42, wordmark = true }: { size?: number; wordmark?: boolean }) {
  return (
    <View style={styles.row}>
      <GoalXMark size={size} />
      {wordmark && (
        <Text style={[styles.wordmark, { fontSize: size * 0.46 }]}>
          GOAL<Text style={{ color: colors.accent.info }}>X</Text>
        </Text>
      )}
    </View>
  );
}

const styles = createThemedStyles(() => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  wordmark: { color: colors.text.primary, letterSpacing: 2.2, fontFamily: fontFamilies.bold },
} satisfies ThemedStyleSheet));
