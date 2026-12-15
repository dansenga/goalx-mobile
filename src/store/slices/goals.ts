import type { StateCreator } from 'zustand';
import type { AppState } from '../useAppStore';
import type { Goal } from '../../data/db';
import { XP_REWARDS } from '../../engine/xp';
import { generateId } from '../../utils/helpers';

export const createGoalsSlice: StateCreator<AppState, [], [], Pick<AppState, 'addGoal' | 'updateGoal' | 'deleteGoal' | 'completeGoal'>> = (set, get, store) => ({
  addGoal: (goalData) => {
    const newGoal: Goal = {
      ...goalData,
      id: generateId(),
      progress: goalData.progress ?? 0,
      completed: false,
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      goals: [newGoal, ...state.goals],
    }));
  },

  updateGoal: (id, updates) => {
    set((state) => ({
      goals: state.goals.map((g) => (g.id === id ? { ...g, ...updates } : g)),
    }));
  },

  deleteGoal: (id) => {
    set((state) => ({
      goals: state.goals.filter((g) => g.id !== id),
    }));
  },

  completeGoal: (id) => {
    const state = get();
    const goal = state.goals.find((g) => g.id === id);
    if (!goal || goal.completed) return;

    const now = new Date().toISOString();
    set((s) => ({
      goals: s.goals.map((g) =>
        g.id === id
          ? {
              ...g,
              completed: true,
              progress: 100,
              completedAt: now,
            }
          : g
      ),
    }));

    get().addXP(goal.xpReward || XP_REWARDS.goal, 'goal', `Completed goal: ${goal.title}`);
  },


});
