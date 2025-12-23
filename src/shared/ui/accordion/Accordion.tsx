// Компонент AccordionUI — это управляемый (controlled) React‑аккордеон,
// который полностью зависит от внешнего состояния,
// передаваемого через пропсы value и onValueChange.
// Он не хранит состояние внутри себя — он только сообщает родителю,
// что пользователь хочет открыть или закрыть аккордеон.
// Он получает:
// - value — текущее открытое значение
// - id — идентификатор конкретного аккордеона
// - labelText — текст заголовка
// - children — содержимое аккордеона
// - onValueChange — обработчик изменения состояния
// - icon — иконка

import clsx from 'clsx';
import styles from './accordion.module.css';
import { IAccordionUI } from './types';

export const AccordionUI = ({
  children,
  labelText,
  id,
  value,
  onValueChange,
  icon,
}: IAccordionUI) => {
  // Определяем, открыт ли аккордеон
  const isOpen = value === id;

  const toggle = () => {
    onValueChange?.(isOpen ? undefined : id);
  };

  return (
    <div className={styles.accordionRoot}>
      <div className={styles.accordionItem}>
        <button
          type="button"
          className={styles.trigger}
          onClick={toggle}
          aria-expanded={isOpen}
          aria-controls={`${id}-content`}
        >
          <span className={styles.accordionTitle}>{labelText}</span>
          <div
            className={clsx(
              styles.iconContainer,
              isOpen ? styles.accordionOpen : styles.accordionClose
            )}
          >
            {icon && icon}
          </div>
        </button>

        <div
          id={`${id}-content`}
          className={clsx(
            styles.accordionContent,
            isOpen ? styles.accordionContentOpen : styles.accordionContentClose
          )}
        >
          <div className={styles.accordionViewport}>{children}</div>
        </div>
      </div>
    </div>
  );
};
