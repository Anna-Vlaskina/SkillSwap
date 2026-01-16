import React from 'react';
import styles from './allSkills.module.css';

import { mockCategories } from './mock';
import { CategorySection } from '../CategorySection';

interface AllSkillsDropDownProps {
  skillsData?: any[];
}

const AllSkillsDropDown: React.FC<AllSkillsDropDownProps> = ({ skillsData }) => {
  const data = Array.isArray(skillsData) ? skillsData : mockCategories;

  return (
    <div className={styles.dropDownWrapper}>
      {data.map((category: any, index: number) => (
        <CategorySection
          key={category.id ?? category.title ?? index}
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