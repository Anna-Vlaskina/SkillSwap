import React from 'react';
import { TagProps } from './type';
import styles from './tag.module.css';

export const Tag: React.FC<TagProps> = ({
  label,
  color = 'another',
}) => {
  const tagClass = `${styles.tag} ${styles[color] || styles.another}`.trim();

  return (
    <span className={tagClass}>
      {label}
    </span>
  );
};