export interface Colors {
  bg: {
    primary: string;
    secondary: string;
    card: string;
    elevated: string;
    input: string;
    subtle: string;
    overlay: string;
  };
  surface: {
    border: string;
    borderStrong: string;
    divider: string;
    hover: string;
    pill: string;
    glass: string;
    glassBorder: string;
  };
  text: {
    primary: string;
    secondary: string;
    muted: string;
    inverse: string;
  };
  accent: {
    primary: string;
    secondary: string;
    soft: string;
    success: string;
    successSoft: string;
    warning: string;
    warningSoft: string;
    danger: string;
    dangerSoft: string;
    info: string;
    infoSoft: string;
  };
  gradient: {
    primary: readonly [string, string];
    xp: readonly [string, string];
    success: readonly [string, string];
    fire: readonly [string, string];
    finance: readonly [string, string, string];
    heroSoft: readonly [string, string];
  };
  priority: {
    low: string;
    medium: string;
    high: string;
    critical: string;
  };
  category: {
    work: string;
    personal: string;
    health: string;
    finance: string;
    learning: string;
    social: string;
    creative: string;
    other: string;
  };
}

const darkColors: Colors = {
  bg: {
    primary: '#05080F',
    secondary: '#0A1020',
    card: '#0E1729',
    elevated: '#14223A',
    input: '#0B1425',
    subtle: '#091221',
    overlay: 'rgba(2, 6, 14, 0.82)',
  },
  surface: {
    border: 'rgba(255, 255, 255, 0.08)',
    borderStrong: 'rgba(255, 255, 255, 0.14)',
    divider: 'rgba(255, 255, 255, 0.06)',
    hover: 'rgba(255, 255, 255, 0.04)',
    pill: 'rgba(255, 255, 255, 0.07)',
    glass: 'rgba(14, 23, 41, 0.86)',
    glassBorder: 'rgba(255, 255, 255, 0.11)',
  },
  text: {
    primary: '#F3F7FF',
    secondary: 'rgba(231, 240, 255, 0.78)',
    muted: 'rgba(197, 214, 240, 0.58)',
    inverse: '#05080F',
  },
  accent: {
    primary: '#3B82F6',
    secondary: '#60A5FA',
    soft: 'rgba(59, 130, 246, 0.18)',
    success: '#2DD49A',
    successSoft: 'rgba(45, 212, 154, 0.14)',
    warning: '#FBBF24',
    warningSoft: 'rgba(251, 191, 36, 0.14)',
    danger: '#F87171',
    dangerSoft: 'rgba(248, 113, 113, 0.14)',
    info: '#60A5FA',
    infoSoft: 'rgba(96, 165, 250, 0.14)',
  },
  gradient: {
    primary: ['#2563EB', '#60A5FA'],
    xp: ['#2563EB', '#38BDF8'],
    success: ['#10B981', '#34D399'],
    fire: ['#F59E0B', '#EF4444'],
    finance: ['#123B78', '#102747', '#0E1729'],
    heroSoft: ['#14223A', '#0E1729'],
  },
  priority: {
    low: '#2DD49A',
    medium: '#60A5FA',
    high: '#FBBF24',
    critical: '#F87171',
  },
  category: {
    work: '#60A5FA',
    personal: '#93C5FD',
    health: '#38BDF8',
    finance: '#2563EB',
    learning: '#7DD3FC',
    social: '#1D4ED8',
    creative: '#A5B4FC',
    other: '#94A3B8',
  },
};

const lightColors: Colors = {
  bg: {
    primary: '#F2F6FC',
    secondary: '#FFFFFF',
    card: '#FFFFFF',
    elevated: '#E7EFFA',
    input: '#F0F5FC',
    subtle: '#EAF1FA',
    overlay: 'rgba(15, 23, 42, 0.45)',
  },
  surface: {
    border: 'rgba(17, 24, 39, 0.08)',
    borderStrong: 'rgba(17, 24, 39, 0.15)',
    divider: 'rgba(17, 24, 39, 0.06)',
    hover: 'rgba(17, 24, 39, 0.035)',
    pill: 'rgba(17, 24, 39, 0.05)',
    glass: 'rgba(255, 255, 255, 0.88)',
    glassBorder: 'rgba(17, 24, 39, 0.10)',
  },
  text: {
    primary: '#101B2D',
    secondary: '#40516B',
    muted: '#687A95',
    inverse: '#FFFFFF',
  },
  accent: {
    primary: '#2563EB',
    secondary: '#1D4ED8',
    soft: 'rgba(37, 99, 235, 0.11)',
    success: '#0B875B',
    successSoft: 'rgba(11, 135, 91, 0.11)',
    warning: '#B45309',
    warningSoft: 'rgba(180, 83, 9, 0.11)',
    danger: '#DC2626',
    dangerSoft: 'rgba(220, 38, 38, 0.10)',
    info: '#2563EB',
    infoSoft: 'rgba(37, 99, 235, 0.10)',
  },
  gradient: {
    primary: ['#1D4ED8', '#3B82F6'],
    xp: ['#2563EB', '#38BDF8'],
    success: ['#0B875B', '#10B981'],
    fire: ['#D97706', '#DC2626'],
    finance: ['#1D4ED8', '#2563EB', '#60A5FA'],
    heroSoft: ['#FFFFFF', '#E7EFFA'],
  },
  priority: {
    low: '#0B875B',
    medium: '#2563EB',
    high: '#B45309',
    critical: '#DC2626',
  },
  category: {
    work: '#2563EB',
    personal: '#3B82F6',
    health: '#0284C7',
    finance: '#1D4ED8',
    learning: '#0EA5E9',
    social: '#1E40AF',
    creative: '#6366F1',
    other: '#475569',
  },
};

export let colors: Colors = darkColors;
export type ColorScheme = 'light' | 'dark';
let activeScheme: ColorScheme = 'dark';
let styleRevision = 0;

export function setColorScheme(scheme: ColorScheme): boolean {
  if (scheme === activeScheme) return false;
  activeScheme = scheme;
  colors = scheme === 'light' ? lightColors : darkColors;
  styleRevision += 1;
  return true;
}

export function getColorScheme(): ColorScheme {
  return activeScheme;
}

export function getStyleRevision() {
  return styleRevision;
}
