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
  scrollbarWidth = 8,
  className = '',
}) => {
  // --- Создание классов ---
  const classes = `
    ${styles.scroll}
    ${styles[variant]}
    ${alwaysShowScrollbar ? styles.alwaysShow : ''}
    ${className}`.trim();

  // --- Динамические стилия для скрола ---
  const dynamicStyles = {
    height,
    maxHeight,
    '--scrollbar-width': `${scrollbarWidth}px`,
  } as React.CSSProperties;

  // --- Контент ---
  return (
    <div className={classes} style={dynamicStyles}>
      {children}
    </div>
  );
};
