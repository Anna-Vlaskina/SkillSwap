export interface SkillGroupProps {
  title: string;
  skills: string[];
  type?: 'can' | 'want';
  className?: string;
  maxTags?: number;

}