import { Skill } from '../../../entities/Skill/model/types';

export interface SkillsFeed {
  popular: Skill[];
  newest: Skill[];
  recommended: Skill[];
}
