// src/shared/ui/atoms/heading/Heading.tsx
import React from 'react';
import { HeadingProps } from './types';
import styles from './Heading.module.css';
import { headingHelpers } from '@/shared/lib/helpers/headingHelpers';

export const Heading: React.FC<HeadingProps> = ({
  level,
  children,
  align = 'left',
  truncate,
  className,
  id,
  color,
  fontWeight,
}) => {
  // Исправляем ошибку "Tag cannot be used as a JSX component"
  // Явно указываем, что Tag — это валидный HTML-элемент
  const Tag = `h${level}` as keyof React.JSX.IntrinsicElements;

  const classes = [
    styles.heading,
    styles[`level${level}`],
    styles[align],
    truncate ? styles.truncate : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag
      id={id}
      className={classes}
      style={{
        ...(color && { color }),
        ...(fontWeight && { fontWeight: headingHelpers(fontWeight) }),
      }}
    >
      {children}
    </Tag>
  );
};
