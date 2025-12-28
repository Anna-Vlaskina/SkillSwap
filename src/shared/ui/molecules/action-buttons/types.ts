// Конфигурация отдельной кнопки
export interface ButtonConfig {
  label: string;                    // Текст на кнопке (обязательно)
  onClick: () => void;             // Обработчик клика (обязательно)
  variant?: 'filled' | 'outlined'; // Стиль кнопки (опционально, по умолчанию outlined)
  disabled?: boolean;              // Отключенное состояние (опционально)
  icon?: React.ReactNode;          // Иконка (опционально)
  iconPosition?: 'left' | 'right'; // Позиция иконки (опционально)
  fullWidth?: boolean;             // Растянуть на всю ширину (опционально)
  className?: string;              // Дополнительные CSS классы (опционально)
  
  // Параметры управления размерами:
  minWidth?: string | number;      // Минимальная ширина (например: 100, '200px', '50%')
  maxWidth?: string | number;      // Максимальная ширина
  flex?: number;                   // Flex-коэффициент для пропорционального распределения
}

  
export interface ActionButtonsProps {
  leftButton: ButtonConfig;        // Конфигурация левой кнопки (обязательно)
  rightButton: ButtonConfig;       // Конфигурация правой кнопки (обязательно)
  
  // Настройки расположения:
  layout?: 'horizontal' | 'vertical' | 'reverse'; // Тип расположения кнопок
  gap?: 'sm' | 'md' | 'lg' | number; // Отступ между кнопками
  
  // Настройки выравнивания:
  align?: 'start' | 'center' | 'end' | 'stretch'; // Вертикальное выравнивание
  justify?: 'start' | 'center' | 'end' | 'space-between' | 'space-around'; // Горизонтальное распределение
  
  className?: string;     
  style?: React.CSSProperties ;         // Дополнительные CSS классы для контейнера (опционально)
}