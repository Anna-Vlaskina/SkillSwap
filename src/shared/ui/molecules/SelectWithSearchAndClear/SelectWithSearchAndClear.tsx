import { useState, useEffect, useRef, ChangeEvent, FC } from 'react';
import { Icon } from '../../icon';
import type { SelectOption } from '../../select/type';
import styles from './SelectWithSearchAndClear.module.css';

export interface SelectWithSearchAndClearProps {
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  error?: boolean;
  disabled?: boolean;
  label?: string;
  emptyMessage?: string;
  className?: string;
  'data-testid'?: string;
}

const SelectWithSearchAndClear: FC<SelectWithSearchAndClearProps> = ({
  value,
  options,
  onChange,
  placeholder = 'Введите или выберите',
  error = false,
  disabled = false,
  label,
  emptyMessage = 'Ничего не найдено',
  className,
  'data-testid': dataTestId,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Инициализация - находим label для текущего value
  useEffect(() => {
    const selectedOption = options.find(opt => opt.value === value);
    setInputValue(selectedOption ? selectedOption.label : value);
  }, [value, options]);

  // Закрытие dropdown при клике вне компонента
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Обработчики событий
  const handleInputFocus = () => !disabled && setIsOpen(true);
  
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    setIsOpen(true);
    
    const exactMatch = options.find(opt => opt.label.toLowerCase() === newValue.toLowerCase());
    onChange(exactMatch ? exactMatch.value : newValue);
  };

  const handleOptionClick = (option: SelectOption) => {
    setInputValue(option.label);
    onChange(option.value);
    setIsOpen(false);
    inputRef.current?.focus();
  };

  const handleClear = () => {
    setInputValue('');
    onChange('');
    inputRef.current?.focus();
  };

  const handleArrowClick = () => !disabled && setIsOpen(!isOpen);

  // Фильтрация опций
  const filteredOptions = options.filter(option =>
    option.label.toLowerCase().includes(inputValue.toLowerCase()) ||
    option.value.toLowerCase().includes(inputValue.toLowerCase())
  );

  // Крестик всегда когда есть текст
  const showClearButton = inputValue && !disabled;
  const showArrow = !isOpen && !inputValue;

  return (
    <div ref={containerRef} className={`${styles.root} ${className || ''}`} data-testid={dataTestId}>
      {label && <label className={styles.label}>{label}</label>}
      
      <div className={`${styles.inputWrapper} ${error ? styles.error : ''} ${disabled ? styles.disabled : ''}`}>
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onFocus={handleInputFocus}
          placeholder={placeholder}
          disabled={disabled}
          className={styles.input}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
        />
        
        <div className={styles.rightIcons}>
          {showClearButton && (
            <button
              type="button"
              className={styles.clearButton}
              onClick={handleClear}
              aria-label="Очистить"
            >
              <Icon name="cross" size={20} />
            </button>
          )}
          
          {/* Стрелочка только когда поле пустое и dropdown закрыт */}
          {showArrow && (
            <div className={styles.arrowIcon} onClick={handleArrowClick}>
              <Icon name="chevron-down" size={20} />
            </div>
          )}
        </div>
      </div>

      {isOpen && (
        <div className={styles.dropdown} role="listbox">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option) => (
              <div
                key={option.value}
                className={`${styles.option} ${value === option.value ? styles.selected : ''}`}
                onClick={() => handleOptionClick(option)}
                role="option"
                aria-selected={value === option.value}
              >
                {option.label}
              </div>
            ))
          ) : (
            <div className={styles.emptyMessage}>{emptyMessage}</div>
          )}
        </div>
      )}
    </div>
  );
};

export default SelectWithSearchAndClear;
