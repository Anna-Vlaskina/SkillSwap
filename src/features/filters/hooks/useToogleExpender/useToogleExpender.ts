import { useState } from 'react';

export const useToogleExpender = () => {
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [showAllCities, setShowAllCities] = useState(false);

  const toogleShowAllCategories = () => setShowAllCategories(prev => !prev);
  const toggleShowAllCities = () => setShowAllCities(prev => !prev);

  return { showAllCategories, showAllCities, toogleShowAllCategories, toggleShowAllCities };
};

