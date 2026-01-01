import { useMemo, useRef, FC, useEffect } from 'react';
import styles from './Select.module.css';
import type { SelectProps } from './type';

const Select: FC<SelectProps> = ({
  value,
  options,
  placeholder = 'Выберите значение',
  error = false,
  disabled = false,
  onChange,
  isOpen,
  onToggle,
  className,
  'data-testid': dataTestId,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const selectedOption = useMemo(
    () => options.find((o) => o.value === value),
    [options, value]
  );
  const text = selectedOption ? selectedOption.label : placeholder;

  const handleToggle = () => {
    if (disabled) return;
    onToggle(!isOpen);
  };

  const handleClose = (event: PointerEvent) => {
    const root = rootRef.current;
    if (root) {
      const isInside = root.contains(event.target as Node);
      if (!isInside) onToggle(false);
    }
  };

  const keyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    if (event.key === 'Escape') {
      if (isOpen) onToggle(false);
    }
    if (event.key === 'Enter') {
      event.preventDefault();
      handleToggle();
    }
    if (event.key === ' ') {
      event.preventDefault();
      handleToggle();
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener('pointerdown', handleClose);
    return () => {
      document.removeEventListener('pointerdown', handleClose);
    };
  }, [isOpen]);

  const handleOptionClick = (optionValue: string) => {
    onChange(optionValue);
    onToggle(false);
  };

  return (
    <div
      ref={rootRef}
      className={`${styles.root} ${className || ''} ${error ? styles.error : ''} ${disabled ? styles.disabled : ''}`}
      data-testid={dataTestId}
    >
      <button
        className={styles.trigger}
        type="button"
        onClick={handleToggle}
        disabled={disabled}
        onKeyDown={keyDown}
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls={isOpen ? 'select-dropdown' : undefined}
      >
        <span className={selectedOption ? styles.value : styles.placeholder}>
          {text}
        </span>
      </button>
      {isOpen && (
        <ul className={styles.dropdown} id="select-dropdown" role="listbox">
          {options.map((option) => (
            <li
              className={`${styles.option} ${
                option.value === value ? styles.optionSelected : ''
              }`}
              key={option.value}
              onClick={() => handleOptionClick(option.value)}
              role="option"
              aria-selected={option.value === value}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Select;