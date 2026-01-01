import { useState, FC } from 'react';
import Select from '../../select/Select';
import { Icon } from '../../icon';
import type { SelectOption } from '../../select/type';
import styles from './SelectWithArrowIcon.module.css';

export interface SelectWithArrowIconProps {
  // Все пропсы базового Select (кроме isOpen/onToggle)
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  error?: boolean;
  disabled?: boolean;

  // Специфичные для молекулы
  label?: string;
  iconPosition?: 'left' | 'right';
  iconSize?: number;
  className?: string;
  'data-testid'?: string;
}

const SelectWithArrowIcon: FC<SelectWithArrowIconProps> = ({
  value,
  options,
  onChange,
  placeholder,
  error,
  disabled,
  label,
  iconPosition = 'right',
  iconSize = 24,
  className,
  'data-testid': dataTestId,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = (newIsOpen: boolean) => {
    if (disabled) return;
    setIsOpen(newIsOpen);
  };

  return (
    <div className={`${styles.root} ${className || ''}`} data-testid={dataTestId}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={`${styles.selectWrapper} ${styles[`icon${iconPosition === 'left' ? 'Left' : 'Right'}`]}`}>
        {iconPosition === 'left' && (
          <div className={`${styles.iconWrapper} ${isOpen ? styles.iconRotated : ''}`}>
            <Icon name="chevron-down" size={iconSize} />
          </div>
        )}
        <Select
          value={value}
          options={options}
          onChange={onChange}
          placeholder={placeholder}
          error={error}
          disabled={disabled}
          isOpen={isOpen}
          onToggle={handleToggle}
          className={styles.select}
        />
        {iconPosition === 'right' && (
          <div className={`${styles.iconWrapper} ${isOpen ? styles.iconRotated : ''}`}>
            <Icon name="chevron-down" size={iconSize} />
          </div>
        )}
      </div>
    </div>
  );
};

export default SelectWithArrowIcon;

