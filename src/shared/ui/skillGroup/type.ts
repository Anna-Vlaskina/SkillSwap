import { TagColor } from '../tag';

// type.ts - обновляем интерфейс
export interface SkillGroupProps {
  title: string;
  skills: (string | { name: string; color: TagColor })[]; // Изменение здесь
  type?: TagColor;
  className?: string;
  maxTags?: number;
}
