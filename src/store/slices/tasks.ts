import type { StateCreator } from 'zustand';
import type { AppState } from '../useAppStore';
import type { Task } from '../../data/db';
import { XP_REWARDS } from '../../engine/xp';
import { generateId } from '../../utils/helpers';

export const createTasksSlice: StateCreator<AppState, [], [], Pick<AppState, 'addTask' | 'updateTask' | 'deleteTask' | 'completeTask' | 'toggleChecklistItem'>> = (set, get, store) => ({
  addTask: (taskData) => {
    const newTask: Task = {
      ...taskData,
      id: generateId(),
      completed: false,
      checklist: taskData.checklist ?? [],
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      tasks: [newTask, ...state.tasks],
    }));
  },

  updateTask: (id, updates) => {
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    }));
  },

  deleteTask: (id) => {
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== id),
    }));
  },

  completeTask: (id) => {
    const state = get();
    const task = state.tasks.find((t) => t.id === id);
    if (!task || task.completed) return;

    const now = new Date().toISOString();
    const updatedChecklist = task.checklist.map((item) => ({ ...item, done: true }));

    set((s) => ({
      tasks: s.tasks.map((t) =>
        t.id === id
          ? {
              ...t,
              completed: true,
              completedAt: now,
              checklist: updatedChecklist,
            }
          : t
      ),
    }));

    get().addXP(task.xpReward || XP_REWARDS.task, 'task', `Completed task: ${task.title}`);
  },

  toggleChecklistItem: (taskId, itemIndex) => {
    set((state) => ({
      tasks: state.tasks.map((task) => {
        if (task.id !== taskId) return task;
        const updatedChecklist = task.checklist.map((item, index) =>
          index === itemIndex ? { ...item, done: !item.done } : item
        );
        return {
          ...task,
          checklist: updatedChecklist,
        };
      }),
    }));
  },


});
