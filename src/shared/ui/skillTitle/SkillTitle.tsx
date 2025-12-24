import React from 'react';
import { SkillTitleProps } from './type';
import styles from './SkillTitle.module.css';

export const SkillTitle: React.FC<SkillTitleProps> = ({ 
  title, 
  className = '' 
}) => {
  return (
    <h3 
      className={`${styles.skillTitle} ${className}`}
      title={title} 
    >
      {title}
    </h3>
  );
};