// SkillGroup.tsx - обновляем компонент
import React from 'react';
import { Heading } from '../heading';
import { Tag } from '../tag';
import styles from './SkillGroup.module.css';
import { SkillGroupProps } from './type';
import type { TagColor } from '../tag/type';

export const SkillGroup: React.FC<SkillGroupProps> = ({
  title,
  skills,
  type = 'another',
  className = '',
  maxTags,
}) => {
  const isLimited = typeof maxTags === 'number';
  const displayedSkills = isLimited ? skills.slice(0, maxTags) : skills;
  const hiddenCount = isLimited ? skills.length - maxTags : 0;

  const containerClasses = `${styles.SkillGroup} ${className}`.trim();

  return (
    <div className={containerClasses}>
      <Heading level={3} className={styles.SkillGroup__title}>
        {title}
      </Heading>

      <div className={styles.SkillGroup__list}>
        {displayedSkills.map((skill, index) => {
          if (typeof skill === 'string') {
            return <Tag key={`${skill}-${index}`} label={skill} color={type} />;
          } else {
            return <Tag key={`${skill.name}-${index}`} label={skill.name} color={skill.color} />;
          }
        })}

        {hiddenCount > 0 && <span className={styles.SkillGroup__counter}>+{hiddenCount}</span>}
      </div>
    </div>
  );
};
