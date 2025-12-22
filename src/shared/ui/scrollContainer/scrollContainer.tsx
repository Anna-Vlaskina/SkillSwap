// --- Импорты ---
import React from 'react';
import { IScrollContainerUI } from './type';
import styles from './scrollContainer.module.css';

export const ScrollContainerUI: React.FC<IScrollContainerUI> = ({
  children,
  variant,
  height,
  maxHeight,
  alwaysShowScrollbar = false,
  scrollbarWidth, // Значение берётся из --variant-width
  className = '',
}) => {
  // --- Создание классов ---
  const classes = `
    ${styles.scroll}
    ${styles[variant]}
    ${alwaysShowScrollbar ? styles.alwaysShow : ''}
    ${className}`.trim();

  // --- Динамические стилия для скрола ---
  const dynamicStyles: React.CSSProperties &  {
    '--scrollbar-width'?: string;
  } = {
    height,
    maxHeight,
    '--scrollbar-width': scrollbarWidth ? `${scrollbarWidth}px` : undefined,
  };

  // --- Контент ---
  return (
    <div className={classes} style={dynamicStyles} aria-label='Скролл' tabIndex={0}>
      {children}
    </div>
  );
};
