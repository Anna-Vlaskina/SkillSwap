import React from 'react';
import { CategoryIconProps } from './type';
import { iconComponents } from '../icon';
import styles from './CategoryIcon.module.css';

const CategoryIcon: React.FC<CategoryIconProps> = ({ icon, backgroundColor, className = '' }) => {
  const IconComponent = iconComponents[icon] ?? iconComponents.book;

  return (
    <div className={`${styles.categoryIcon} ${className}`} style={{ backgroundColor }}>
      <div className={styles.icon}>
        {IconComponent ? <IconComponent /> : null}
      </div>
    </div>
  );
};

export default CategoryIcon;
