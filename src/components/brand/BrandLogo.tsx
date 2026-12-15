import React from 'react';
import { View, Text } from 'react-native';
import Svg, { Circle, Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { colors, getColorScheme } from '../../theme';
import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import { fontFamilies } from '../../theme/typography';

/** GoalX symbol: a focused target that becomes an upward path. */
export function GoalXMark({ size = 42 }: { size?: number }) {
  const isLight = getColorScheme() === 'light';
  const ringBg = isLight ? '#F3F0FF' : '#171526';
  const ringBorder = isLight ? 'rgba(98, 70, 216, 0.28)' : '#36304f';
  const innerRing = isLight ? '#8B5CF6' : '#C4B5FD';

  return (
    <Svg width={size} height={size} viewBox="0 0 48 48">
      <Defs>
        <LinearGradient id="goalx-mark" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0" stopColor={colors.accent.secondary} />
          <Stop offset="1" stopColor={colors.accent.primary} />
        </LinearGradient>
      </Defs>
      <Circle cx="24" cy="24" r="22" fill={ringBg} stroke={ringBorder} strokeWidth="1.5" />
      <Path
        d="M24 9.5a14.5 14.5 0 1 0 13.4 20.1"
        fill="none"
        stroke="url(#goalx-mark)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <Path
        d="M24 16a8 8 0 1 0 7.2 11.5"
        fill="none"
        stroke={innerRing}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <Path
        d="m20.2 24.2 4.2 4.2L39 13.8m-8.1 0H39v8.1"
        fill="none"
        stroke="url(#goalx-mark)"
        strokeWidth="3.2"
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
          GOAL<Text style={styles.x}>X</Text>
        </Text>
      )}
    </View>
  );
}

const styles = createThemedStyles(() => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  wordmark: { color: colors.text.primary, letterSpacing: 2.2, fontFamily: fontFamilies.bold },
  x: { color: colors.accent.primary },
} satisfies ThemedStyleSheet));
