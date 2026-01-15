import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ProgressIndicator } from '@/shared/ui/progressindicator';
import { IllustrationBlock } from '@/shared/ui/illustration-block';
import { FirstStepRegistration } from '@/widgets/Registration/ui/FirstStepRegistration';
import { SecondStepRegistration } from '@/widgets/Registration/ui/SecondStepRegistration';
import { ThirdStepRegistration } from '@/widgets/Registration/ui/ThirdStepRegistration';
import { useRegistration, type RegistrationData, type SkillSelection } from '@/features/registration';
import { REGISTRATION_STEPS } from '@/features/registration/lib/constants';
import styles from './RegistrationWizard.module.css';

import lightBulbImage from '@/shared/assets/images/light-bulb.png';
import userInfoImage from '@/shared/assets/images/user-info.png';
import schoolBoardImage from '@/shared/assets/images/school-board.png';

export interface RegistrationWizardProps {
  /** Начальный шаг (1, 2, 3) */
  initialStep?: number;
  /** Колбек при успешной регистрации */
  onRegistrationComplete?: (data: RegistrationData) => void;
  /** Колбек при отмене регистрации */
  onCancel?: () => void;
}

// Настройки иллюстраций для каждого шага
const STEP_ILLUSTRATIONS = [
  {
    image: {
      src: lightBulbImage,
      alt: 'BulbLogo',
      width: 300,
      height: 300,
    },
    title: 'Добро пожаловать в SkillSwap!',
    description: 'Присоединяйтесь к SkillSwap и обменивайтесь знаниями и навыками с другими людьми',
  },
  {
    image: {
      src: userInfoImage,
      alt: 'UserLogo',
      width: 300,
      height: 300,
    },
    title: 'Расскажите немного о себе',
    description: 'Это поможет другим людям лучше вас узнать, чтобы выбрать для обмена',
  },
  {
    image: {
      src: schoolBoardImage,
      alt: 'schoolBoardImageLogo',
      width: 300,
      height: 300,
    },
    title: 'Укажите, чем вы готовы поделиться',
    description: 'Так другие люди смогут увидеть ваши предложения и предложить вам обмен!',
  },
];

