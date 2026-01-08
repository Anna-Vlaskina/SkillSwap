import React, { useState, useRef, useEffect, useMemo, FC } from 'react';
import { Icon } from '../../icon';
import { CheckBoxUI } from '../../checkbox';
import Input from '../../input/Input';
import type { SelectWithCheckboxesProps } from './types';
import styles from './SelectWithCheckboxes.module.css';

const CheckboxIcon = (
  <Icon name="checkbox-done" size={14} />
);

const SelectWithCheckboxes: FC<SelectWithCheckboxesProps> = ({
  options,
  selectedValues,
  onChange,
  placeholder = 'Выберите значения',
  error = false,
  disabled = false,
  label,
  iconPosition = 'right',
  iconSize = 24,
  className,
  'data-testid': dataTestId,
  showSelectAll = false,
  selectAllLabel = 'Выбрать все',
  maxDisplayedItems,
  searchable = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  // Фильтрация опций по поиску
  const filteredOptions = useMemo(() => {
    if (!searchable || !searchValue) {
      return options;
    }
    const searchLower = searchValue.toLowerCase();
    return options.filter(
      (option) =>
        option.label.toLowerCase().includes(searchLower) ||
        option.value.toLowerCase().includes(searchLower)
    );
  }, [options, searchValue, searchable]);

  // Проверка, все ли элементы выбраны
  const allSelected = useMemo(() => {
    const enabledOptions = filteredOptions.filter((opt) => !opt.disabled);
    return (
      enabledOptions.length > 0 &&
      enabledOptions.every((opt) => selectedValues.includes(opt.value))
    );
  }, [filteredOptions, selectedValues]);

  // Проверка, выбраны ли некоторые элементы
  const someSelected = useMemo(() => {
    const enabledOptions = filteredOptions.filter((opt) => !opt.disabled);
    return (
      enabledOptions.some((opt) => selectedValues.includes(opt.value)) &&
      !allSelected
    );
  }, [filteredOptions, selectedValues, allSelected]);

  // Текст для отображения в триггере
  const displayText = useMemo(() => {
    if (selectedValues.length === 0) {
      return placeholder;
    }
    if (maxDisplayedItems && selectedValues.length > maxDisplayedItems) {
      return `Выбрано: ${selectedValues.length}`;
    }
    const selectedLabels = selectedValues
      .map((val) => options.find((opt) => opt.value === val)?.label)
      .filter(Boolean)
      .slice(0, maxDisplayedItems || selectedValues.length);
    return selectedLabels.join(', ');
  }, [selectedValues, options, placeholder, maxDisplayedItems]);

  // Обработчик переключения открытия/закрытия
  const handleToggle = (newIsOpen: boolean) => {
    if (disabled) return;
    setIsOpen(newIsOpen);
    if (!newIsOpen) {
      setSearchValue('');
    }
  };

  // Обработчик клика вне компонента
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setSearchValue('');
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  // Обработчик выбора/отмены элемента
  const handleOptionToggle = (value: string, checked: boolean) => {
    if (disabled) return;
    const option = options.find((opt) => opt.value === value);
    if (option?.disabled) return;
    const newSelected = checked
      ? [...selectedValues, value]
      : selectedValues.filter((v) => v !== value);
    onChange(newSelected);
  };

  // Обработчик "Выбрать все"
  const handleSelectAll = (checked: boolean) => {
    if (disabled) return;
    const enabledOptions = filteredOptions.filter((opt) => !opt.disabled);
    if (checked) {
      const newValues = [
        ...new Set([...selectedValues, ...enabledOptions.map((opt) => opt.value)]),
      ];
      onChange(newValues);
    } else {
      const enabledValues = enabledOptions.map((opt) => opt.value);
      const newValues = selectedValues.filter((v) => !enabledValues.includes(v));
      onChange(newValues);
    }
  };

  // Обработчик клавиатуры
  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (disabled) return;
    if (event.key === 'Escape') {
      if (isOpen) {
        setIsOpen(false);
        setSearchValue('');
      }
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleToggle(!isOpen);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`${styles.root} ${className || ''}`}
      data-testid={dataTestId}
    >
      {label && <label className={styles.label}>{label}</label>}
      <div
        className={`${styles.selectWrapper} ${
          styles[`icon${iconPosition === 'left' ? 'Left' : 'Right'}`]
        }`}
      >
        {iconPosition === 'left' && (
          <div
            className={`${styles.iconWrapper} ${
              isOpen ? styles.iconRotated : ''
            }`}
          >
            <Icon name="chevron-down" size={iconSize} />
          </div>
        )}
        <button
          type="button"
          className={`${styles.trigger} ${error ? styles.error : ''} ${
            disabled ? styles.disabled : ''
          }`}
          onClick={() => handleToggle(!isOpen)}
          disabled={disabled}
          onKeyDown={handleKeyDown}
          aria-expanded={isOpen}
          aria-haspopup="listbox"
          aria-controls={isOpen ? 'select-checkboxes-dropdown' : undefined}
        >
          <span
            className={
              selectedValues.length > 0 ? styles.value : styles.placeholder
            }
          >
            {displayText}
          </span>
        </button>
        {iconPosition === 'right' && (
          <div
            className={`${styles.iconWrapper} ${
              isOpen ? styles.iconRotated : ''
            }`}
          >
            <Icon name="chevron-down" size={iconSize} />
          </div>
        )}
      </div>

      {isOpen && (
        <div
          className={styles.dropdown}
          id="select-checkboxes-dropdown"
          role="listbox"
        >
          {searchable && (
            <div className={styles.searchContainer}>
              <div className={styles.searchInputWrapper}>
                <Input
                  type="text"
                  placeholder="Поиск..."
                  value={searchValue}
                  onChange={setSearchValue}
                  fullWidth
                />
              </div>
            </div>
          )}

          {showSelectAll && filteredOptions.filter((opt) => !opt.disabled).length > 0 && (
            <div className={styles.selectAllContainer}>
              <CheckBoxUI
                id="select-all-checkbox"
                checked={allSelected}
                onChange={handleSelectAll}
                icon={CheckboxIcon}
              />
              <label
                htmlFor="select-all-checkbox"
                className={styles.selectAllLabel}
              >
                {selectAllLabel}
              </label>
            </div>
          )}

          {filteredOptions.length === 0 ? (
            <div className={styles.emptyMessage}>Ничего не найдено</div>
          ) : (
            <ul className={styles.optionsList}>
              {filteredOptions.map((option) => {
                const isChecked = selectedValues.includes(option.value);
                const isDisabled = option.disabled || disabled;
                return (
                  <li
                    key={option.value}
                    className={`${styles.option} ${
                      isDisabled ? styles.optionDisabled : ''
                    }`}
                    role="option"
                    aria-selected={isChecked}
                    aria-disabled={isDisabled}
                  >
                    <CheckBoxUI
                      id={`checkbox-${option.value}`}
                      checked={isChecked}
                      onChange={(checked) =>
                        !isDisabled && handleOptionToggle(option.value, checked)
                      }
                      icon={CheckboxIcon}
                    />
                    <label
                      htmlFor={`checkbox-${option.value}`}
                      className={styles.optionLabel}
                      onClick={(e) => {
                        if (isDisabled) {
                          e.preventDefault();
                        }
                      }}
                    >
                      {option.label}
                    </label>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
};

export default SelectWithCheckboxes;

