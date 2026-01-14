import { IApplyFilters } from './types';

export const applyFilters = ({ users, selectFilter }: IApplyFilters) => {
  return users.filter(user => {
    const { learnValue, genderValue, skills, city } = selectFilter;
    return (
      (!learnValue || user.skillCanTeach.name === learnValue) &&
      (!genderValue || user.gender === genderValue) &&
      (!skills.length || skills.includes(user.skillCanTeach.name)) &&
      (!city.length || city.includes(user.location))
    );
  });
};