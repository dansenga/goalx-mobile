import { Badge, Goal, Habit, JournalEntry, Skill, Task, UserState, XPLog } from './db';

export const INITIAL_BADGES: Badge[] = [
  // Tasks
  {
    id: 'first-step',
    name: 'First Step',
    description: 'Completed your first task',
    icon: '🌱',
    category: 'tasks',
    condition: 'Complete 1 task',
  },
  {
    id: 'task-master',
    name: 'Task Master',
    description: 'Completed 50 tasks',
    icon: '⚔️',
    category: 'tasks',
    condition: 'Complete 50 tasks',
  },
  {
    id: 'centurion',
    name: 'Centurion',
    description: 'Completed 100 tasks',
    icon: '🛡️',
    category: 'tasks',
    condition: 'Complete 100 tasks',
  },

  // Streak
  {
    id: 'week-warrior',
    name: 'Week Warrior',
    description: 'Maintained a 7-day streak',
    icon: '🔥',
    category: 'streak',
    condition: 'Reach a 7-day streak',
  },
  {
    id: 'month-champion',
    name: 'Month Champion',
    description: 'Maintained a 30-day streak',
    icon: '⚡',
    category: 'streak',
    condition: 'Reach a 30-day streak',
  },
  {
    id: 'unstoppable',
    name: 'Unstoppable',
    description: 'Maintained a 100-day streak',
    icon: '👑',
    category: 'streak',
    condition: 'Reach a 100-day streak',
  },

  // Habits
  {
    id: 'habit-builder',
    name: 'Habit Builder',
    description: 'Logged habits 10 times',
    icon: '🧱',
    category: 'habits',
    condition: 'Log 10 habit completions',
  },
  {
    id: 'consistency-king',
    name: 'Consistency King',
    description: 'Logged habits 100 times',
    icon: '💎',
    category: 'habits',
    condition: 'Log 100 habit completions',
  },
  {
    id: 'perfectionist',
    name: 'Perfectionist',
    description: 'Maintained a 7-day streak on any habit',
    icon: '🎯',
    category: 'habits',
    condition: 'Achieve a 7-day streak on an individual habit',
  },

  // Goals
  {
    id: 'goal-getter',
    name: 'Goal Getter',
    description: 'Completed your first goal',
    icon: '🎯',
    category: 'goals',
    condition: 'Complete 1 goal',
  },
  {
    id: 'visionary',
    name: 'Visionary',
    description: 'Completed 10 goals',
    icon: '🔮',
    category: 'goals',
    condition: 'Complete 10 goals',
  },

  // Skills
  {
    id: 'skill-novice',
    name: 'Skill Novice',
    description: 'Reached level 5 in any skill',
    icon: '📚',
    category: 'skills',
    condition: 'Reach level 5 in 1 skill',
  },
  {
    id: 'polyglot',
    name: 'Polyglot',
    description: 'Reached level 5 in 5 different skills',
    icon: '🧠',
    category: 'skills',
    condition: 'Reach level 5 in 5 skills',
  },

  // Journal
  {
    id: 'dear-diary',
    name: 'Dear Diary',
    description: 'Wrote your first journal entry',
    icon: '📖',
    category: 'journal',
    condition: 'Write 1 journal entry',
  },
  {
    id: 'scribe',
    name: 'Scribe',
    description: 'Wrote 30 journal entries',
    icon: '📜',
    category: 'journal',
    condition: 'Write 30 journal entries',
  },

  // Special
  {
    id: 'night-owl',
    name: 'Night Owl',
    description: 'Completed an activity after midnight (00:00 - 04:00)',
    icon: '🦉',
    category: 'special',
    condition: 'Complete an activity between midnight and 4 AM',
  },
  {
    id: 'early-bird',
    name: 'Early Bird',
    description: 'Completed a task before 6:00 AM',
    icon: '🌅',
    category: 'special',
    condition: 'Complete a task before 6 AM',
  },
  {
    id: 'rising-star',
    name: 'Rising Star',
    description: 'Reached player Level 10',
    icon: '⭐',
    category: 'special',
    condition: 'Reach player Level 10',
  },
  {
    id: 'expert',
    name: 'Expert',
    description: 'Reached player Level 25',
    icon: '🎖️',
    category: 'special',
    condition: 'Reach player Level 25',
  },
  {
    id: 'legend',
    name: 'Legend',
    description: 'Reached player Level 50',
    icon: '🏆',
    category: 'special',
    condition: 'Reach player Level 50',
  },
];

export interface BadgeCheckState {
  user?: Partial<UserState> | null;
  tasks?: Task[];
  goals?: Goal[];
  habits?: Habit[];
  skills?: Skill[];
  journalEntries?: JournalEntry[];
  xpLog?: XPLog[];
}

/**
 * Checks whether the criteria for a badge are met given the current state.
 */
export function checkBadgeCondition(badgeId: string, state: BadgeCheckState): boolean {
  const tasks = state.tasks || [];
  const goals = state.goals || [];
  const habits = state.habits || [];
  const skills = state.skills || [];
  const journalEntries = state.journalEntries || [];
  const user = state.user;

  const completedTasks = tasks.filter((t) => t.completed);
  const completedGoals = goals.filter((g) => g.completed);

  const totalHabitCompletions = habits.reduce(
    (acc, habit) => acc + (habit.completions?.length || 0),
    0
  );

  const maxHabitStreak = habits.reduce(
    (max, habit) => Math.max(max, habit.currentStreak || 0, habit.longestStreak || 0),
    0
  );

  const userStreak = Math.max(user?.currentStreak || 0, user?.longestStreak || 0);
  const userLevel = user?.level || 1;

  switch (badgeId) {
    case 'first-step':
      return completedTasks.length >= 1;

    case 'task-master':
      return completedTasks.length >= 50;

    case 'centurion':
      return completedTasks.length >= 100;

    case 'week-warrior':
      return userStreak >= 7;

    case 'month-champion':
      return userStreak >= 30;

    case 'unstoppable':
      return userStreak >= 100;

    case 'habit-builder':
      return totalHabitCompletions >= 10;

    case 'consistency-king':
      return totalHabitCompletions >= 100;

    case 'perfectionist':
      return maxHabitStreak >= 7;

    case 'goal-getter':
      return completedGoals.length >= 1;

    case 'visionary':
      return completedGoals.length >= 10;

    case 'skill-novice':
      return skills.some((s) => s.level >= 5);

    case 'polyglot':
      return skills.filter((s) => s.level >= 5).length >= 5;

    case 'dear-diary':
      return journalEntries.length >= 1;

    case 'scribe':
      return journalEntries.length >= 30;

    case 'night-owl': {
      const isNightTime = (isoString?: string) => {
        if (!isoString) return false;
        const d = new Date(isoString);
        const hours = d.getHours();
        return hours >= 0 && hours < 4;
      };
      return (
        completedTasks.some((t) => isNightTime(t.completedAt)) ||
        journalEntries.some((j) => isNightTime(j.createdAt))
      );
    }

    case 'early-bird': {
      const isEarlyMorning = (isoString?: string) => {
        if (!isoString) return false;
        const d = new Date(isoString);
        const hours = d.getHours();
        return hours >= 4 && hours < 6;
      };
      return completedTasks.some((t) => isEarlyMorning(t.completedAt));
    }

    case 'rising-star':
      return userLevel >= 10;

    case 'expert':
      return userLevel >= 25;

    case 'legend':
      return userLevel >= 50;

    default:
      return false;
  }
}
