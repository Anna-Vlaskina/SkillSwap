import React from 'react';

export type IconPosition = 'left' | 'right';
export type ButtonHTMLType = 'button' | 'submit' | 'reset';
/** Пропсы для UI-компонента кнопки */
export interface ButtonProps {
  /** Текст кнопки */
  label: string;
  /** Вариант кнопки: 
   * 'filled' — зеленая кнопка без рамки
   * 'outlined' — белая кнопка с зеленой рамкой
   * 'outlined-no-border' - белая кнопка без рамки */
      
  variant: 'filled' | 'outlined' | 'outlined-no-border';
  /** Опциональная иконка слева или справа на кнопке */
  icon?: React.ReactNode;
  type?: ButtonHTMLType;
  iconPosition?: IconPosition;
  /** Блоковая кнопка растягивается по ширине контейнера */
  fullWidth?: boolean;
  /** Отключена ли кнопка */
  disabled?: boolean;
  /** Колбек при клике на кнопку */
  onClick?: () => void;
  style?: React.CSSProperties;
  className?: string;
}