import type { StateCreator } from 'zustand';
import type { AppState } from '../useAppStore';
import type { Skill } from '../../data/db';
import { XP_REWARDS } from '../../engine/xp';
import { generateId } from '../../utils/helpers';

export const createSkillsSlice: StateCreator<AppState, [], [], Pick<AppState, 'addSkill' | 'updateSkill' | 'deleteSkill' | 'addSkillXP'>> = (set, get, store) => ({
  addSkill: (skillData) => {
    const newSkill: Skill = {
      ...skillData,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      skills: [newSkill, ...state.skills],
    }));
  },

  updateSkill: (id, updates) => {
    set((state) => ({
      skills: state.skills.map((s) => (s.id === id ? { ...s, ...updates } : s)),
    }));
  },

  deleteSkill: (id) => {
    set((state) => ({
      skills: state.skills.filter((s) => s.id !== id),
    }));
  },

  addSkillXP: (id, amount) => {
    const state = get();
    const skill = state.skills.find((s) => s.id === id);
    if (!skill) return;

    const xpNeededForNextSkillLevel = skill.level * 100;
    let newLevel = skill.level;
    let newXP = skill.xp + amount;

    if (newXP >= xpNeededForNextSkillLevel) {
      newLevel += 1;
      newXP = newXP - xpNeededForNextSkillLevel;

      get().addXP(
        XP_REWARDS.skill,
        'skill',
        `Leveled up skill "${skill.name}" to Level ${newLevel}!`
      );
    } else {
      get().addXP(
        Math.max(5, Math.round(amount * 0.2)),
        'skill',
        `Practiced skill: ${skill.name}`
      );
    }

    set((s) => ({
      skills: s.skills.map((sk) =>
        sk.id === id ? { ...sk, level: newLevel, xp: newXP } : sk
      ),
    }));
  },


});
