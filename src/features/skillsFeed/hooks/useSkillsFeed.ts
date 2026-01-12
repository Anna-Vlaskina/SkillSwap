import { useMemo } from 'react';
import { buildSkillsFeed } from '../lib/buildSkillsfeed';
import type { Skill } from '../../../entities/Skill/model/types';
import type { SkillsFeed } from '../lib/buildSkillsfeed';
interface UseSkillsFeedParams {
  skills: Skill[];
  limit: number;
}
export function useSkillsFeed({ skills, limit = 15 }: UseSkillsFeedParams): SkillsFeed {
  const feed = useMemo(() => {
    return buildSkillsFeed(skills, limit);
  }, [skills, limit]);
  return feed;
}
