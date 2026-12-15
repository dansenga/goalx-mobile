/**
 * Animation Tokens - GoalX Design System
 * Standardized animation presets for consistent micro-interactions
 */

import { Easing } from 'react-native-reanimated';

// Timing presets (in milliseconds)
export const duration = {
  instant: 100,
  fast: 150,
  normal: 250,
  slow: 400,
  slower: 600,
  entrance: 350,
  exit: 200,
} as const;

// Spring configurations
export const spring = {
  // Snappy - for buttons, toggles, quick interactions
  snappy: {
    damping: 18,
    stiffness: 400,
    mass: 0.8,
  },
  // Gentle - for cards, modals, smooth transitions
  gentle: {
    damping: 20,
    stiffness: 180,
    mass: 1,
  },
  // Bouncy - for celebrations, rewards, playful elements
  bouncy: {
    damping: 12,
    stiffness: 200,
    mass: 0.6,
  },
  // Stiff - for precise, professional feel
  stiff: {
    damping: 25,
    stiffness: 300,
    mass: 1,
  },
  // Soft - for fade-ins, subtle movements
  soft: {
    damping: 22,
    stiffness: 120,
    mass: 1.2,
  },
} as const;

// Easing curves
export const easing = {
  easeOut: Easing.out(Easing.cubic),
  easeIn: Easing.in(Easing.cubic),
  easeInOut: Easing.inOut(Easing.cubic),
  easeOutQuad: Easing.out(Easing.quad),
  easeOutCubic: Easing.out(Easing.cubic),
  easeOutExpo: Easing.out(Easing.exp),
} as const;

// Animation variants for common patterns
export const animations = {
  // Entrance animations
  fadeIn: {
    from: { opacity: 0 },
    to: { opacity: 1 },
  },
  fadeInUp: {
    from: { opacity: 0, translateY: 20 },
    to: { opacity: 1, translateY: 0 },
  },
  fadeInDown: {
    from: { opacity: 0, translateY: -20 },
    to: { opacity: 1, translateY: 0 },
  },
  fadeInScale: {
    from: { opacity: 0, scale: 0.9 },
    to: { opacity: 1, scale: 1 },
  },
  slideInRight: {
    from: { translateX: 50, opacity: 0 },
    to: { translateX: 0, opacity: 1 },
  },
  slideInLeft: {
    from: { translateX: -50, opacity: 0 },
    to: { translateX: 0, opacity: 1 },
  },

  // Exit animations
  fadeOut: {
    from: { opacity: 1 },
    to: { opacity: 0 },
  },
  fadeOutDown: {
    from: { opacity: 1, translateY: 0 },
    to: { opacity: 0, translateY: 20 },
  },
  scaleOut: {
    from: { scale: 1, opacity: 1 },
    to: { scale: 0.95, opacity: 0 },
  },

  // Interaction animations
  pressScale: {
    pressed: 0.96,
    normal: 1,
  },
  hoverScale: {
    normal: 1,
    hovered: 1.02,
  },

  // Celebration animations
  pop: {
    from: { scale: 0.8, opacity: 0 },
    to: { scale: 1, opacity: 1 },
  },
  celebrate: {
    from: { scale: 0.5, opacity: 0 },
    to: { scale: 1.1, opacity: 1 },
    overshoot: { scale: 1, opacity: 1 },
  },
} as const;

// Stagger delays for list animations
export const stagger = {
  xs: 30,
  sm: 50,
  md: 80,
  lg: 120,
  xl: 180,
} as const;

// Opacity tokens
export const opacity = {
  disabled: 0.38,
  muted: 0.55,
  secondary: 0.74,
  primary: 0.88,
  full: 1,

  // Background overlays
  overlay: {
    light: 0.4,
    medium: 0.6,
    heavy: 0.85,
  },

  // Borders
  border: {
    subtle: 0.06,
    normal: 0.1,
    strong: 0.16,
  },

  // Hover states
  hover: {
    light: 0.04,
    medium: 0.08,
    strong: 0.12,
  },
} as const;

// Scale factors for transforms
export const scale = {
  pressed: 0.96,
  normal: 1,
  hover: 1.02,
  focus: 1.04,
  pop: 1.08,
  celebrate: 1.15,
} as const;

// Shadow animation values
export const shadowAnim = {
  resting: {
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  raised: {
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 6,
  },
  floating: {
    shadowOpacity: 0.35,
    shadowRadius: 24,
    elevation: 10,
  },
} as const;

export type SpringPreset = keyof typeof spring;
export type DurationPreset = keyof typeof duration;
export type StaggerPreset = keyof typeof stagger;
