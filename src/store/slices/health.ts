import type { StateCreator } from 'zustand';
import type { AppState } from '../useAppStore';
import type { HealthEntry } from '../../data/db';
import { generateId } from '../../utils/helpers';

export const createHealthSlice: StateCreator<AppState, [], [], Pick<AppState, 'addHealthEntry' | 'updateHealthEntry' | 'deleteHealthEntry'>> = (set, get, store) => ({
  addHealthEntry: (entryData) => {
    const newEntry: HealthEntry = {
      ...entryData,
      id: generateId(),
    };

    set((state) => ({
      healthEntries: [newEntry, ...state.healthEntries],
    }));
  },

  updateHealthEntry: (id, updates) => {
    set((state) => ({
      healthEntries: state.healthEntries.map((h) =>
        h.id === id ? { ...h, ...updates } : h
      ),
    }));
  },

  deleteHealthEntry: (id) => {
    set((state) => ({
      healthEntries: state.healthEntries.filter((h) => h.id !== id),
    }));
  },


});
