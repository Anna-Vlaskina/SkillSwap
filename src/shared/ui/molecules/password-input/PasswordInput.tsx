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
  value,
  placeholder = 'Введите пароль',
  ...restInputProps
}) => {
  // Выбирает типа поля ввода в зависимости от стотояния пароля
  const inputType = isPasswordVisible ? 'text' : 'password';
  // Выбор иконки для переключения видимсоти
  const iconName = isPasswordVisible ? 'eye-slash' : 'eye';
  // Доступность
  const buttonAriaLabel = isPasswordVisible
    ? toggleButtonAriaLabel?.hide
    : toggleButtonAriaLabel?.show;

  // Текст для foooter и логика ошибки, цвет менсяет и текст, и итпут
  const currentPassword = value || '';
  const hasLengthError = currentPassword.length > 8;
  const hasValidationError = Boolean(error);
  const hasAnyError = hasValidationError || hasLengthError;

  const shouldShowInputError = hasAnyError;

  const shouldShowTextError = hasAnyError;
  const footerText = hasValidationError ? errorMessage : requirementsText;

  return (
    <div className={`${styles.root} ${error ? styles.error : ''}`}>
      {label && <label className={styles.label}>{label}</label>}
      <Input
        {...restInputProps}
        placeholder={placeholder}
        error={shouldShowInputError}
        type={inputType}
        endIcon={
          // Иконка не отображается, понятия не имею почему, всё правильно написано, проверено 3 раза. Может что-то не вижу эллемнтарное
          <Icon
            name={iconName}
            onClick={onToggleVisibility}
            aria-label={buttonAriaLabel}
            role="button"
            className={styles.icon}
            size={20}
            style={{ cursor: 'pointer' }}
          />
        }
      />
      {footerText && (
        <div
          className={`${styles.footerText} ${shouldShowTextError ? styles.footerWarningtext : ''}`}
        >
          {footerText}
        </div>
      )}
    </div>
  );
};
