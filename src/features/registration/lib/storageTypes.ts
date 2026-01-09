import type { Step1Data } from '../model/types';

/**
 * Типы для хранения в localStorage (File объекты заменены на base64 строки)
 */
export interface StoredStep2Data {
  name?: string;
  birthDate?: string;
  gender?: string;
  city?: string;
  wantToLearn: string[];
  avatarBase64?: string; // base64 строка вместо File
}

export interface StoredStep3Data {
  description?: string;
  bio?: string;
  imagesBase64?: string; // base64 строка вместо File
  canTeach: string[];
}

export interface StoredRegistrationData {
  step1: Step1Data;
  step2: StoredStep2Data;
  step3: StoredStep3Data;
}

export interface StoredRegistrationPayload {
  currentStep: number;
  registrationData: StoredRegistrationData;
}
