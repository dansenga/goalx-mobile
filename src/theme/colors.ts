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
    primary: '#090A10',
    secondary: '#11131D',
    card: '#171A27',
    elevated: '#1F2335',
    input: '#141724',
    subtle: '#131520',
    overlay: 'rgba(6, 7, 12, 0.80)',
  },
  surface: {
    border: 'rgba(255, 255, 255, 0.08)',
    borderStrong: 'rgba(255, 255, 255, 0.14)',
    divider: 'rgba(255, 255, 255, 0.06)',
    hover: 'rgba(255, 255, 255, 0.04)',
    pill: 'rgba(255, 255, 255, 0.07)',
    glass: 'rgba(23, 26, 39, 0.82)',
    glassBorder: 'rgba(255, 255, 255, 0.11)',
  },
  text: {
    primary: '#F4F5FA',
    secondary: 'rgba(244, 245, 250, 0.76)',
    muted: 'rgba(244, 245, 250, 0.56)',
    inverse: '#090A10',
  },
  accent: {
    primary: '#7C5CFC',
    secondary: '#A78BFA',
    soft: 'rgba(124, 92, 252, 0.16)',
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
    primary: ['#6E4CF6', '#9D7BFF'],
    xp: ['#7C5CFC', '#38BDF8'],
    success: ['#10B981', '#34D399'],
    fire: ['#F59E0B', '#EF4444'],
    finance: ['#0F4C3E', '#133534', '#171A27'],
    heroSoft: ['#1F2335', '#171A27'],
  },
  priority: {
    low: '#2DD49A',
    medium: '#60A5FA',
    high: '#FBBF24',
    critical: '#F87171',
  },
  category: {
    work: '#60A5FA',
    personal: '#A78BFA',
    health: '#2DD49A',
    finance: '#FBBF24',
    learning: '#F472B6',
    social: '#FB923C',
    creative: '#C084FC',
    other: '#94A3B8',
  },
};

const lightColors: Colors = {
  bg: {
    primary: '#F6F7FB',
    secondary: '#FFFFFF',
    card: '#FFFFFF',
    elevated: '#EEF0F8',
    input: '#F3F4FA',
    subtle: '#EFF1F8',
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
    primary: '#141522',
    secondary: '#4B4E63',
    muted: '#6B6F84',
    inverse: '#FFFFFF',
  },
  accent: {
    primary: '#6246D8',
    secondary: '#5238C2',
    soft: 'rgba(98, 70, 216, 0.11)',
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
    primary: ['#5C3FD6', '#7F63F4'],
    xp: ['#5C3FD6', '#2563EB'],
    success: ['#0B875B', '#10B981'],
    fire: ['#D97706', '#DC2626'],
    finance: ['#0F766E', '#0D9488', '#115E59'],
    heroSoft: ['#FFFFFF', '#EEF0F8'],
  },
  priority: {
    low: '#0B875B',
    medium: '#2563EB',
    high: '#B45309',
    critical: '#DC2626',
  },
  category: {
    work: '#2563EB',
    personal: '#6246D8',
    health: '#0B875B',
    finance: '#B45309',
    learning: '#BE185D',
    social: '#C2410C',
    creative: '#7E22CE',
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
