import type { Skill } from '../../../entities/Skill/model/types';
export interface SkillsFeed {
  popular: Skill[];
  newest: Skill[];
  recommended: Skill[];
}
export function buildSkillsFeed(skills: Skill[], limit: number = 15): SkillsFeed {
  // 1 Популярные — сортировка по лайкам (убывание)
  const sortedByLikes = [...skills].sort((a, b) => b.likesCount - a.likesCount);

  // Сохраение/отображение карточек до лимита
  const popular = sortedByLikes.slice(0, limit);

  // Быстрый доступ к поплуярным карточкам сохранённых в массив, не дублируются
  const popularId = new Set(popular.map(s => s.id));

  // 2 Новые — сортировка по дате создания (от новых к старым)
  const newest = skills
    .filter(skill => !popularId.has(skill.id))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);

  // 3 Рекомендуемые — остальные карточки
  const newestIds = new Set(newest.map(skill => skill.id));
  const recommended = skills.filter(skill => !popularId.has(skill.id) && !newestIds.has(skill.id));

  return {
    popular,
    newest,
    recommended,
  };
}
