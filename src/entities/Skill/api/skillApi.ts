import { api } from '@/api';
import { Skill } from '../model/types';

export const skillApi = {
  async getAll(): Promise<Skill[]> {
    const data = await api.get<{ skills: Skill[] }>('userSkills');
    return data.skills;
  },

  async getById(id: number): Promise<Skill> {
    const skills = await this.getAll();
    const skill = skills.find(s => s.id === id);

    if (!skill) {
      throw new Error(`Навык с id ${id} не найден`);
    }

    return skill;
  },

  async getSkillsByUser(userId: number): Promise<Skill[]> {
    const skills = await this.getAll();
    return skills.filter(skill => skill.authorId === userId);
  },

  async getCanTeachSkillsByUser(userId: number): Promise<Skill[]> {
    const userSkills = await this.getSkillsByUser(userId);
    return userSkills.filter(skill => skill.canTeachSubcategoryId !== undefined);
  },

  async getWantToLearnSkillsByUser(userId: number): Promise<Skill[]> {
    const userSkills = await this.getSkillsByUser(userId);
    return userSkills.filter(skill => skill.wantToLearnSubcategoryId !== undefined);
  },
};
