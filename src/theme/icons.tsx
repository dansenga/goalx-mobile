/**
 * Icon System - GoalX Design System
 * Unified icon wrapper with consistent sizing and theming
 */

import React from 'react';
import { View, ViewStyle } from 'react-native';
import { Feather, MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { colors } from './colors';

// Icon families
export type IconFamily = 'feather' | 'material' | 'ionicons';

// Standard sizes
export const iconSizes = {
  xs: 14,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 28,
  xxl: 36,
  hero: 48,
} as const;

export type IconSize = keyof typeof iconSizes;

// Color tokens for icons
export const iconColors = {
  primary: colors.text.primary,
  secondary: colors.text.secondary,
  muted: colors.text.muted,
  accent: colors.accent.primary,
  success: colors.accent.success,
  warning: colors.accent.warning,
  danger: colors.accent.danger,
  info: colors.accent.info,
  inverse: colors.text.inverse,
} as const;

export type IconColorToken = keyof typeof iconColors;

export interface IconProps {
  name: string;
  family?: IconFamily;
  size?: IconSize | number;
  color?: IconColorToken | string;
  style?: ViewStyle;
}

/**
 * Unified Icon component with consistent sizing and theming
 */
export function Icon({
  name,
  family = 'feather',
  size = 'md',
  color = 'primary',
  style,
}: IconProps) {
  const iconSize = typeof size === 'number' ? size : iconSizes[size];
  const iconColor = color in iconColors ? iconColors[color as IconColorToken] : color;

  const IconComponent = getIconComponent(family);

  return (
    <View style={style}>
      <IconComponent
        name={name as any}
        size={iconSize}
        color={iconColor}
      />
    </View>
  );
}

function getIconComponent(family: IconFamily) {
  switch (family) {
    case 'material':
      return MaterialCommunityIcons;
    case 'ionicons':
      return Ionicons;
    case 'feather':
    default:
      return Feather;
  }
}

// Common icon names mapped for easy access
export const icons = {
  // Navigation
  home: 'home',
  search: 'search',
  settings: 'settings',
  menu: 'menu',
  arrowLeft: 'arrow-left',
  arrowRight: 'arrow-right',
  arrowUp: 'arrow-up',
  arrowDown: 'arrow-down',
  chevronLeft: 'chevron-left',
  chevronRight: 'chevron-right',
  chevronUp: 'chevron-up',
  chevronDown: 'chevron-down',

  // Actions
  plus: 'plus',
  minus: 'minus',
  check: 'check',
  x: 'x',
  edit: 'edit',
  trash: 'trash-2',
  copy: 'copy',
  share: 'share',
  download: 'download',
  upload: 'upload',
  refresh: 'refresh-cw',

  // Tasks & Goals
  checkSquare: 'check-square',
  square: 'square',
  target: 'target',
  flag: 'flag',
  award: 'award',
  trophy: 'trophy',
  zap: 'zap',

  // Habits
  repeat: 'repeat',
  calendar: 'calendar',
  clock: 'clock',

  // Projects
  folder: 'folder',
  briefcase: 'briefcase',
  code: 'code',

  // Finance
  dollarSign: 'dollar-sign',
  trendingUp: 'trending-up',
  trendingDown: 'trending-down',
  creditCard: 'credit-card',

  // Health
  heart: 'heart',
  activity: 'activity',
  moon: 'moon',
  sun: 'sun',

  // Learning
  book: 'book',
  bookOpen: 'book-open',

  // User
  user: 'user',
  users: 'users',
  logOut: 'log-out',

  // Feedback
  star: 'star',
  thumbsUp: 'thumbs-up',
  bell: 'bell',
  info: 'info',
  alertCircle: 'alert-circle',
  alertTriangle: 'alert-triangle',

  // Media
  image: 'image',
  camera: 'camera',
  video: 'video',
  music: 'music',

  // Misc
  lock: 'lock',
  unlock: 'unlock',
  eye: 'eye',
  eyeOff: 'eye-off',
  filter: 'filter',
  grid: 'grid',
  list: 'list',
  moreHorizontal: 'more-horizontal',
  moreVertical: 'more-vertical',
  externalLink: 'external-link',
  link: 'link',
  hash: 'hash',
  atSign: 'at-sign',
  mail: 'mail',
  phone: 'phone',
  mapPin: 'map-pin',
  globe: 'globe',
  cloud: 'cloud',
  wifi: 'wifi',
  bluetooth: 'bluetooth',
} as const;

export type IconName = typeof icons[keyof typeof icons];
