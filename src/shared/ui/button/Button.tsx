import React from 'react';
import { ButtonProps, IconPosition } from './type';
import styles from './Button.module.css';

/** * UI-атом "Кнопка"
 * @param label Текст кнопки
 * @param variant Визуальный вариант ('filled' | 'outlined')
 * @param icon Опциональная иконка
 * @param fullWidth Растягивание по ширине
 * @param disabled Отключенное состояние
 * @param onClick Колбек клика
 */
export const ButtonUI: React.FC<ButtonProps> = ({
  label,
  variant,
  icon,
  type = 'button',
  iconPosition = 'left',
  fullWidth = false,
  disabled = false,
  onClick,
  style,
  className,
}) => {
  // Динамическое формирование классов
  const buttonClasses = [
    styles.button,
    styles[variant],
    iconPosition === 'right' ? styles.iconRight : null,
    fullWidth ? styles.fullWidth : null,
    disabled ? styles.disabled : null,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
      style={style}
    >
      {/* Отображение иконки, если она передана */}
      {icon && <span className={styles.iconWrapper}>{icon}</span>}

      {/* Текст кнопки */}
      <span className={styles.label}>{label}</span>
    </button>
  );
};
