export type Priority = 'low' | 'medium' | 'high' | 'critical';
export type GoalType = 'daily' | 'weekly' | 'monthly' | 'annual' | 'life';
export type HabitFrequency = 'daily' | 'weekly';
export type ProjectStatus = 'planning' | 'active' | 'paused' | 'completed';
export type TransactionType = 'income' | 'expense';
export type BookStatus = 'reading' | 'completed' | 'wishlist';
export type TrainingStatus = 'enrolled' | 'in_progress' | 'completed';
export type BadgeCategory = 'streak' | 'tasks' | 'habits' | 'goals' | 'skills' | 'journal' | 'special';

export interface Goal {
  id: string;
  title: string;
  description: string;
  type: GoalType;
  priority: Priority;
  category: string;
  difficulty: number; // 1-5
  progress: number; // 0-100
  parentId?: string;
  deadline?: string;
  xpReward: number;
  completed: boolean;
  completedAt?: string;
  createdAt: string;
}

export interface TaskChecklistItem {
  text: string;
  done: boolean;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  goalId?: string;
  projectId?: string;
  priority: Priority;
  category: string;
  dueDate?: string;
  completed: boolean;
  completedAt?: string;
  isRecurring: boolean;
  recurrencePattern?: string;
  checklist: TaskChecklistItem[];
  xpReward: number;
  createdAt: string;
}

export interface HabitCompletion {
  date: string;
  value: number;
}

export interface Habit {
  id: string;
  title: string;
  description: string;
  icon: string;
  frequency: HabitFrequency;
  target: number;
  currentStreak: number;
  longestStreak: number;
  category: string;
  xpReward: number;
  createdAt: string;
  completions: HabitCompletion[];
}

export interface Skill {
  id: string;
  name: string;
  icon: string;
  category: string;
  level: number;
  xp: number;
  color: string;
  description: string;
  createdAt: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  status: ProjectStatus;
  progress: number;
  technologies: string[];
  deadline?: string;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  content: string;
  gratitude: string[];
  wins: string[];
  challenges: string[];
  ideas: string[];
  lessons: string[];
  mood: number; // 1-5
  createdAt: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  startTime?: string;
  endTime?: string;
  category: string;
  color: string;
  description: string;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  description: string;
  date: string;
  createdAt: string;
}

export interface HealthEntry {
  id: string;
  date: string;
  sleep: number;
  exercise: number;
  nutrition: number; // 1-5
  weight: number;
  mood: number; // 1-5
  notes: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  totalPages: number;
  currentPage: number;
  status: BookStatus;
  rating?: number;
  notes: string;
  startDate?: string;
  endDate?: string;
}

export interface Training {
  id: string;
  title: string;
  provider: string;
  category: string;
  status: TrainingStatus;
  progress: number;
  certificateUrl?: string;
  startDate?: string;
  endDate?: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: BadgeCategory;
  condition: string;
  unlockedAt?: string;
}

export interface XPLog {
  id: string;
  amount: number;
  source: string;
  description: string;
  timestamp: string;
}

export interface AppNotification {
  id: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface UserState {
  name: string;
  avatar: string;
  bio: string;
  level: number;
  totalXp: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
  createdAt: string;
}
