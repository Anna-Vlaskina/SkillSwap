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
  // УБИРАЕМ JS-перестановку кнопок! Используем только CSS для reverse
  const isVertical = layout === 'vertical';
  
  // Определяем, нужно ли менять оси для вертикального layout
  // Для vertical: justify-content работает по вертикали, align-items по горизонтали
  const flexDirection = layout === 'reverse' ? 'row-reverse' : 
                       layout === 'vertical' ? 'column' : 'row';

  // Собираем стили для контейнера
  const containerStyle: React.CSSProperties = {
    display: 'flex',
    width: '100%',
    flexDirection,
    gap: typeof gap === 'string' ? undefined : gap, // Числовой gap в инлайн-стили
  };

  // Добавляем CSS классы для выравнивания
  const containerClasses = [
    styles.container,
    typeof gap === 'string' && styles[`gap-${gap}`], // Строковый gap через CSS классы
    className,
  ]
    .filter(Boolean)
    .join(' ');

  // Для vertical layout меняем логику выравнивания
  let alignItems = align;
  let justifyContent = justify;
  
  if (isVertical) {
    // В vertical режиме:
    // - align-items работает по горизонтали (но обычно хотим stretch для полной ширины)
    // - justify-content работает по вертикали
    // Для упрощения: игнорируем justify в vertical режиме, т.к. обычно нужно только сверху вниз
    alignItems = align;
    // justify-content оставляем как есть, но понимаем, что он работает по вертикали
  }

  // Применяем выравнивание через инлайн-стили для гибкости
  Object.assign(containerStyle, {
    alignItems: getAlignValue(alignItems),
    justifyContent: getJustifyValue(justifyContent),
  });

  // Стили для кнопок
  const leftButtonStyle = {
    minWidth: leftButton.minWidth,
    maxWidth: leftButton.maxWidth,
    flex: leftButton.flex,
  };

  const rightButtonStyle = {
    minWidth: rightButton.minWidth,
    maxWidth: rightButton.maxWidth,
    flex: rightButton.flex,
  };

  // Для вертикального layout кнопки должны быть на всю ширину
  const verticalClass = isVertical ? styles.verticalButton : '';

  return (
    <div 
      className={containerClasses}
      style={containerStyle}
      role="group"
      aria-label="Группа кнопок действий"
    >
      {/* ВАЖНО: кнопки всегда в порядке left, right. Reverse делается через CSS! */}
      <ButtonUI
        label={leftButton.label}
        onClick={leftButton.onClick}
        variant={leftButton.variant || 'outlined'}
        icon={leftButton.icon}
        iconPosition={leftButton.iconPosition}
        fullWidth={isVertical || leftButton.fullWidth}
        disabled={leftButton.disabled}
        className={`${leftButton.className || ''} ${verticalClass}`}
        style={leftButtonStyle}
      />
      
      <ButtonUI
        label={rightButton.label}
        onClick={rightButton.onClick}
        variant={rightButton.variant || 'outlined'}
        icon={rightButton.icon}
        iconPosition={rightButton.iconPosition}
        fullWidth={isVertical || rightButton.fullWidth}
        disabled={rightButton.disabled}
        className={`${rightButton.className || ''} ${verticalClass}`}
        style={rightButtonStyle}
      />
    </div>
  );
};

// Вспомогательные функции для преобразования значений
function getAlignValue(align: string): string {
  switch(align) {
    case 'start': return 'flex-start';
    case 'end': return 'flex-end';
    case 'center': return 'center';
    case 'stretch': return 'stretch';
    default: return 'stretch';
  }
}

function getJustifyValue(justify: string): string {
  switch(justify) {
    case 'start': return 'flex-start';
    case 'end': return 'flex-end';
    case 'center': return 'center';
    case 'space-between': return 'space-between';
    case 'space-around': return 'space-around';
    default: return 'space-between';
  }
}