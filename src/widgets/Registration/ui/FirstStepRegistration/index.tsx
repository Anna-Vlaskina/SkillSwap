import React, { useState } from 'react';
import { ButtonUI } from '@/shared/ui/button';
import Input from '@/shared/ui/input/Input';
import { PasswordInputUI } from '@/shared/ui/molecules/password-input';
import Divider from '@/shared/ui/divider/Divider';
import { Icon } from '@/shared/ui/icon';
import styles from './FirstStepRegistration.module.css';

export interface FirstStepRegistrationProps {
  /** Данные формы */
  data: {
    email?: string;
    password?: string;
  };
  /** Ошибки валидации */
  errors?: {
    email?: string;
    password?: string;
    confirmPassword?: string;
  };
  /** Колбэк для обновления данных */
  onChange: (data: { email?: string; password?: string }) => void;
  /** Колбэк для перехода к следующему шагу */
  onNext: () => void;
}

export const FirstStepRegistration: React.FC<FirstStepRegistrationProps> = ({
  data,
  errors,
  onChange,
  onNext,
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleEmailChange = (value: string) => {
    onChange({ ...data, email: value });
  };

  const handlePasswordChange = (value: string) => {
    onChange({ ...data, password: value });
  };

  const handleTogglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  const handleGoogleClick = () => {
    // Логика будет добавлена в следующей задаче
    console.log('Google login clicked');
  };

  const handleAppleClick = () => {
    // Логика будет добавлена в следующей задаче
    console.log('Apple login clicked');
  };

  return (
    <div className={styles.container}>
      <ButtonUI
        variant="outlined"
        fullWidth
        label="Продлжить с Google"
        icon={<Icon name="google" size={24} />}
        iconPosition="left"
        onClick={handleGoogleClick}
        className={styles.socialButton}
      />
      
      <ButtonUI
        variant="outlined"
        fullWidth
        label="Продлжить с Apple"
        icon={<Icon name="apple" size={24} />}
        iconPosition="left"
        onClick={handleAppleClick}
        className={styles.socialButton}
      />

      <Divider />

      <div className={styles.formField}>
        <label className={styles.label}>Email</label>
        <Input
          type="email"
          placeholder="Введите email"
          value={data.email || ''}
          onChange={handleEmailChange}
          error={Boolean(errors?.email)}
          fullWidth
        />
        {errors?.email && <span className={styles.errorMessage}>{errors.email}</span>}
      </div>

      <div className={styles.formField}>
        <PasswordInputUI
          label="Пароль"
          placeholder="Придумайте надёжный пароль"
          value={data.password || ''}
          onChange={handlePasswordChange}
          isPasswordVisible={isPasswordVisible}
          onToggleVisibility={handleTogglePasswordVisibility}
          requirementsText="Пароль должен содержать не менее 8 знаков"
          error={Boolean(errors?.password || errors?.confirmPassword)}
          errorMessage={errors?.password || errors?.confirmPassword}
          toggleButtonAriaLabel={{
            show: 'Показать пароль',
            hide: 'Скрыть пароль',
          }}
        />
      </div>

      <ButtonUI
        variant="filled"
        fullWidth
        label="Далее"
        onClick={onNext}
        className={styles.nextButton}
      />
    </div>
  );
};
