import { InputProps } from '../../input/type';

export interface PasswordInputProps extends Omit<InputProps, 'type' | 'endIcon'> {
  /** Видим ли пароль в данный момент (управляется извне) */
  isPasswordVisible: boolean;
  /** Колбэк для переключения видимости (вызывается извне) */
  onToggleVisibility: () => void;
  /** Текст для кнопки переключения видимости */
  toggleButtonAriaLabel?: {
    show: string; // "Показать пароль"
    hide: string; // "Скрыть пароль"
  };
  /** Текст метки над полем */
  label?: string;

  placeholder?: string;

  /** Текст требований к паролю */
  requirementsText?: string;
  /** Состояние ошибки валидации */
  error?: boolean;
  /** Сообщение об ошибке */
  errorMessage?: string;
}
