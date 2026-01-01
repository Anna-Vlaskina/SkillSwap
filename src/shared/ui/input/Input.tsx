import React from 'react';
import styles from './Input.module.css';
import { InputProps } from './type';

const Input: React.FC<InputProps> = ({
  placeholder = '',
  value,
  onChange,
  error = false,
  disabled = false,
  endIcon,
  icon,
  type = 'text',
  fullWidth = false,
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  return (
    <div className={`${styles.container} ${fullWidth ? styles.fullWidth : ''}`}>
      {icon && <div className={styles.iconWrapper}>{icon}</div>}
      <input
        type={type}
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`
          ${styles.input}
          ${icon ? styles.inputWithIcon : ''}
          ${endIcon ? styles.inputWithEndIcon : ''} 
          ${error ? styles.error : ''}
          ${disabled ? styles.disabled : ''}
        `}
      />
      {endIcon && <div className={styles.endIconWrapper}>{endIcon}</div>}
    </div>
  );
};

export default Input;