export const RegistrationWizard: React.FC<RegistrationWizardProps> = ({
  initialStep = 1,
  onRegistrationComplete,
  onCancel,
}) => {
  const {
    currentStep,
    step1Data,
    step2Data,
    step3Data,
    isLoading,
    error,
    validationErrors,
    updateStep1Data,
    updateStep2Data,
    updateStep3Data,
    goToNextStep,
    goToPrevStep,
    goToStep,
    submitRegistration,
    clearError,
  } = useRegistration();

  const [thirdStepUi, setThirdStepUi] = useState({
    skillName: step3Data.canTeach?.[0]?.name || '',
    categoryId: step3Data.canTeach?.[0]?.categoryId,
    subcategoryId: step3Data.canTeach?.[0]?.subcategoryId,
    description: step3Data.about || '',
    image: undefined as string | undefined,
    imagesBase64: step3Data.imagesBase64,
  });
  const hasEditedThirdStep = useRef(false);

  const pendingRegistration = useRef<RegistrationData | null>(null);
  const [isSubmitRequested, setIsSubmitRequested] = useState(false);

  useEffect(() => {
    goToStep(initialStep);
  }, [initialStep, goToStep]);

  useEffect(() => {
    if (currentStep !== REGISTRATION_STEPS.STEP_3) {
      hasEditedThirdStep.current = false;
      return;
    }
    if (hasEditedThirdStep.current) {
      return;
    }
    setThirdStepUi({
      skillName: step3Data.canTeach?.[0]?.name || '',
      categoryId: step3Data.canTeach?.[0]?.categoryId,
      subcategoryId: step3Data.canTeach?.[0]?.subcategoryId,
      description: step3Data.about || '',
      image: undefined,
      imagesBase64: step3Data.imagesBase64,
    });
  }, [currentStep, step3Data.about, step3Data.canTeach, step3Data.imagesBase64]);

  const handleStep1Change = useCallback((data: { email?: string; password?: string }) => {
    updateStep1Data({
      email: data.email ?? '',
      password: data.password ?? '',
      confirmPassword: data.password ?? '',
    });
  }, [updateStep1Data]);

  const handleStep2Change = useCallback((data: Partial<typeof step2Data>) => {
    updateStep2Data(data);
  }, [updateStep2Data]);

  const handleStep3Change = useCallback((data: Partial<typeof thirdStepUi>) => {
    hasEditedThirdStep.current = true;
    setThirdStepUi((prev) => ({ ...prev, ...data }));

    const nextCategoryId = data.categoryId ?? thirdStepUi.categoryId;
    const nextSubcategoryId = data.subcategoryId ?? thirdStepUi.subcategoryId;
    const nextName = data.skillName ?? thirdStepUi.skillName;
    const update: Partial<typeof step3Data> = {};

    if (data.description !== undefined) {
      update.about = data.description;
    }
    if (data.imagesBase64 !== undefined) {
      update.imagesBase64 = data.imagesBase64;
    }

    if (nextCategoryId && nextSubcategoryId && nextName) {
      const selection: SkillSelection = {
        name: nextName,
        categoryId: nextCategoryId,
        subcategoryId: nextSubcategoryId,
      };
      update.canTeach = [selection];
    } else if (
      data.skillName !== undefined ||
      data.categoryId !== undefined ||
      data.subcategoryId !== undefined
    ) {
      update.canTeach = [];
    }

    if (Object.keys(update).length > 0) {
      updateStep3Data(update);
    }
  }, [thirdStepUi, updateStep3Data]);

  const hasValidationErrors = useMemo(() => (
    Boolean(validationErrors.step1 || validationErrors.step2 || validationErrors.step3)
  ), [validationErrors]);

  useEffect(() => {
    if (!isSubmitRequested) {
      return;
    }
    if (isLoading) {
      return;
    }
    if (error || hasValidationErrors) {
      setIsSubmitRequested(false);
      return;
    }
    if (pendingRegistration.current) {
      onRegistrationComplete?.(pendingRegistration.current);
      pendingRegistration.current = null;
    }
    setIsSubmitRequested(false);
  }, [error, hasValidationErrors, isLoading, isSubmitRequested, onRegistrationComplete]);

  const handleSubmit = useCallback(async () => {
    pendingRegistration.current = {
      step1: step1Data,
      step2: step2Data,
      step3: step3Data,
    };
    setIsSubmitRequested(true);
    await submitRegistration();
  }, [step1Data, step2Data, step3Data, submitRegistration]);

  const handleBack = useCallback(() => {
    if (currentStep <= REGISTRATION_STEPS.MIN) {
      onCancel?.();
      return;
    }
    goToPrevStep();
  }, [currentStep, goToPrevStep, onCancel]);

  // Рендер текущего шага формы
  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <FirstStepRegistration
            data={{
              email: step1Data.email,
              password: step1Data.password,
            }}
            errors={validationErrors.step1}
            onChange={handleStep1Change}
            onNext={goToNextStep}
          />
        );
      case 2:
        return (
          <SecondStepRegistration
            data={step2Data}
            errors={validationErrors.step2}
            onChange={handleStep2Change}
            onBack={handleBack}
            onNext={goToNextStep}
          />
        );
      case 3:
        return (
          <ThirdStepRegistration
            data={thirdStepUi}
            errors={validationErrors.step3}
            onChange={handleStep3Change}
            onBack={handleBack}
            onSubmit={handleSubmit}
          />
        );
      default:
        return null;
    }
  };

  const currentIllustration = STEP_ILLUSTRATIONS[currentStep - 1];

  const currentValidationErrors = useMemo(() => {
    if (currentStep === REGISTRATION_STEPS.STEP_1) {
      return validationErrors.step1;
    }
    if (currentStep === REGISTRATION_STEPS.STEP_2) {
      return validationErrors.step2;
    }
    if (currentStep === REGISTRATION_STEPS.STEP_3) {
      return validationErrors.step3;
    }
    return undefined;
  }, [currentStep, validationErrors]);
  const validationMessages = currentValidationErrors ? Object.values(currentValidationErrors) : [];
  const showValidationSummary = false;

  // RegistrationWizard.tsx
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <ProgressIndicator
          className={styles.progressContainer}
          steps={3}
          currentStep={currentStep}
        />
        {error && (
          <div className={styles.errorMessage}>
            <span>{error}</span>
            <button
              type="button"
              className={styles.errorClose}
              onClick={clearError}
              aria-label="Закрыть сообщение об ошибке"
            >
              ×
            </button>
          </div>
        )}
        {showValidationSummary && (
          <div className={styles.validationMessage}>
            <div className={styles.validationTitle}>Проверьте данные:</div>
            <ul className={styles.validationList}>
              {validationMessages.map((message, index) => (
                <li key={`${currentStep}-${index}`}>{message}</li>
              ))}
            </ul>
          </div>
        )}
        {isLoading && <div className={styles.loadingMessage}>Отправка данных…</div>}
        <div className={styles.layout}>
          {/* Левая колонка - форма с динамическим классом */}
          <div
            className={`${styles.formColumn} ${styles[`formColumnStep${currentStep}` as keyof typeof styles]}`}
          >
            {renderCurrentStep()}
          </div>

          {/* Правая колонка - иллюстрация */}
          <div className={styles.illustrationColumn}>
            <IllustrationBlock {...currentIllustration} />
          </div>
        </div>
      </div>
    </div>
  );
};
