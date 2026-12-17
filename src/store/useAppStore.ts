import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { sqliteStorage } from '../data/sqliteStorage';
import type {
  AppNotification,
  Badge,
  Book,
  CalendarEvent,
  Goal,
  Habit,
  HealthEntry,
  JournalEntry,
  Project,
  Skill,
  Task,
  Training,
  Transaction,
  UserState,
  XPLog,
} from '../data/db';
import { initialUserState } from './initialState';
import { INITIAL_BADGES } from '../data/badges';
import { createCoreSlice } from './slices/core';
import { createGoalsSlice } from './slices/goals';
import { createTasksSlice } from './slices/tasks';
import { createHabitsSlice } from './slices/habits';
import { createSkillsSlice } from './slices/skills';
import { createProjectsSlice } from './slices/projects';
import { createJournalSlice } from './slices/journal';
import { createCalendarSlice } from './slices/calendar';
import { createTransactionsSlice } from './slices/transactions';
import { createHealthSlice } from './slices/health';
import { createBooksSlice } from './slices/books';
import { createTrainingsSlice } from './slices/trainings';
import { createNotificationsSlice } from './slices/notifications';

export interface LevelUpInfo {
  previousLevel: number;
  newLevel: number;
  title: string;
}

export interface XPGainInfo {
  amount: number;
  source: string;
}

export type ThemeMode = 'system' | 'light' | 'dark';
export type AppLanguage = 'en' | 'fr';

export interface AppState {
  // State
  user: UserState;
  goals: Goal[];
  tasks: Task[];
  habits: Habit[];
  skills: Skill[];
  projects: Project[];
  journalEntries: JournalEntry[];
  calendarEvents: CalendarEvent[];
  transactions: Transaction[];
  healthEntries: HealthEntry[];
  books: Book[];
  trainings: Training[];
  badges: Badge[];
  xpLog: XPLog[];
  notifications: AppNotification[];
  levelUpInfo: LevelUpInfo | null;
  showXPGain: XPGainInfo | null;
  themeMode: ThemeMode;
  language: AppLanguage;

  // Global Actions
  updateUser: (updates: Partial<UserState>) => void;
  addXP: (amount: number, source: string, description: string) => void;
  dismissLevelUp: () => void;
  dismissXPGain: () => void;
  updateStreak: () => void;
  setThemeMode: (mode: ThemeMode) => void;
  setLanguage: (language: AppLanguage) => void;

  // Goals CRUD
  addGoal: (goal: Omit<Goal, 'id' | 'createdAt'>) => void;
  updateGoal: (id: string, updates: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  completeGoal: (id: string) => void;

  // Tasks CRUD
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  completeTask: (id: string) => void;
  toggleChecklistItem: (taskId: string, itemIndex: number) => void;

  // Habits CRUD
  addHabit: (habit: Omit<Habit, 'id' | 'createdAt' | 'completions' | 'currentStreak' | 'longestStreak'>) => void;
  updateHabit: (id: string, updates: Partial<Habit>) => void;
  deleteHabit: (id: string) => void;
  logHabit: (id: string, date?: string) => void;

  // Skills CRUD
  addSkill: (skill: Omit<Skill, 'id' | 'createdAt'>) => void;
  updateSkill: (id: string, updates: Partial<Skill>) => void;
  deleteSkill: (id: string) => void;
  addSkillXP: (id: string, amount: number) => void;

  // Projects CRUD
  addProject: (project: Omit<Project, 'id' | 'createdAt'>) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  completeProject: (id: string) => void;

  // Journal CRUD
  addJournalEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => void;
  updateJournalEntry: (id: string, updates: Partial<JournalEntry>) => void;
  deleteJournalEntry: (id: string) => void;

  // Calendar CRUD
  addCalendarEvent: (event: Omit<CalendarEvent, 'id'>) => void;
  updateCalendarEvent: (id: string, updates: Partial<CalendarEvent>) => void;
  deleteCalendarEvent: (id: string) => void;

  // Transactions CRUD
  addTransaction: (transaction: Omit<Transaction, 'id' | 'createdAt'>) => void;
  deleteTransaction: (id: string) => void;

  // Health CRUD
  addHealthEntry: (entry: Omit<HealthEntry, 'id'>) => void;
  updateHealthEntry: (id: string, updates: Partial<HealthEntry>) => void;
  deleteHealthEntry: (id: string) => void;

  // Books CRUD
  addBook: (book: Omit<Book, 'id'>) => void;
  updateBook: (id: string, updates: Partial<Book>) => void;
  deleteBook: (id: string) => void;

  // Trainings CRUD
  addTraining: (training: Omit<Training, 'id'>) => void;
  updateTraining: (id: string, updates: Partial<Training>) => void;
  deleteTraining: (id: string) => void;

  // Notifications CRUD
  addNotification: (notification: Omit<AppNotification, 'id' | 'createdAt'>) => void;
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;

  // Reset store
  resetStore: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get, store) => ({
      // State initial values
      user: initialUserState,
      goals: [],
      tasks: [],
      habits: [],
      skills: [],
      projects: [],
      journalEntries: [],
      calendarEvents: [],
      transactions: [],
      healthEntries: [],
      books: [],
      trainings: [],
      badges: INITIAL_BADGES,
      xpLog: [],
      notifications: [],
      levelUpInfo: null,
      showXPGain: null,
      themeMode: 'system',
      language: 'en',

      ...createCoreSlice(set, get, store),
      ...createGoalsSlice(set, get, store),
      ...createTasksSlice(set, get, store),
      ...createHabitsSlice(set, get, store),
      ...createSkillsSlice(set, get, store),
      ...createProjectsSlice(set, get, store),
      ...createJournalSlice(set, get, store),
      ...createCalendarSlice(set, get, store),
      ...createTransactionsSlice(set, get, store),
      ...createHealthSlice(set, get, store),
      ...createBooksSlice(set, get, store),
      ...createTrainingsSlice(set, get, store),
      ...createNotificationsSlice(set, get, store),
    }),
    {
      name: 'goalx-storage',
      storage: createJSONStorage(() => sqliteStorage),
      skipHydration: true,
      version: 1,
      migrate: (persistedState: any) => {
        const migratedState = { ...persistedState };
        delete migratedState.isSeeded;
        return {
          ...migratedState,
          user: initialUserState,
          goals: [],
          tasks: [],
          habits: [],
          skills: [],
          projects: [],
          journalEntries: [],
          calendarEvents: [],
          transactions: [],
          healthEntries: [],
          books: [],
          trainings: [],
          badges: INITIAL_BADGES,
          xpLog: [],
          notifications: [],
          levelUpInfo: null,
          showXPGain: null,
          themeMode: 'system' as ThemeMode,
          language: 'en' as AppLanguage,
        };
      },
      partialize: (state) => ({
        ...state,
        levelUpInfo: null,
        showXPGain: null,
      }),
    }
  )
);

/** Wait until the persisted SQLite state is available before initializing app data. */
export function waitForStoreHydration(): Promise<void> {
  if (useAppStore.persist.hasHydrated()) return Promise.resolve();
  return useAppStore.persist.rehydrate();
}
