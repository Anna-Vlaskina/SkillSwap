import type { RegistrationData } from "../model/types";
import { REGISTRATION_STORAGE_KEY } from "./constants";
import { fileToBase64, base64ToFile, getMimeTypeFromBase64, getExtensionFromMimeType } from "./imageUtils";
import type { StoredRegistrationPayload, StoredRegistrationData } from "./storageTypes";

/**
 * Конвертирует RegistrationData в формат для хранения в localStorage
 * (File объекты конвертируются в base64 строки)
 */
const toStorableRegistrationData = async (data: RegistrationData): Promise<StoredRegistrationData> => {
  const step2: StoredRegistrationData['step2'] = {
    ...data.step2,
    avatarBase64: undefined,
  };

  const step3: StoredRegistrationData['step3'] = {
    ...data.step3,
    imagesBase64: undefined,
  };

  // Конвертируем avatar в base64, если есть
  if (data.step2.avatar) {
    try {
      step2.avatarBase64 = await fileToBase64(data.step2.avatar);
    } catch (error) {
      console.error('Error converting avatar to base64:', error);
    }
  }

  // Конвертируем images в base64, если есть
  if (data.step3.images) {
    try {
      step3.imagesBase64 = await fileToBase64(data.step3.images);
    } catch (error) {
      console.error('Error converting images to base64:', error);
    }
  }

  return {
    step1: { ...data.step1 },
    step2,
    step3,
  };
};

/**
 * Конвертирует данные из localStorage обратно в RegistrationData
 * (base64 строки конвертируются обратно в File объекты)
 */
const normalizeRegistrationData = (storedData: StoredRegistrationData): RegistrationData => {
  const step2: RegistrationData['step2'] = {
    ...storedData.step2,
    avatar: undefined,
  };

  const step3: RegistrationData['step3'] = {
    ...storedData.step3,
    images: undefined,
  };

  // Конвертируем avatarBase64 обратно в File, если есть
  if (storedData.step2.avatarBase64) {
    try {
      const mimeType = getMimeTypeFromBase64(storedData.step2.avatarBase64);
      const extension = getExtensionFromMimeType(mimeType);
      step2.avatar = base64ToFile(
        storedData.step2.avatarBase64,
        `avatar.${extension}`,
        mimeType
      );
    } catch (error) {
      console.error('Error converting avatarBase64 to File:', error);
    }
  }

  // Конвертируем imagesBase64 обратно в File, если есть
  if (storedData.step3.imagesBase64) {
    try {
      const mimeType = getMimeTypeFromBase64(storedData.step3.imagesBase64);
      const extension = getExtensionFromMimeType(mimeType);
      step3.images = base64ToFile(
        storedData.step3.imagesBase64,
        `image.${extension}`,
        mimeType
      );
    } catch (error) {
      console.error('Error converting imagesBase64 to File:', error);
    }
  }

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
     * Конвертирует File объекты в base64 строки
     */
    async save(payload: { currentStep: number; registrationData: RegistrationData }): Promise<void> {
        try {
            // Конвертируем данные для хранения (File -> base64)
            const storableData = await toStorableRegistrationData(payload.registrationData);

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