import { TagColor } from "../tag";

export interface SkillGroupProps {
  title: string;
  skills: string[];
  type?: TagColor;
  className?: string;
  maxTags?: number;

}