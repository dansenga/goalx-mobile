import type { UserState } from '../data/db';

export const initialUserState: UserState = {
  name: 'Explorer',
  avatar: '🧙‍♂️',
  bio: 'Leveling up every day in GoalX',
  level: 1,
  totalXp: 0,
  currentStreak: 0,
  longestStreak: 0,
  lastActiveDate: '',
  createdAt: new Date().toISOString(),
};
