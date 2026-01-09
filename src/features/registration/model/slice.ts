import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import type { RegistrationState, RegistrationData, Step1Data, Step2Data, Step3Data } from './types';
import { REGISTRATION_STEPS, getInitialRegistrationData } from '../lib/constants';
import { registrationStorage } from '../lib/storage';

const initialState: RegistrationState = {
  currentStep: REGISTRATION_STEPS.STEP_1,
  registrationData: getInitialRegistrationData(),
  isLoading: false,
  error: null,
  validationErrors: {},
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
        void registrationStorage.save({
            currentStep: state.currentStep,
            registrationData: state.registrationData,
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
      void registrationStorage.save({
        currentStep: state.currentStep,
        registrationData: state.registrationData,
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
      void registrationStorage.save({
        currentStep: state.currentStep,
        registrationData: state.registrationData,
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
      void registrationStorage.save({
        currentStep: state.currentStep,
        registrationData: state.registrationData,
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

export const {
  initializeFromStorage,
  setCurrentStep,
  updateStep1Data,
  updateStep2Data,
  updateStep3Data,
  setValidationErrors,
  clearStepValidationErrors,
  setError,
  clearError,
  clearRegistrationData,
  setLoading,
} = registrationSlice.actions;

export const registrationReducer = registrationSlice.reducer;

// Селекторы
export const selectRegistrationState = (state: { registration: RegistrationState }) => state.registration;
export const selectCurrentStep = (state: { registration: RegistrationState }) => state.registration.currentStep;
export const selectRegistrationData = (state: { registration: RegistrationState }) => state.registration.registrationData;
export const selectStep1Data = (state: { registration: RegistrationState }) => state.registration.registrationData.step1;
export const selectStep2Data = (state: { registration: RegistrationState }) => state.registration.registrationData.step2;
export const selectStep3Data = (state: { registration: RegistrationState }) => state.registration.registrationData.step3;
export const selectIsLoading = (state: { registration: RegistrationState }) => state.registration.isLoading;
export const selectError = (state: { registration: RegistrationState }) => state.registration.error;
export const selectValidationErrors = (state: { registration: RegistrationState }) => state.registration.validationErrors;