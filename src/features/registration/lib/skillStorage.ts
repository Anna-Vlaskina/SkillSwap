import { api } from '@/api';
import type { Skill } from '@/entities/Skill/model/types';

/**
 * Утилита для работы с навыками в localStorage внутри фичи registration
 */
export const skillStorage = {
  /**
   * Получить все навыки из localStorage или JSON
   */
  async getAll(): Promise<Skill[]> {
    // Проверяем localStorage сначала
    const localSkills = api.getLocal<{ skills: Skill[] }>('skillswap_userSkills');
    if (localSkills?.skills) {
      return localSkills.skills.map(skill => ({
        ...skill,
        id: Number(skill.id),
      }));
    }

    // Fallback к JSON файлу
    const data = await api.get<{ skills: Skill[] }>('userSkills');
    return data.skills.map(skill => ({
      ...skill,
      id: Number(skill.id),
    }));
  },

  /**
   * Создать новый навык
   */
  async create(skill: Skill): Promise<Skill> {
    const skills = await this.getAll();
    skills.push(skill);
    api.setLocal('skillswap_userSkills', { skills });
    return skill;
  },
};
