import { IApplyFilters } from './types';

export const applyFilters = ({ users, selectFilter }: IApplyFilters) => {
  const { learnValue, genderValue, skills, city } = selectFilter;

  return users.filter(user => {
    // 1. Фильтр "Хочу научиться / Могу научить"
    const matchesLearn =
      learnValue === 'all' ||
      (learnValue === 'wantToLearn' && user.learnSkills.length > 0) ||
      (learnValue === 'canTeach' && user.teachSkills.length > 0);

    // 2. Фильтр по полу
    const matchesGender = genderValue === 'null' || user.gender === genderValue;

    // 3. Фильтр по навыкам
    const matchesSkills =
      skills.length === 0 ||
      skills.some(
        skill =>
          user.teachSkills.some(s => s.name === skill) ||
          user.learnSkills.some(s => s.name === skill)
      );

    // 4. Фильтр по городу
    const matchesCity = city.length === 0 || city.includes(user.city);

    return matchesLearn && matchesGender && matchesSkills && matchesCity;
  });
};
