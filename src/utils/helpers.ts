import { v4 as uuidv4 } from 'uuid';
import { format as dateFnsFormat, formatDistanceToNow, parseISO } from 'date-fns';
import { colors } from '../theme/colors';

/**
 * Generates a unique UUID v4 string.
 */
export function generateId(): string {
  try {
    return uuidv4();
  } catch {
    // Safe fallback if random byte generator is not initialized yet
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }
}

/**
 * Formats a date using date-fns format tokens.
 */
export function formatDate(date: string | Date, formatStr: string = 'MMM d, yyyy'): string {
  if (!date) return '';
  try {
    const d = typeof date === 'string' ? parseISO(date) : date;
    if (isNaN(d.getTime())) return '';
    return dateFnsFormat(d, formatStr);
  } catch {
    return '';
  }
}

/**
 * Returns dynamic day-part greeting ('Good morning' / 'Good afternoon' / 'Good evening').
 */
export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) {
    return 'Good morning';
  } else if (hour >= 12 && hour < 18) {
    return 'Good afternoon';
  } else {
    return 'Good evening';
  }
}

/**
 * Resolves color token corresponding to a category.
 */
export function getCategoryColor(category: string): string {
  if (!category) return colors.category.other;
  const normalized = category.toLowerCase().trim() as keyof typeof colors.category;
  return colors.category[normalized] || colors.category.other;
}

/**
 * Resolves color token corresponding to a priority level.
 */
export function getPriorityColor(priority: string): string {
  if (!priority) return colors.priority.medium;
  const normalized = priority.toLowerCase().trim() as keyof typeof colors.priority;
  return colors.priority[normalized] || colors.priority.medium;
}

/**
 * Returns human-readable relative time (e.g. '2 hours ago', 'about 1 month ago').
 */
export function getRelativeTime(date: string | Date): string {
  if (!date) return '';
  try {
    const d = typeof date === 'string' ? parseISO(date) : date;
    if (isNaN(d.getTime())) return '';
    return formatDistanceToNow(d, { addSuffix: true });
  } catch {
    return '';
  }
}

/**
 * Truncates text with an ellipsis if it exceeds maxLength.
 */
export function truncateText(text: string, maxLength: number): string {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return `${text.slice(0, Math.max(0, maxLength - 3))}...`;
}

/**
 * Formats a large number with compact notation (e.g. 1.2K, 3.5M).
 */
export function formatNumber(num: number): string {
  if (num === null || num === undefined || isNaN(num)) return '0';
  const abs = Math.abs(num);
  const sign = num < 0 ? '-' : '';

  if (abs >= 1_000_000) {
    const formatted = (abs / 1_000_000).toFixed(1).replace(/\.0$/, '');
    return `${sign}${formatted}M`;
  }
  if (abs >= 1_000) {
    const formatted = (abs / 1_000).toFixed(1).replace(/\.0$/, '');
    return `${sign}${formatted}K`;
  }
  return `${num}`;
}
