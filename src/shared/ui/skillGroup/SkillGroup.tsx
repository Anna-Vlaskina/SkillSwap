import React from 'react';
import { Heading } from '../heading';
import { Tag } from '../tag';
import styles from './SkillGroup.module.css';
import { SkillGroupProps } from './type';

export const SkillGroup: React.FC<SkillGroupProps> = ({
  title,
  skills,
  type = 'can',
  className = '',
  maxTags,
}) => {
  const isLimited = typeof maxTags === 'number';
  const displayedSkills = isLimited ? skills.slice(0, maxTags) : skills;
  const hiddenCount = isLimited ? skills.length - maxTags : 0;

  const containerClasses = `${styles.SkillGroup} ${className}`.trim();

  return (
    <div className={containerClasses}>
      <Heading 
        level={3} 
        className={styles.SkillGroup__title}
        onClick={() => {}} 
      >
        {title}
      </Heading>
      
      <div className={styles.SkillGroup__list}>
        {displayedSkills.map((skill, index) => (
          <Tag 
            key={`${skill}-${index}`} 
            label={skill} 
            color={type} 
          />
        ))}
        
        {hiddenCount > 0 && (
          <span className={styles.SkillGroup__counter}>
            +{hiddenCount}
          </span>
        )}
      </div>
    </div>
  );
};