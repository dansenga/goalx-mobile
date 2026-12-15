import type { StateCreator } from 'zustand';
import type { AppState, LevelUpInfo } from '../useAppStore';
import { initialUserState } from '../initialState';
import type { AppNotification, Badge, UserState, XPLog } from '../../data/db';
import { INITIAL_BADGES, checkBadgeCondition } from '../../data/badges';
import { getLevelFromXP, getTitle } from '../../data/levels';
import { SEED_GOALS, SEED_HABITS, SEED_PROJECTS, SEED_SKILLS, SEED_TASKS } from '../../data/seeds';
import { calculateStreak, calculateXPWithStreak, XP_REWARDS } from '../../engine/xp';
import { generateId } from '../../utils/helpers';

export const createCoreSlice: StateCreator<AppState, [], [], Pick<AppState, 'seedData' | 'setThemeMode' | 'setLanguage' | 'updateUser' | 'addXP' | 'dismissLevelUp' | 'dismissXPGain' | 'updateStreak' | 'resetStore'>> = (set, get, store) => ({
  seedData: () => {
    const state = get();
    if (state.isSeeded) return;

    set({
      goals: [...SEED_GOALS],
      tasks: [...SEED_TASKS],
      habits: [...SEED_HABITS],
      skills: [...SEED_SKILLS],
      projects: [...SEED_PROJECTS],
      isSeeded: true,
    });
  },

  setThemeMode: (themeMode) => set({ themeMode }),
  setLanguage: (language) => set({ language }),

  updateUser: (updates) => {
    set((state) => ({
      user: { ...state.user, ...updates },
    }));
  },

  addXP: (amount, source, description) => {
    const state = get();
    const streakBonusXP = calculateXPWithStreak(amount, state.user.currentStreak);
    const newTotalXP = state.user.totalXp + streakBonusXP;
    const previousLevel = state.user.level;
    const newLevel = getLevelFromXP(newTotalXP);

    const newXPLog: XPLog = {
      id: generateId(),
      amount: streakBonusXP,
      source,
      description,
      timestamp: new Date().toISOString(),
    };

    let levelUpInfo: LevelUpInfo | null = state.levelUpInfo;
    const newNotifications: AppNotification[] = [];

    if (newLevel > previousLevel) {
      const newTitle = getTitle(newLevel);
      levelUpInfo = {
        previousLevel,
        newLevel,
        title: newTitle,
      };

      newNotifications.push({
        id: generateId(),
        type: 'level_up',
        title: 'Level Up!',
        message: `You reached Level ${newLevel}: ${newTitle}!`,
        read: false,
        createdAt: new Date().toISOString(),
      });
    }

    const updatedUser: UserState = {
      ...state.user,
      level: newLevel,
      totalXp: newTotalXP,
    };

    // Check badges
    const updatedBadges = state.badges.map((b) => ({ ...b }));
    const checkState = {
      user: updatedUser,
      tasks: state.tasks,
      goals: state.goals,
      habits: state.habits,
      skills: state.skills,
      journalEntries: state.journalEntries,
      xpLog: [newXPLog, ...state.xpLog],
    };

    for (const badge of updatedBadges) {
      if (!badge.unlockedAt && checkBadgeCondition(badge.id, checkState)) {
        badge.unlockedAt = new Date().toISOString();
        newNotifications.push({
          id: generateId(),
          type: 'badge',
          title: 'Badge Unlocked!',
          message: `You earned the "${badge.name}" badge!`,
          read: false,
          createdAt: new Date().toISOString(),
        });
      }
    }

    set({
      user: updatedUser,
      xpLog: [newXPLog, ...state.xpLog],
      levelUpInfo,
      showXPGain: { amount: streakBonusXP, source },
      badges: updatedBadges,
      notifications: [...newNotifications, ...state.notifications],
    });
  },

  dismissLevelUp: () => {
    set({ levelUpInfo: null });
  },

  dismissXPGain: () => {
    set({ showXPGain: null });
  },

  updateStreak: () => {
    const state = get();
    const nowIso = new Date().toISOString();
    const todayIso = nowIso.slice(0, 10);

    if (state.user.lastActiveDate === todayIso) {
      return;
    }

    const newStreak = calculateStreak(state.user.lastActiveDate, state.user.currentStreak);
    const longestStreak = Math.max(state.user.longestStreak, newStreak);

    const updatedUser: UserState = {
      ...state.user,
      currentStreak: newStreak,
      longestStreak,
      lastActiveDate: todayIso,
    };

    // Check streak badges
    const updatedBadges = state.badges.map((b) => ({ ...b }));
    const newNotifications: AppNotification[] = [];

    const checkState = {
      user: updatedUser,
      tasks: state.tasks,
      goals: state.goals,
      habits: state.habits,
      skills: state.skills,
      journalEntries: state.journalEntries,
      xpLog: state.xpLog,
    };

    for (const badge of updatedBadges) {
      if (!badge.unlockedAt && checkBadgeCondition(badge.id, checkState)) {
        badge.unlockedAt = nowIso;
        newNotifications.push({
          id: generateId(),
          type: 'badge',
          title: 'Badge Unlocked!',
          message: `You earned the "${badge.name}" badge!`,
          read: false,
          createdAt: nowIso,
        });
      }
    }

    set({
      user: updatedUser,
      badges: updatedBadges,
      notifications: [...newNotifications, ...state.notifications],
    });

    // Award daily login XP
    get().addXP(XP_REWARDS.login, 'login', 'Daily login streak bonus');
  },


  resetStore: () => {
    set({
      user: initialUserState,
      goals: [],
      tasks: [],
      habits: [],
      skills: [],
      projects: [],
      journalEntries: [],
      calendarEvents: [],
      transactions: [],
      healthEntries: [],
      books: [],
      trainings: [],
      badges: INITIAL_BADGES,
      xpLog: [],
      notifications: [],
      levelUpInfo: null,
      showXPGain: null,
      isSeeded: false,
      themeMode: 'system',
      language: 'en',
    });
  },
});
