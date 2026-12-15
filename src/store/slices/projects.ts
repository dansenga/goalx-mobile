import type { StateCreator } from 'zustand';
import type { AppState } from '../useAppStore';
import type { Project } from '../../data/db';
import { XP_REWARDS } from '../../engine/xp';
import { generateId } from '../../utils/helpers';

export const createProjectsSlice: StateCreator<AppState, [], [], Pick<AppState, 'addProject' | 'updateProject' | 'deleteProject' | 'completeProject'>> = (set, get, store) => ({
  addProject: (projectData) => {
    const newProject: Project = {
      ...projectData,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      projects: [newProject, ...state.projects],
    }));
  },

  updateProject: (id, updates) => {
    set((state) => ({
      projects: state.projects.map((p) => (p.id === id ? { ...p, ...updates } : p)),
    }));
  },

  deleteProject: (id) => {
    set((state) => ({
      projects: state.projects.filter((p) => p.id !== id),
    }));
  },

  completeProject: (id) => {
    const state = get();
    const project = state.projects.find((p) => p.id === id);
    if (!project || project.status === 'completed') return;

    set((s) => ({
      projects: s.projects.map((p) =>
        p.id === id ? { ...p, status: 'completed', progress: 100 } : p
      ),
    }));

    get().addXP(XP_REWARDS.project, 'project', `Completed project: ${project.title}`);
  },


});
