import type { Step1Data, SkillSelection } from '../model/types';

/**
 * Типы для хранения в localStorage (File объекты заменены на base64 строки)
 */
export interface StoredStep2Data {
  name?: string;
  birthDate?: string;
  gender?: string;
  city?: string;
  wantToLearn: SkillSelection[];
  avatarBase64?: string; // base64 строка вместо File
}

export interface StoredStep3Data {
  about?: string;
  imagesBase64?: string; // base64 строка вместо File
  canTeach: SkillSelection[];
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
