import { createThemedStyles, type ThemedStyleSheet } from '../../theme/dynamicStyles';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { colors, spacing, duration } from '../../theme';
import { fontFamilies } from '../../theme/typography';
import { getGreeting } from '../../utils/helpers';
import { FlameIcon } from '../ui/FlameIcon';

export interface WelcomeHeroProps {
  userName?: string;
  streak?: number;
}

export const WelcomeHero: React.FC<WelcomeHeroProps> = ({
  userName = 'Explorer',
  streak = 0
}) => {
  const greeting = getGreeting();
  const hour = new Date().getHours();
  const isMorning = hour >= 5 && hour < 12;
  const isEvening = hour >= 18;

  // Dynamic emoji based on time
  const getTimeEmoji = () => {
    if (isMorning) return '☀️';
    if (isEvening) return '🌙';
    return '👋';
  };

  return (
    <Animated.View
      entering={FadeInDown.duration(duration.entrance).springify()}
      style={styles.container}
    >
      <View style={styles.greetingRow}>
        <Text style={styles.greeting}>{greeting}</Text>
        <Text style={styles.emoji}>{getTimeEmoji()}</Text>
      </View>
      <View style={styles.nameRow}>
        <Text style={styles.userName}>{userName}</Text>
        {streak > 0 && (
          <View style={styles.streakBadge}>
            <FlameIcon size={14} streak={streak} isAnimated={false} />
            <Text style={styles.streakText}>{streak}</Text>
          </View>
        )}
      </View>
      <Text style={styles.subtitle}>Let's make today count</Text>
    </Animated.View>
  );
};

const styles = createThemedStyles(() => ({
  container: {
    marginBottom: spacing.lg,
  },
  greetingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  greeting: {
    fontSize: 15,
    fontFamily: fontFamilies.regular,
    color: colors.text.secondary,
    letterSpacing: 0.2,
  },
  emoji: {
    fontSize: 16,
    marginLeft: spacing.xs,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  userName: {
    fontSize: 28,
    fontFamily: fontFamilies.bold,
    color: colors.text.primary,
    letterSpacing: -0.5,
  },
  streakBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: spacing.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    backgroundColor: `${colors.accent.warning}15`,
    borderRadius: 12,
    gap: spacing.xs,
  },
  streakText: {
    fontSize: 13,
    fontFamily: fontFamilies.bold,
    color: colors.accent.warning,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: fontFamilies.regular,
    color: colors.text.muted,
    letterSpacing: 0.1,
  },
} satisfies ThemedStyleSheet));

export default WelcomeHero;
