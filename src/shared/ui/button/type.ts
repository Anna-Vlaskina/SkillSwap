import React from 'react';

/** Пропсы для UI-компонента кнопки */
export interface ButtonProps {
  /** Текст кнопки */
  label: string;
  /** Вариант кнопки: 
   * 'filled' — зеленая кнопка без рамки
   * 'outlined' — прозрачная с зеленой рамкой */
  variant: 'filled' | 'outlined';
  /** Опциональная иконка слева или справа на кнопке */
  icon?: React.ReactNode;
  /** Блоковая кнопка растягивается по ширине контейнера */
  fullWidth?: boolean;
  /** Отключена ли кнопка */
  disabled?: boolean;
  /** Колбек при клике на кнопку */
  onClick?: () => void;
}