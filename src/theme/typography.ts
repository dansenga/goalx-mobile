import { TextStyle } from 'react-native';

export const fontFamilies = {
  regular: 'Inter_400Regular',
  semiBold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
} as const;

export type FontFamily = keyof typeof fontFamilies;

export const tabularNums: TextStyle = {
  fontVariant: ['tabular-nums'],
};

export const typography: Record<
  'overline' | 'caption' | 'label' | 'body' | 'bodyLarge' | 'subtitle' | 'title' | 'headline' | 'display' | 'stat',
  TextStyle
> = {
  overline: {
    fontSize: 11,
    fontFamily: fontFamilies.bold,
    lineHeight: 14,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
  },
  caption: {
    fontSize: 12,
    fontFamily: fontFamilies.regular,
    lineHeight: 16,
    letterSpacing: 0.1,
  },
  label: {
    fontSize: 13,
    fontFamily: fontFamilies.semiBold,
    lineHeight: 18,
    letterSpacing: 0,
  },
  body: {
    fontSize: 14,
    fontFamily: fontFamilies.regular,
    lineHeight: 20,
    letterSpacing: 0,
  },
  bodyLarge: {
    fontSize: 16,
    fontFamily: fontFamilies.regular,
    lineHeight: 24,
    letterSpacing: 0,
  },
  subtitle: {
    fontSize: 18,
    fontFamily: fontFamilies.semiBold,
    lineHeight: 25,
    letterSpacing: -0.2,
  },
  title: {
    fontSize: 22,
    fontFamily: fontFamilies.bold,
    lineHeight: 29,
    letterSpacing: -0.35,
  },
  headline: {
    fontSize: 28,
    fontFamily: fontFamilies.bold,
    lineHeight: 35,
    letterSpacing: -0.5,
  },
  display: {
    fontSize: 34,
    fontFamily: fontFamilies.bold,
    lineHeight: 42,
    letterSpacing: -0.8,
  },
  stat: {
    fontSize: 24,
    fontFamily: fontFamilies.bold,
    lineHeight: 30,
    letterSpacing: -0.4,
    fontVariant: ['tabular-nums'],
  },
};

export type TypographyScale = typeof typography;
