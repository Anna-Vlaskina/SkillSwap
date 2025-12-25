/* Ипорты */
import React from 'react';
import { SkillCategoriesProps } from './SkillCategories.type';
import styles from './SkillCategories.module.css';

export const SkillCategoriesUI: React.FC<SkillCategoriesProps> = ({
  category,
  subcategory,
  className = '',
}) => {
    /* Проверка на заполнение полей */
  if (!category && !subcategory) {
    return null;
  }

  /* Разделение категорий */
  const skillText =  [category, subcategory].filter(Boolean).join('/');

  /* Рендер */
  return (
    <p className={`${styles.text} ${className}`.trim()} aria-label="Скилы">
      {skillText}
    </p>
  );
};
