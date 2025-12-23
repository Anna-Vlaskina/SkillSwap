import React from 'react';
import { SkillTitleProps } from './type';
import styles from './SkillTitle.module.css';

export const SkillTitle: React.FC<SkillTitleProps> = ({ 
  text, 
  className = '' 
}) => {
  return (
    <h3 
      className={`${styles.skillTitle} ${className}`}
      title={text} 
    >
      {text}
    </h3>
  );
};