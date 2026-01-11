// import FilterUI from '@/widgets/FiltersPanel/ui/filter';
// import { useEffect } from 'react';
// import { useFilters } from './hooks/useFilters/useFilters';
// import { useToogleExpender } from './hooks/useToogleExpender/useToogleExpender';

// const Filter = () => {
//   const {
//     selectFilter,
//     handleSelectLearn,
//     handleSelectGender,
//     handleSelectSkills,
//     handleSelectCity,
//   } = useFilters();

//   const {
//     showAllCategories, 
//     showAllCities, 
//     toogleShowAllCategories, 
//     toggleShowAllCities
//   } = useToogleExpender();

//   useEffect(() => {
//     console.log('selectFilter changed:', selectFilter);
//   }, [selectFilter]);

//   return (
//     <FilterUI
//       onLearnChange={handleSelectLearn}
//       onGenderChange={handleSelectGender}
//       onSkillsChange={handleSelectSkills}
//       onCityChange={handleSelectCity}
//       filter={selectFilter}
//       showAllCategories={showAllCategories}
//       toogleShowAll={toogleShowAllCategories}
//       showAllCities={showAllCities}
//       toggleShowAllCities={toggleShowAllCities}
//     />
//   );
// };

// export default Filter;
