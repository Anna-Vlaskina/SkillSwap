import React from 'react';
import styles from './allSkills.module.css';

import { mockCategories } from './mock';
import { CategorySection } from '../CategorySection';

const AllSkillsDropDown: React.FC = () => {
  return (
    <div className={styles.dropDownWrapper}>
      {mockCategories.map(category => (
        <CategorySection
          title={category.title}
          icon={category.icon}
          backgroundColor={category.backgroundColor}
          subcategories={category.subcategories}
        />
      ))}
    </div>
  );
};

export default AllSkillsDropDown;
