import type { StateCreator } from 'zustand';
import type { AppState } from '../useAppStore';
import type { Transaction } from '../../data/db';
import { generateId } from '../../utils/helpers';

export const createTransactionsSlice: StateCreator<AppState, [], [], Pick<AppState, 'addTransaction' | 'deleteTransaction'>> = (set, get, store) => ({
  addTransaction: (txData) => {
    const newTx: Transaction = {
      ...txData,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      transactions: [newTx, ...state.transactions],
    }));
  },

  deleteTransaction: (id) => {
    set((state) => ({
      transactions: state.transactions.filter((t) => t.id !== id),
    }));
  },


});
