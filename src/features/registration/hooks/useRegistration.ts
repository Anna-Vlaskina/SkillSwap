import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectCurrentStep,
  selectStep1Data,
  selectStep2Data,
  selectStep3Data,
  selectIsLoading,
  selectError,
  selectValidationErrors,
  registrationActions,
} from '../model';
import { validateStep1, validateStep2, validateStep3 } from '../model/validation';
import { registrationApi } from '../api/registationApi';
import { registrationStorage } from '../lib/storage';
import { REGISTRATION_STEPS } from '../lib/constants';
import type { Step1Data, Step2Data, Step3Data } from '../model/types';

export const useRegistration = () => {
  const dispatch = useDispatch();
  
  const currentStep = useSelector(selectCurrentStep);
  const step1Data = useSelector(selectStep1Data);
  const step2Data = useSelector(selectStep2Data);
  const step3Data = useSelector(selectStep3Data);
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectError);
  const validationErrors = useSelector(selectValidationErrors);

  // Инициализация из localStorage при монтировании
  useEffect(() => {
    const stored = registrationStorage.load();
    if (stored) {
      dispatch(registrationActions.initializeFromStorage({
        currentStep: stored.currentStep,
        registrationData: stored.registrationData,
      }));
    }
  }, [dispatch]);

  // Обновление данных шага 1
  const handleUpdateStep1Data = useCallback((data: Partial<Step1Data>) => {
    dispatch(registrationActions.updateStep1Data(data));
    // Очищаем ошибки валидации при изменении данных
    if (validationErrors.step1) {
      dispatch(registrationActions.clearStepValidationErrors(1));
    }
  }, [dispatch, validationErrors.step1]);

  // Обновление данных шага 2
  const handleUpdateStep2Data = useCallback((data: Partial<Step2Data>) => {
    dispatch(registrationActions.updateStep2Data(data));
    // Очищаем ошибки валидации при изменении данных
    if (validationErrors.step2) {
      dispatch(registrationActions.clearStepValidationErrors(2));
    }
  }, [dispatch, validationErrors.step2]);

  // Обновление данных шага 3
  const handleUpdateStep3Data = useCallback((data: Partial<Step3Data>) => {
    dispatch(registrationActions.updateStep3Data(data));
    // Очищаем ошибки валидации при изменении данных
    if (validationErrors.step3) {
      dispatch(registrationActions.clearStepValidationErrors(3));
    }
  }, [dispatch, validationErrors.step3]);

  // Переход на конкретный шаг
  const handleGoToStep = useCallback((step: number) => {
    dispatch(registrationActions.setCurrentStep(step));
  }, [dispatch]);

  // Переход к следующему шагу с валидацией
  const handleGoToNextStep = useCallback(() => {
    if (currentStep === REGISTRATION_STEPS.STEP_1) {
      const errors = validateStep1(step1Data);
      if (Object.keys(errors).length > 0) {
        dispatch(registrationActions.setValidationErrors({ step1: errors }));
        return;
      }
      dispatch(registrationActions.setCurrentStep(REGISTRATION_STEPS.STEP_2));
    } else if (currentStep === REGISTRATION_STEPS.STEP_2) {
      const errors = validateStep2(step2Data);
      if (Object.keys(errors).length > 0) {
        dispatch(registrationActions.setValidationErrors({ step2: errors }));
        return;
      }
      dispatch(registrationActions.setCurrentStep(REGISTRATION_STEPS.STEP_3));
    }
  }, [dispatch, currentStep, step1Data, step2Data]);

  // Переход к предыдущему шагу
  const handleGoToPrevStep = useCallback(() => {
    if (currentStep > REGISTRATION_STEPS.MIN) {
      dispatch(registrationActions.setCurrentStep(currentStep - 1));
    }
  }, [dispatch, currentStep]);

  // Отправка регистрации
  const handleSubmitRegistration = useCallback(async () => {
    // Валидация шага 3
      const errors = validateStep3(step3Data);
      if (Object.keys(errors).length > 0) {
        dispatch(registrationActions.setValidationErrors({ step3: errors }));
        return;
      }

      // Валидация всех шагов перед отправкой
      const step1Errors = validateStep1(step1Data);
      const step2Errors = validateStep2(step2Data);
      
      if (Object.keys(step1Errors).length > 0 || Object.keys(step2Errors).length > 0) {
        dispatch(registrationActions.setValidationErrors({
          step1: step1Errors,
          step2: step2Errors,
          step3: errors,
        }));
        return;
      }

    dispatch(registrationActions.setLoading(true));
    dispatch(registrationActions.clearError());

    try {
      const registrationData = {
        step1: step1Data,
        step2: step2Data,
        step3: step3Data,
      };

      await registrationApi.register(registrationData);
      
      // Очищаем данные после успешной регистрации
      dispatch(registrationActions.clearRegistrationData());
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Произошла ошибка при регистрации';
      dispatch(registrationActions.setError(errorMessage));
    } finally {
      dispatch(registrationActions.setLoading(false));
    }
  }, [dispatch, step1Data, step2Data, step3Data]);

  // Очистка ошибки
  const handleClearError = useCallback(() => {
    dispatch(registrationActions.clearError());
  }, [dispatch]);

  // Очистка всех данных регистрации
  const handleClearRegistrationData = useCallback(() => {
    dispatch(registrationActions.clearRegistrationData());
  }, [dispatch]);

  return {
    // Данные
    currentStep,
    step1Data,
    step2Data,
    step3Data,
    isLoading,
    error,
    validationErrors,
    
    // Методы обновления данных
    updateStep1Data: handleUpdateStep1Data,
    updateStep2Data: handleUpdateStep2Data,
    updateStep3Data: handleUpdateStep3Data,
    
    // Методы навигации
    goToStep: handleGoToStep,
    goToNextStep: handleGoToNextStep,
    goToPrevStep: handleGoToPrevStep,
    
    // Методы регистрации
    submitRegistration: handleSubmitRegistration,
    
    // Методы управления ошибками
    clearError: handleClearError,
    clearRegistrationData: handleClearRegistrationData,
  };
};
