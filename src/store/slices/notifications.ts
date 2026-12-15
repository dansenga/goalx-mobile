import type { StateCreator } from 'zustand';
import type { AppState } from '../useAppStore';
import type { AppNotification } from '../../data/db';
import { generateId } from '../../utils/helpers';

export const createNotificationsSlice: StateCreator<AppState, [], [], Pick<AppState, 'addNotification' | 'markNotificationRead' | 'clearNotifications'>> = (set, get, store) => ({
  addNotification: (notificationData) => {
    const newNotification: AppNotification = {
      ...notificationData,
      id: generateId(),
      read: false,
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      notifications: [newNotification, ...state.notifications],
    }));
  },

  markNotificationRead: (id) => {
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    }));
  },

  clearNotifications: () => {
    set({ notifications: [] });
  },


});
