import type { Step1Data, Step2Data, Step3Data } from './types';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateStep1 = (data: Step1Data): Record<string, string> => {
  const errors: Record<string, string> = {};

  if (!data.email.trim()) {
    errors.email = 'Введите email';
  } else if (!emailRegex.test(data.email.trim())) {
    errors.email = 'Некорректный email';
  }

  if (!data.password) {
    errors.password = 'Введите пароль';
  } else if (data.password.length < 8) {
    errors.password = 'Пароль должен быть не короче 8 символов';
  }

  if (!data.confirmPassword) {
    errors.confirmPassword = 'Подтвердите пароль';
  } else if (data.confirmPassword !== data.password) {
    errors.confirmPassword = 'Пароли не совпадают';
  }

  return errors;
};

export const validateStep2 = (data: Step2Data): Record<string, string> => {
  const errors: Record<string, string> = {};

  // Правильная проверка для SkillSelection[]
  if (!Array.isArray(data.wantToLearn) || data.wantToLearn.length === 0) {
    errors.wantToLearn = 'Выберите хотя бы один навык';
  } else {
    const invalidSkills = data.wantToLearn.filter(
      (skill) => !skill?.name || !skill?.categoryId || !skill?.subcategoryId
    );
    if (invalidSkills.length > 0) {
      errors.wantToLearn = 'Некоторые навыки выбраны некорректно';
    }
  }

  // остальное — опционально (по ТЗ)
  return errors;
};

export const validateStep3 = (data: Step3Data): Record<string, string> => {
  const errors: Record<string, string> = {};

  if (!Array.isArray(data.canTeach) || data.canTeach.length === 0) {
    errors.canTeach = 'Выберите хотя бы один навык';
  } else {
    const invalidSkills = data.canTeach.filter(
      (skill) => !skill?.name || !skill?.categoryId || !skill?.subcategoryId
    );
    if (invalidSkills.length > 0) {
      errors.canTeach = 'Некоторые навыки выбраны некорректно';
    }
  }

  return errors;
};
