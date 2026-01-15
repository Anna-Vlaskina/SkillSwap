import React from 'react';
import styles from './allSkills.module.css';

import { mockCategories } from './mock';
import { CategorySection } from '../CategorySection';

interface AllSkillsDropDownProps {
  skillsData: any;
}

const AllSkillsDropDown: React.FC<AllSkillsDropDownProps> = ({ skillsData }) => {
  const data = skillsData;

  return (
    <div className={styles.dropDownWrapper}>
      {data.map((category: any) => (
        <CategorySection
          key={category.id}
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