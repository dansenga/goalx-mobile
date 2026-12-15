import { getColorScheme } from './colors';
import type { ViewStyle } from 'react-native';

export const spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const borderRadius = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  full: 9999,
} as const;

type ShadowSet = {
  soft: ViewStyle;
  card: ViewStyle;
  elevated: ViewStyle;
  floating: ViewStyle;
};

const darkShadows: ShadowSet = {
  soft: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.16,
    shadowRadius: 4,
    elevation: 2,
  },
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.22,
    shadowRadius: 10,
    elevation: 4,
  },
  elevated: {
    shadowColor: '#7C5CFC',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 18,
    elevation: 8,
  },
  floating: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.34,
    shadowRadius: 20,
    elevation: 10,
  },
};

const lightShadows: ShadowSet = {
  soft: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  card: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  elevated: {
    shadowColor: '#6246D8',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.16,
    shadowRadius: 16,
    elevation: 6,
  },
  floating: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
    elevation: 8,
  },
};

export function getShadows(): ShadowSet {
  return getColorScheme() === 'light' ? lightShadows : darkShadows;
}

export const shadows: ShadowSet = {
  get soft() {
    return getShadows().soft;
  },
  get card() {
    return getShadows().card;
  },
  get elevated() {
    return getShadows().elevated;
  },
  get floating() {
    return getShadows().floating;
  },
};

export const hitSlop = { top: 10, bottom: 10, left: 10, right: 10 };

export type Spacing = typeof spacing;
export type BorderRadius = typeof borderRadius;
export type Shadows = ShadowSet;
