import { LoginData, ValidationResult } from '../model/types';
import { VALIDATION_MESSAGES } from '../lib/constants';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateLogin = (data: LoginData): ValidationResult => {
  const errors: Record<string, string> = {};
  const email = data.email.trim();

  if (!email) {
    errors.email = VALIDATION_MESSAGES.EMAIL_REQUIRED;
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = VALIDATION_MESSAGES.EMAIL_INVALID;
  }

  if (!data.password) {
    errors.password = VALIDATION_MESSAGES.PASSWORD_REQUIRED;
  } else if (data.password.length < 6) {
    errors.password = VALIDATION_MESSAGES.PASSWORD_SHORT;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};