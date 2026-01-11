import { useState } from 'react';
import { TLearnRadio, TGenderRadio } from './types';

export const useFilters = () => {
  const [learnValue, setLearnValue] = useState<TLearnRadio>('all');
  const [genderValue, setGenderValue] = useState<TGenderRadio>('null');
  const [skills, setSkills] = useState<string[]>([]);
  const [city, setCity] = useState<string[]>([]);

  const selectFilter = {
    learnValue,
    genderValue,
    skills,
    city,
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
  };
};