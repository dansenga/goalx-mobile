import type { StateCreator } from 'zustand';
import type { AppState } from '../useAppStore';
import type { Training } from '../../data/db';
import { generateId } from '../../utils/helpers';

export const createTrainingsSlice: StateCreator<AppState, [], [], Pick<AppState, 'addTraining' | 'updateTraining' | 'deleteTraining'>> = (set, get, store) => ({
  addTraining: (trainingData) => {
    const newTraining: Training = {
      ...trainingData,
      id: generateId(),
    };

    set((state) => ({
      trainings: [newTraining, ...state.trainings],
    }));
  },

  updateTraining: (id, updates) => {
    set((state) => ({
      trainings: state.trainings.map((t) =>
        t.id === id ? { ...t, ...updates } : t
      ),
    }));
  },

  deleteTraining: (id) => {
    set((state) => ({
      trainings: state.trainings.filter((t) => t.id !== id),
    }));
  },


});
