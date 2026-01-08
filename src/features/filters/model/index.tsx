import FilterUI from '@/features/filter/ui/filter';
import { useState } from 'react';

export type LearnRadio = 'all' | 'wantToLern' | 'canToLern';
export type GenderRadio = 'non' | 'man' | 'women';

const Filter = () => {
  const [city, setSity] = useState<string[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [learn, setLern] = useState<LearnRadio>('all');
  const [gender, setGender] = useState<GenderRadio>('non');

  const selectFilter = {
    city,
    skills,
    learn,
    gender,
  };

  const handleSelectFilter = () => {};

  return <FilterUI />;
};

export default Filter;
