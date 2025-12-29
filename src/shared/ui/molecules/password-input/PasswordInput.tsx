import React from 'react';
import Input from '../../input/Input';
import { Icon } from '../../icon';
import styles from './PasswordInput.module.css';
import { PasswordInputProps } from './PasswordInput.type';
// import Eye from '../../../assets/icons/eye.svg';
// import EyeSlash from '../../../assets/icons/eye-slash.svg';

export const PasswordInputUI: React.FC<PasswordInputProps> = ({
  isPasswordVisible,
  toggleButtonAriaLabel,
  onToggleVisibility,
  label,
  requirementsText,
  error,
  errorMessage,
  placeholder = 'Введите пароль',
  ...restInputProps
}) => {
  // Выбирает типа поля ввода в зависимости от стотояния пароля
  const inputType = isPasswordVisible ? 'text' : 'password';
  // Выбор иконки для переключения видимсоти
  const iconName = isPasswordVisible ? 'eye-slash' : 'eye';
  // Доступность
  const buttonAriaLabel = isPasswordVisible
    ? toggleButtonAriaLabel?.hide || 'Скрыть пароль'
    : toggleButtonAriaLabel?.show || 'Показать пароль';

  // Отображение состояния ошибки
  const hasError = Boolean(error);
  const footerText = hasError ? errorMessage : requirementsText;

  return (
    <div className={styles.root}>
      {label && <label className={styles.label}>{label}</label>}
      <Input
        {...restInputProps}
        placeholder={placeholder}
        error={error}
        type={inputType}
        endIcon={
          <button
            type="button"
            onClick={onToggleVisibility}
            aria-label={buttonAriaLabel}
            style={{
              position: 'absolute',
              // Выставил иконку по макету
              top: '7px',
              right: '10px',
              background: 'transparent',
              border: 'none',
              padding: 0,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Icon name={iconName} />
          </button>
        }
      />
      {footerText && (
        <div className={`${styles.footerText} ${hasError ? styles.footerWarningtext : ''}`}>
          {footerText}
        </div>
      )}
    </div>
  );
};
