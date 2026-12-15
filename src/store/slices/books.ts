import type { StateCreator } from 'zustand';
import type { AppState } from '../useAppStore';
import type { Book } from '../../data/db';
import { generateId } from '../../utils/helpers';

export const createBooksSlice: StateCreator<AppState, [], [], Pick<AppState, 'addBook' | 'updateBook' | 'deleteBook'>> = (set, get, store) => ({
  addBook: (bookData) => {
    const newBook: Book = {
      ...bookData,
      id: generateId(),
    };

    set((state) => ({
      books: [newBook, ...state.books],
    }));
  },

  updateBook: (id, updates) => {
    set((state) => ({
      books: state.books.map((b) => (b.id === id ? { ...b, ...updates } : b)),
    }));
  },

  deleteBook: (id) => {
    set((state) => ({
      books: state.books.filter((b) => b.id !== id),
    }));
  },


});
