// 1. Данные для каждого шага
export interface Step1Data {
  email: string;
  password: string;
  confirmPassword: string;
}

export interface Step2Data {
  name?: string;
  birthDate?: string;
  gender?: string;
  city?: string;
  wantToLearn: string[];
  avatar?: File;
}

export interface Step3Data {
  about?: string;
  images?: File;
  canTeach: string[];
}

// 2. Все данные регистрации
export interface RegistrationData {
  step1: Step1Data;
  step2: Step2Data;
  step3: Step3Data;
}

// 3. Ответ после регистрации
export interface RegistrationResponse {
  userId: number;
}

// 3. Состояние в Redux
export interface RegistrationState {
  currentStep: number;
  registrationData: RegistrationData;
  isLoading: boolean;
  error: string | null;
  validationErrors: {
    step1?: Record<string, string>;
    step2?: Record<string, string>;
    step3?: Record<string, string>;
  };
}