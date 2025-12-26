import React from 'react';
import { ButtonUI } from '../../button';
import { ActionButtonsProps } from './types';
import styles from './ActionButtons.module.css';

export const ActionButtons: React.FC<ActionButtonsProps> = ({
    leftButton,
  rightButton,
  layout = 'horizontal',
  gap = 'md',
  align = 'stretch',
  justify = 'space-between',
  className,

}) => {

    // Определяем порядок кнопок в зависимости от layout
  const [firstButton, secondButton] = layout === 'reverse' 
  ? [rightButton, leftButton]   // Обратный порядок
  : [leftButton, rightButton];  // Стандартный порядок

// Функция для создания стилей кнопки
const getButtonStyle = (config: ButtonConfig) => ({
  minWidth: config.minWidth,
  maxWidth: config.maxWidth,
  flex: config.flex,
});

// Применяем стили к кнопкам
const firstStyle = getButtonStyle(firstButton);
const secondStyle = getButtonStyle(secondButton);

// Собираем CSS классы для контейнера
const containerClasses = [
  styles.container,
  styles[`layout-${layout}`],
  styles[`align-${align}`],
  styles[`justify-${justify}`],
  styles[`gap-${gap}`],
  className,
]
  .filter(Boolean)
  .join(' ');

// Проверяем вертикальный ли layout
const isVertical = layout === 'vertical';

    return (
        <div 
      className={containerClasses}
      role="group"
      aria-label="Группа кнопок действий"
    >
            <ButtonUI
        label={firstButton.text}
        onClick={firstButton.onClick}
        variant={firstButton.variant || 'outlined'}
        icon={firstButton.icon}
        iconPosition={firstButton.iconPosition}
        fullWidth={isVertical || firstButton.fullWidth}
        disabled={firstButton.disabled}
        className={firstButton.className}
        style={firstStyle}
      />
      
      <ButtonUI
        label={secondButton.text}
        onClick={secondButton.onClick}
        variant={secondButton.variant || 'outlined'}
        icon={secondButton.icon}
        iconPosition={secondButton.iconPosition}
        fullWidth={isVertical || secondButton.fullWidth}
        disabled={secondButton.disabled}
        className={secondButton.className}
        style={secondStyle}
      />
        </div>
    )
}
