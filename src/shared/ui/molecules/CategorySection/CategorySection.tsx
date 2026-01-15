import React from 'react';
import { CategorySectionProps } from './type';
import { Heading } from '../../heading';
import { CategoryIcon } from '../../categoryIcon';
import { Text } from '../../text';
import styles from './CategorySection.module.css';

const CategorySection: React.FC<CategorySectionProps> = ({
  title,
  icon,
  backgroundColor,
  subcategories,
  className = '',
}) => {
  return (
    <div className={styles.categorySection}>
      <div className={styles.containerWrapper}>
        <div>
          <CategoryIcon icon={icon} backgroundColor={backgroundColor} />
        </div>
        <div className={styles.categories__wrapper}>
          <Heading level="2">{title}</Heading>
          <div className={styles.subcategories}>
            {subcategories.map((subcategory: any, index) => {
              const label =
                typeof subcategory === 'string'
                  ? subcategory
                  : subcategory?.title ?? subcategory?.name ?? '';

              return (
                <Text color="var(--text-color)" key={subcategory?.id ?? label ?? index}>
                  {label}
                </Text>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategorySection;
