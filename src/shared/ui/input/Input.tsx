import React from 'react';
import styles from './Input.module.css';

interface InputProps {
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
  disabled?: boolean;
  icon?: React.ReactNode;
  fullWidth?: boolean;
}

const Input: React.FC<InputProps> = ({
  placeholder = '',
  value,
  onChange,
  error = false,
  disabled = false,
  icon,
  fullWidth = false,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className={`${styles.container} ${fullWidth ? styles.fullWidth : ''}`}>
      {icon && <div className={styles.iconWrapper}>{icon}</div>}
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`
          ${styles.input}
          ${icon ? styles.inputWithIcon : ''}
          ${error ? styles.error : ''}
          ${disabled ? styles.disabled : ''}
        `}
      />
    </div>
  );
};

export default Input;
