import { useEffect } from 'react';
import { useFilters } from './hooks/useFilters';
import { useToogleExpender } from './hooks/useToogleExpender';
import { FilterUI } from '@/widgets/FiltersPanel/ui/filter';

type FilterProps = {
  onActiveChange?:  (isActive:boolean) => void
}

const Filter = ({ onActiveChange }: FilterProps) => {
  const {
    selectFilter,
    handleSelectLearn,
    handleSelectGender,
    handleSelectSkills,
    handleSelectCity,
    countSelectedFilters,
    resetFilters,
  } = useFilters();

  const { showAllCategories, showAllCities, toogleShowAllCategories, toggleShowAllCities } =
    useToogleExpender();

  const counts = countSelectedFilters();

  const isActive = counts > 0;

  useEffect(() => {
    onActiveChange?.(isActive)
  }, [isActive, onActiveChange]
  )

  useEffect(() => {
    console.log('selectFilter changed:', selectFilter);
    console.log('Counts of selected filters:', counts);
  }, [selectFilter]);

  return (
    <FilterUI
      onLearnChange={handleSelectLearn}
      onGenderChange={handleSelectGender}
      onSkillsChange={handleSelectSkills}
      onCityChange={handleSelectCity}
      filter={selectFilter}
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
