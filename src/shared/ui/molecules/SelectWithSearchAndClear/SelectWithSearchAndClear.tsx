import { useState, useMemo, FC } from 'react';
import Select from '../../select/Select';
import Input from '../../input/Input';
import { Icon } from '../../icon';
import type { SelectOption } from '../../select/type';
import styles from './SelectWithSearchAndClear.module.css';

export interface SelectWithSearchAndClearProps {
  // Все пропсы базового Select (кроме isOpen/onToggle)
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  error?: boolean;
  disabled?: boolean;

  // Специфичные для молекулы
  searchPlaceholder?: string;
  className?: string;
  'data-testid'?: string;
}

const SelectWithSearchAndClear: FC<SelectWithSearchAndClearProps> = ({
  value,
  options,
  onChange,
  placeholder,
  error,
  disabled,
  searchPlaceholder = 'Поиск...',
  className,
  'data-testid': dataTestId,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleToggle = (newIsOpen: boolean) => {
    if (disabled) return;
    setIsOpen(newIsOpen);
    if (!newIsOpen) {
      // Очищаем поиск при закрытии
      setSearchQuery('');
    }
  };

  // Фильтруем опции на основе поискового запроса
  const filteredOptions = useMemo(() => {
    if (!searchQuery.trim()) {
      return options;
    }
    const query = searchQuery.toLowerCase();
    return options.filter(
      (option) =>
        option.label.toLowerCase().includes(query) ||
        option.value.toLowerCase().includes(query)
    );
  }, [options, searchQuery]);

  const handleClear = () => {
    onChange('');
    setSearchQuery('');
  };

  const handleChange = (newValue: string) => {
    onChange(newValue);
    // Очищаем поиск при выборе опции
    setSearchQuery('');
  };

  return (
    <div className={`${styles.root} ${className || ''}`} data-testid={dataTestId}>
      <div className={`${styles.selectContainer} ${value && !disabled ? styles.hasClearButton : ''}`}>
        <Select
          value={value}
          options={filteredOptions}
          onChange={handleChange}
          placeholder={placeholder}
          error={error}
          disabled={disabled}
          isOpen={isOpen}
          onToggle={handleToggle}
          className={styles.select}
        />
        {value && !disabled && (
          <button
            type="button"
            className={styles.clearButton}
            onClick={handleClear}
            aria-label="Очистить выбор"
          >
            <Icon name="cross" size={20} />
          </button>
        )}
      </div>
      {isOpen && (
        <div className={styles.searchContainer}>
          <Input
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder={searchPlaceholder}
            fullWidth
          />
        </div>
      )}
    </div>
  );
};

export default SelectWithSearchAndClear;

