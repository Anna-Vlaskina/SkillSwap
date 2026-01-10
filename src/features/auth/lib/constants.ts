export const STORAGE_KEYS = {
  AUTH_TOKEN: 'skillswap_token',
  AUTH_USER_ID: 'skillswap_auth_user_id',
} as const;

export const ERROR_MESSAGES = {
  INVALID_CREDENTIALS: 'Неверный email или пароль',
  USER_NOT_FOUND: 'Пользователь не найден',
  EMAIL_TAKEN: 'Этот email уже занят',
  NETWORK_ERROR: 'Ошибка соединения',
} as const;

export const VALIDATION_MESSAGES = {
  EMAIL_REQUIRED: 'Введите email',
  EMAIL_INVALID: 'Неверный формат email',
  PASSWORD_REQUIRED: 'Введите пароль',
  PASSWORD_SHORT: 'Минимум 6 символов',
} as const;
