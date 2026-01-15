import React, { useState } from 'react';
import clsx from 'clsx';
import { ButtonUI } from '@/shared/ui/button';
import Input from '@/shared/ui/input/Input';
import { PasswordInputUI } from '@/shared/ui/molecules/password-input';
import { ActionButtons } from '@/shared/ui/molecules/action-buttons';
import Divider from '@/shared/ui/divider/Divider';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';
import styles from './LoginForm.module.css';

export interface LoginFormProps {
  data: {
    email?: string;
    password?: string;
  };
  onChange: (data: { email?: string; password?: string }) => void;
  onGoogleLogin: () => void;
  onAppleLogin: () => void;
  onLogin: () => void;
  onRegister: () => void;
  errors?: string;
  isLoading?: boolean;
  className?: string;
}

export const LoginForm = ({
  data,
  onChange,
  onGoogleLogin,
  onAppleLogin,
  onLogin,
  onRegister,
  errors,
  isLoading = false,
  className,
}: LoginFormProps) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const hasError = Boolean(errors);

  const rootClassName = clsx(
    styles.container,
    hasError ? styles.containerWithError : styles.containerWithoutError,
    className,
  );

  const handleEmailChange = (value: string) => {
    onChange({ ...data, email: value });
  };

  const handlePasswordChange = (value: string) => {
    onChange({ ...data, password: value });
  };

  return (
    <div className={rootClassName}>
      <div className={styles.form}>
        <div className={styles.socialGroup}>
          <ButtonUI
            variant="outlined"
            fullWidth
            label="Продолжить с Google"
            icon={<Icon name="google" size={24} />}
            iconPosition="left"
            onClick={onGoogleLogin}
            disabled={isLoading}
            className={styles.socialButton}
          />

          <ButtonUI
            variant="outlined"
            fullWidth
            label="Продолжить с Apple"
            icon={<Icon name="apple" size={24} />}
            iconPosition="left"
            onClick={onAppleLogin}
            disabled={isLoading}
            className={styles.socialButton}
          />
        </div>

        <Divider />

        <div className={styles.inputs}>
          <div className={styles.formField}>
            <label className={styles.label}>Email</label>
            <Input
              type="email"
              placeholder="Введите email"
              value={data.email || ''}
              onChange={handleEmailChange}
              error={hasError}
              disabled={isLoading}
              fullWidth
            />
          </div>

          <div className={styles.formField}>
            <PasswordInputUI
              label="Пароль"
              placeholder="Введите пароль"
              value={data.password || ''}
              onChange={handlePasswordChange}
              isPasswordVisible={isPasswordVisible}
              onToggleVisibility={() => setIsPasswordVisible((prev) => !prev)}
              toggleButtonAriaLabel={{
                show: 'Показать пароль',
                hide: 'Скрыть пароль',
              }}
              error={hasError}
              disabled={isLoading}
            />
          </div>

          {errors && (
            <div className={styles.commonError} role="alert">
              <Icon
                name="cross"
                size={20}
                color="#ff4d4f"
                className={styles.commonErrorIcon}
              />
              <Text variant="small" className={styles.commonErrorText}>
                {errors}
              </Text>
            </div>
          )}
        </div>
      </div>

      <div className={styles.actions}>
        <ActionButtons
          className={styles.actionButtons}
          layout="vertical"
          gap={12}
          align="center"
          leftButton={{
            label: 'Войти',
            onClick: onLogin,
            variant: 'filled',
            fullWidth: true,
            disabled: isLoading || hasError,
          }}
          rightButton={{
            label: 'Зарегистрироваться',
            onClick: onRegister,
            variant: 'outlined',
            disabled: isLoading,
          }}
        />
      </div>
    </div>
  );
};

export { LoginFormContainer } from './containers/LoginFormContainer';