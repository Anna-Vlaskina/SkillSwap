import React, { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { Icon } from '../../icon';
import styles from './SearchInput.module.css';

export interface SearchInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  value: string;
  onChange: (value: string) => void;
  onClear?: () => void;
  placeholder?: string;
  activePlaceholder?: string;
  showClearButton?: boolean;
  className?: string;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChange,
  onClear,
  placeholder = 'Искать навык',
  activePlaceholder,
  showClearButton = true,
  className = '',
  disabled = false,
  autoFocus = false,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const currentPlaceholder = isFocused && activePlaceholder ? activePlaceholder : placeholder;
  const showClear = showClearButton && value.length > 0 && !disabled;

  useEffect(() => {
    if (autoFocus) {
      inputRef.current?.focus();
    }
  }, [autoFocus]);

  const handleClear = () => {
    onChange('');
    onClear?.();
    inputRef.current?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape' && value.length > 0) {
      handleClear();
    }
    props.onKeyDown?.(e);
  };

  return (
    <div className={`${styles.wrapper} ${className}`}>
      <div className={styles.inputContainer}>
        <Icon name="search" className={styles.searchIcon} />
        
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={handleKeyDown}
          placeholder={currentPlaceholder}
          disabled={disabled}
          className={styles.input}
          {...props}
        />
        
        {showClear && (
          <button
            type="button"
            onClick={handleClear}
            className={styles.clearButton}
            disabled={disabled}
            aria-label="Очистить"
          >
            <Icon name="cross" />
          </button>
        )}
      </div>
    </div>
  );
};