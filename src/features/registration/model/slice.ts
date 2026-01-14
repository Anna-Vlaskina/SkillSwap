import { createSlice, PayloadAction, current } from '@reduxjs/toolkit';
import { RegistrationState, RegistrationData, Step1Data, Step2Data, Step3Data } from './types';
import { REGISTRATION_STEPS, getInitialRegistrationData } from '../lib/constants';
import { registrationStorage } from '../lib/storage';

const initialState: RegistrationState = {
  currentStep: REGISTRATION_STEPS.STEP_1,
  registrationData: getInitialRegistrationData(),
  isLoading: false,
  error: null,
  validationErrors: {},
};

const snapshotRegistrationData = (draft: RegistrationData): RegistrationData => {
  // `current()` гарантирует, что мы больше не держим ссылок на immer-proxy,
  // которые отзываются после завершения reducer.
  const snap = current(draft) as RegistrationData;

  return {
    step1: { ...snap.step1 },
    step2: {
      ...snap.step2,
      wantToLearn: (snap.step2.wantToLearn || []).map((s) => ({ ...s })),
    },
    step3: {
      ...snap.step3,
      canTeach: (snap.step3.canTeach || []).map((s) => ({ ...s })),
    },
  };
};

type InitializePayload = {
  currentStep: number;
  registrationData: RegistrationData;
};

const registrationSlice = createSlice({
  name: 'registration',
  initialState,
  reducers: {
    /**
     * Установка состояния загрузки
     */
    setLoading(state, action: PayloadAction<boolean>) {
      state.isLoading = action.payload;
    },
    initializeFromStorage(state, action: PayloadAction<InitializePayload>) {
      state.currentStep = action.payload.currentStep;
      state.registrationData = action.payload.registrationData;
      state.error = null;
      state.validationErrors = {};
    },

    /**
     * Переход на конкретный шаг
     */
    setCurrentStep(state, action: PayloadAction<number>) {
        const requestedStep = action.payload;
        const nextStep = Math.min(
            REGISTRATION_STEPS.MAX,
            Math.max(REGISTRATION_STEPS.MIN, requestedStep)
        );

        state.currentStep = nextStep;

        // Асинхронное сохранение (не блокируем reducer)
        const currentStep = state.currentStep;
        const registrationData = snapshotRegistrationData(state.registrationData);
        void registrationStorage.save({
            currentStep,
            registrationData,
        });
    },

    /**
     * Обновление данных шага 1 (email/password/confirmPassword)
     */
    updateStep1Data(state, action: PayloadAction<Partial<Step1Data>>) {
      state.registrationData.step1 = {
        ...state.registrationData.step1,
        ...action.payload,
      };
      // Асинхронное сохранение (не блокируем reducer)
      const currentStep = state.currentStep;
      const registrationData = snapshotRegistrationData(state.registrationData);
      void registrationStorage.save({
        currentStep,
        registrationData,
      });
    },

    /**
     * Обновление данных шага 2 (профиль)
     */
    updateStep2Data(state, action: PayloadAction<Partial<Step2Data>>) {
      state.registrationData.step2 = {
        ...state.registrationData.step2,
        ...action.payload,
      };
      // Асинхронное сохранение (не блокируем reducer)
      const currentStep = state.currentStep;
      const registrationData = snapshotRegistrationData(state.registrationData);
      void registrationStorage.save({
        currentStep,
        registrationData,
      });
    },

    /**
     * Обновление данных шага 3
     */
    updateStep3Data(state, action: PayloadAction<Partial<Step3Data>>) {
      state.registrationData.step3 = {
        ...state.registrationData.step3,
        ...action.payload,
      };
      // Асинхронное сохранение (не блокируем reducer)
      const currentStep = state.currentStep;
      const registrationData = snapshotRegistrationData(state.registrationData);
      void registrationStorage.save({
        currentStep,
        registrationData,
      });
    },

    /**
     * Установка ошибок валидации
     */
    setValidationErrors(state, action: PayloadAction<RegistrationState['validationErrors']>) {
      state.validationErrors = action.payload
    },

    /**
     * Очистка ошибок валидации конкретного шага
     */
    clearStepValidationErrors(state, action: PayloadAction<1 | 2 | 3>) {
      const step = action.payload;
      switch (step) {
        case 1:
          delete state.validationErrors.step1;
          break;
        case 2:
          delete state.validationErrors.step2;
          break;
        case 3:
          delete state.validationErrors.step3;
          break;
      }
    },

    /**
     * Глобальная ошибка (например, "email занят")
     */
    setError(state, action: PayloadAction<string>) {
      state.error = action.payload;
    },

    clearError(state) {
      state.error = null;
    },

    /**
     * Полный сброс регистрации + очистка localStorage
     */
    clearRegistrationData(state) {
      state.currentStep = initialState.currentStep;
      state.registrationData = initialState.registrationData;
      state.isLoading = initialState.isLoading;
      state.error = initialState.error;
      state.validationErrors = initialState.validationErrors;
      registrationStorage.clear();
    },
  },
});

export const registrationReducer = registrationSlice.reducer;
export const registrationActions = registrationSlice.actions;

type RootState = {
  registration: RegistrationState;
};

export const selectRegistrationState = (state: RootState): RegistrationState => state.registration;
export const selectCurrentStep = (state: RootState) => state.registration.currentStep;
export const selectRegistrationData = (state: RootState) => state.registration.registrationData;
export const selectStep1Data = (state: RootState) => state.registration.registrationData.step1;
export const selectStep2Data = (state: RootState) => state.registration.registrationData.step2;
export const selectStep3Data = (state: RootState) => state.registration.registrationData.step3;
export const selectIsLoading = (state: RootState) => state.registration.isLoading;
export const selectError = (state: RootState) => state.registration.error;
export const selectValidationErrors = (state: RootState) => state.registration.validationErrors;