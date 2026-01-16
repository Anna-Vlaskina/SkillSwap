import { useMemo, useState } from 'react';
import { TLearnRadio, TGenderRadio } from './types';
import { applyFilters } from '../../lib/applyFilters';
import { User } from '@/entities/User/model';

export const useFilters = (users: User[]) => {
  const [learnValue, setLearnValue] = useState<TLearnRadio>('all');
  const [genderValue, setGenderValue] = useState<TGenderRadio>('null');
  const [skills, setSkills] = useState<string[]>([]);
  const [city, setCity] = useState<string[]>([]);

  const selectFilter = useMemo(
    () => ({ learnValue, genderValue, skills, city }),
    [learnValue, genderValue, skills, city]
  );

  const filteredUsers = useMemo(() => {
    return applyFilters({ users, selectFilter });
  }, [users, selectFilter]);

  const resetFilters = () => {
    setLearnValue('all');
    setGenderValue('null');
    setSkills([]);
    setCity([]);
  };

  const countSelectedFilters = (): number => {
    const countArray: Array<number> = [];
    Object.values(selectFilter).forEach(item => {
      const count = Array.isArray(item) ? item.length : item !== 'all' && item !== 'null' ? 1 : 0;
      countArray.push(+count);
    });

    const sum = countArray.reduce((acc, count) => {
      return acc + count;
    });

    return sum;
  };

  const handleSelectLearn = (value: TLearnRadio) => setLearnValue(value);
  const handleSelectGender = (value: TGenderRadio) => setGenderValue(value);
  const handleSelectSkills = (label: string, checked: boolean) =>
    setSkills(prev =>
      checked ? [...new Set([...prev, label])] : prev.filter(item => item !== label)
    );
  const handleSelectCity = (label: string, checked: boolean) =>
    setCity(prev =>
      checked ? [...new Set([...prev, label])] : prev.filter(item => item !== label)
    );

  return {
    selectFilter,
    handleSelectLearn,
    handleSelectGender,
    handleSelectSkills,
    handleSelectCity,
    countSelectedFilters,
    resetFilters,
    filteredUsers,
  };
};
