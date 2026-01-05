import React from 'react';
import CategorySection from './CategorySection';

export default {
  title: 'UI/Molecules/CategorySection',
  component: CategorySection,
};

export const soloIcon = () => (
  <CategorySection
    title="Бизнес и карьера"
    icon="palette"
    backgroundColor="#8B5CF6"
    subcategories={['Управление командой', 'Маркетинг и реклама', 'Продажи и переговры']}
  />
);

export const MultiIcon = () => (
  <>
    <CategorySection
      title="Языки"
      icon="global"
      backgroundColor="#EBE5C5"
      subcategories={['Английский', 'Немецкий', 'Французский']}
    />
    <CategorySection
      title="Бизнес и карьера"
      icon="palette"
      backgroundColor="#8B5CF6"
      subcategories={['Управление командой', 'Маркетинг и реклама', 'Продажи и переговры']}
    />
  </>
);
