import FilterUI from '@/widgets/FiltersPanel/ui/filter';
import { useEffect, useState } from 'react';

export type LearnRadio = 'all' | 'wantToLearn' | 'canTeach';
export type GenderRadio = 'null' | 'male' | 'female';

const Filter = () => {
  const [city, setCity] = useState<string[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [learnValue, setLearnValue] = useState<LearnRadio>('all');
  const [genderValue, setGenderValue] = useState<GenderRadio>('null');

  const selectFilter = {
    city,
    skills,
    learnValue,
    genderValue,
  };

  useEffect(() => {
    // console.log('learn changed:', learnValue);
    // console.log('gender changed:', genderValue);
    console.log('gender changed:', selectFilter.genderValue);
  }, [selectFilter.learnValue, selectFilter.genderValue]);

  const handleSelectLearn = (value: LearnRadio) => setLearnValue(value);
  const handleSelectGender = (value: GenderRadio) => setGenderValue(value);
  const handleSelectSkills = (value: string[]) => setSkills(value);
  const handleSelectCity = (value: string[]) => setCity(value);

  return (
    <FilterUI
      onLearnChange={handleSelectLearn}
      onGenderChange={handleSelectGender}
      onSkillsChange={handleSelectSkills}
      onCityChange={handleSelectCity}
      filter={selectFilter}
    />
  );
};

export default Filter;
