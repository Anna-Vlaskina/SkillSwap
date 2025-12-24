import { FC } from 'react';
import styles from './Toaster.module.css';
import type { ToasterProps } from './type';

/**
 * UI-атом "Toaster" - базовый контейнер для toast-уведомлений
 * 
 * Компонент представляет собой переиспользуемый контейнер, который может
 * оборачивать любой React-контент и отображать его поверх интерфейса.
 * 
 * Компонент не содержит бизнес-логики (таймеров, очередей, состояний уведомлений)
 * и используется как основа для toast-фич.
 * 
 * @param children - React-контент для отображения внутри тостера
 * @param position - Позиция тостера на экране (по умолчанию 'top-right')
 * @param className - Дополнительный класс для кастомной стилизации
 */
const Toaster: FC<ToasterProps> = ({
  children,
  position = 'top-right',
  className,
}) => {
  const positionClass =
  styles[`position_${position}`] ?? styles['position_top-right'];

  const rootClassName = [
    styles.root,
    positionClass,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      className={rootClassName}
      role="region"
      aria-live="polite"
      aria-atomic="false"
    >
      {children}
    </div>
  );
};

export default Toaster;

