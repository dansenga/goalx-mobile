import type { StateCreator } from 'zustand';
import type { AppState } from '../useAppStore';
import type { CalendarEvent } from '../../data/db';
import { generateId } from '../../utils/helpers';

export const createCalendarSlice: StateCreator<AppState, [], [], Pick<AppState, 'addCalendarEvent' | 'updateCalendarEvent' | 'deleteCalendarEvent'>> = (set, get, store) => ({
  addCalendarEvent: (eventData) => {
    const newEvent: CalendarEvent = {
      ...eventData,
      id: generateId(),
    };

    set((state) => ({
      calendarEvents: [newEvent, ...state.calendarEvents],
    }));
  },

  updateCalendarEvent: (id, updates) => {
    set((state) => ({
      calendarEvents: state.calendarEvents.map((e) =>
        e.id === id ? { ...e, ...updates } : e
      ),
    }));
  },

  deleteCalendarEvent: (id) => {
    set((state) => ({
      calendarEvents: state.calendarEvents.filter((e) => e.id !== id),
    }));
  },


});
