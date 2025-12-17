import React from 'react';
import { TagProps } from './type';
import styles from './Tag.module.css';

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