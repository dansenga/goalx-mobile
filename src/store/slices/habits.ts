import type { StateCreator } from 'zustand';
import type { AppState } from '../useAppStore';
import type { Habit } from '../../data/db';
import { XP_REWARDS } from '../../engine/xp';
import { generateId } from '../../utils/helpers';

export const createHabitsSlice: StateCreator<AppState, [], [], Pick<AppState, 'addHabit' | 'updateHabit' | 'deleteHabit' | 'logHabit'>> = (set, get, store) => ({
  addHabit: (habitData) => {
    const newHabit: Habit = {
      ...habitData,
      id: generateId(),
      currentStreak: 0,
      longestStreak: 0,
      completions: [],
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      habits: [newHabit, ...state.habits],
    }));
  },

  updateHabit: (id, updates) => {
    set((state) => ({
      habits: state.habits.map((h) => (h.id === id ? { ...h, ...updates } : h)),
    }));
  },

  deleteHabit: (id) => {
    set((state) => ({
      habits: state.habits.filter((h) => h.id !== id),
    }));
  },

  logHabit: (id, date) => {
    const state = get();
    const habit = state.habits.find((h) => h.id === id);
    if (!habit) return;

    const targetDate = date || new Date().toISOString().slice(0, 10);
    const existingCompletion = habit.completions.find((c) => c.date === targetDate);

    if (existingCompletion) {
      // Already completed for target date: toggle off
      const updatedCompletions = habit.completions.filter((c) => c.date !== targetDate);
      const currentStreak = Math.max(0, habit.currentStreak - 1);

      set((s) => ({
        habits: s.habits.map((h) =>
          h.id === id
            ? {
                ...h,
                completions: updatedCompletions,
                currentStreak,
              }
            : h
        ),
      }));
      return;
    }

    const newCompletions = [...habit.completions, { date: targetDate, value: 1 }];
    const newCurrentStreak = habit.currentStreak + 1;
    const newLongestStreak = Math.max(habit.longestStreak, newCurrentStreak);

    set((s) => ({
      habits: s.habits.map((h) =>
        h.id === id
          ? {
              ...h,
              completions: newCompletions,
              currentStreak: newCurrentStreak,
              longestStreak: newLongestStreak,
            }
          : h
      ),
    }));

    get().addXP(habit.xpReward || XP_REWARDS.habit, 'habit', `Logged habit: ${habit.title}`);
  },


});
