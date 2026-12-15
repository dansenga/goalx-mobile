import type { StateCreator } from 'zustand';
import type { AppState } from '../useAppStore';
import type { JournalEntry } from '../../data/db';
import { XP_REWARDS } from '../../engine/xp';
import { generateId } from '../../utils/helpers';

export const createJournalSlice: StateCreator<AppState, [], [], Pick<AppState, 'addJournalEntry' | 'updateJournalEntry' | 'deleteJournalEntry'>> = (set, get, store) => ({
  addJournalEntry: (entryData) => {
    const newEntry: JournalEntry = {
      ...entryData,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      journalEntries: [newEntry, ...state.journalEntries],
    }));

    get().addXP(XP_REWARDS.journal, 'journal', 'Completed a journal reflection');
  },

  updateJournalEntry: (id, updates) => {
    set((state) => ({
      journalEntries: state.journalEntries.map((j) =>
        j.id === id ? { ...j, ...updates } : j
      ),
    }));
  },

  deleteJournalEntry: (id) => {
    set((state) => ({
      journalEntries: state.journalEntries.filter((j) => j.id !== id),
    }));
  },


});
