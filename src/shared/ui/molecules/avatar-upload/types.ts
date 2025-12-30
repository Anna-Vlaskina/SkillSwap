export type AvatarUploadSize = 'sm' | 'lg';

export interface AvatarUploadProps {
  /** URL изображения аватара */
  avatarUrl?: string;
  /** Колбэк при изменении аватара */
  onChange?: (file: File | null) => void;
  /** Размер аватара */
  size?: AvatarUploadSize;
  /** Имя пользователя для accessibility */
  name?: string;
  /** Состояние загрузки */
  loading?: boolean;
  /** Дополнительные классы */
  className?: string;
  /** Сообщение об ошибке */
  error?: string;
}