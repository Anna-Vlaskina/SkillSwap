import type { RegistrationData } from "../model/types";
import { REGISTRATION_STORAGE_KEY } from "./constants";
import type { StoredRegistrationPayload, StoredRegistrationData } from "./storageTypes";

/**
 * Конвертирует RegistrationData в формат для хранения в localStorage
 * (base64 строки уже лежат в data; File не храним в redux)
 */
const toStorableRegistrationData = (data: RegistrationData): StoredRegistrationData => {
  return {
    step1: { ...data.step1 },
    step2: {
      ...data.step2,
      // avatarBase64 уже есть в data.step2
    },
    step3: {
      ...data.step3,
      // imagesBase64 уже есть в data.step3
    },
  };
};

/**
 * Конвертирует данные из localStorage обратно в RegistrationData
 */
const normalizeRegistrationData = (storedData: StoredRegistrationData): RegistrationData => {
  const step2: RegistrationData['step2'] = {
    ...storedData.step2,
  };

  const step3: RegistrationData['step3'] = {
    ...storedData.step3,
    imagesBase64: storedData.step3.imagesBase64,
  };

  return {
    step1: {
      email: storedData.step1?.email ?? '',
      password: storedData.step1?.password ?? '',
      confirmPassword: storedData.step1?.confirmPassword ?? '',
    },
    step2: {
      ...step2,
      wantToLearn: Array.isArray(storedData.step2?.wantToLearn) ? storedData.step2.wantToLearn : [],
    },
    step3: {
      ...step3,
      canTeach: Array.isArray(storedData.step3?.canTeach) ? storedData.step3.canTeach : [],
    },
  };
};


export const registrationStorage = {
    /**
     * Загружает данные регистрации из localStorage
     * Конвертирует base64 строки обратно в File объекты
     */
    load(): { currentStep: number; registrationData: RegistrationData } | null {
        try {
            const raw = localStorage.getItem(REGISTRATION_STORAGE_KEY);
            if (!raw) return null;

            const parsed = JSON.parse(raw) as Partial<StoredRegistrationPayload>;
            if (!parsed.registrationData) return null;

            const currentStep = typeof parsed.currentStep === 'number' ? parsed.currentStep : 1;

            // Нормализуем данные (конвертируем base64 обратно в File)
            const registrationData = normalizeRegistrationData(parsed.registrationData as StoredRegistrationData);

            return { currentStep, registrationData };
        } catch (error) {
            console.error('Error loading registration data from localStorage:', error);
            return null;
        }
    },

    /**
     * Сохраняет данные регистрации в localStorage
     */
    save(payload: { currentStep: number; registrationData: RegistrationData }): void {
        try {
            const storableData = toStorableRegistrationData(payload.registrationData);

            const storable: StoredRegistrationPayload = {
                currentStep: payload.currentStep,
                registrationData: storableData,
            };

            localStorage.setItem(REGISTRATION_STORAGE_KEY, JSON.stringify(storable));
        } catch (error) {
            console.error('Error saving registration data to localStorage:', error);
            // Не пробрасываем ошибку, чтобы не сломать работу приложения
        }
    },

    clear(): void {
        try {
            localStorage.removeItem(REGISTRATION_STORAGE_KEY);
        } catch (error) {
            console.error('Error clearing registration data from localStorage:', error);
        }
    },
};