import { useEffect } from 'react';
import { useToogleExpender } from './hooks/useToogleExpender';
import { FilterUI } from '@/widgets/FiltersPanel/ui/filter';
import { ISelectedFilter } from '@/widgets/FiltersPanel/types';
import { TLearnRadio, TGenderRadio } from './hooks/useFilters/types';

// type FilterProps = {
//   onActiveChange?: (isActive: boolean) => void;
//   filter: Record<string, any>;
//   resetFilters?: () => void;
//   counter: number;
// };

export interface FilterProps {
  filter: ISelectedFilter;
  onLearnChange: (value: TLearnRadio) => void;
  onGenderChange: (value: TGenderRadio) => void;
  onSkillsChange: (label: string, checked: boolean) => void;
  onCityChange: (label: string, checked: boolean) => void;
  resetFilters: () => void;
  // counter: number;
  onActiveChange?: (isActive: boolean) => void;
  countSelectedFilters: () => number;
}

const Filter = ({
  filter,
  onLearnChange,
  onGenderChange,
  onSkillsChange,
  onCityChange,
  resetFilters,
  countSelectedFilters,
  onActiveChange,
}: FilterProps) => {
  const { showAllCategories, showAllCities, toogleShowAllCategories, toggleShowAllCities } =
    useToogleExpender();

  const counts = countSelectedFilters();

  const isActive = counts > 0;

  useEffect(() => {
    onActiveChange?.(isActive);
  }, [isActive, onActiveChange]);

  useEffect(() => {
    console.log('Counts of selected filters:', counts);
  }, []);

  return (
    <FilterUI
      onLearnChange={onLearnChange}
      onGenderChange={onGenderChange}
      onSkillsChange={onSkillsChange}
      onCityChange={onCityChange}
      filter={filter}
      showAllCategories={showAllCategories}
      toogleShowAll={toogleShowAllCategories}
      showAllCities={showAllCities}
      toggleShowAllCities={toggleShowAllCities}
      counter={counts}
      resetFilters={resetFilters}
    />
  );
};

export default Filter;
