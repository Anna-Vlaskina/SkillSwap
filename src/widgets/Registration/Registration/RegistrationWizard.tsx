import React, { useState, useCallback } from 'react';
import { ProgressIndicator } from '@/shared/ui/progressindicator';
import { IllustrationBlock } from '@/shared/ui/illustration-block';
import { FirstStepRegistration } from '@/widgets/Registration/ui/FirstStepRegistration';
import { SecondStepRegistration } from '@/widgets/Registration/ui/SecondStepRegistration';
import { ThirdStepRegistration } from '@/widgets/Registration/ui/ThirdStepRegistration';
import styles from './RegistrationWizard.module.css';

import lightBulbImage from '@/shared/assets/images/light-bulb.png';
import userInfoImage from '@/shared/assets/images/user-info.png';
import schoolBoardImage from '@/shared/assets/images/school-board.png';

// Типы данных из существующих компонентов
export type Step1Data = {
  email?: string;
  password?: string;
};

export type Step2Data = {
  name?: string;
  birthDate?: string;
  gender?: string;
  city?: string;
  wantToLearn?: string[];
  canTeach?: string[];
};

export type Step3Data = {
  skillName?: string;
  category?: string;
  subcategory?: string;
  description?: string;
  image?: string;
};

export type RegistrationData = Step1Data & Step2Data & Step3Data;

export interface RegistrationWizardProps {
  /** Начальный шаг (1, 2, 3) */
  initialStep?: number;
  /** Колбек при успешной регистрации */
  onRegistrationComplete?: (data: RegistrationData) => void;
  /** Колбек при отмене регистрации */
  onCancel?: () => void;
}

interface RegistrationWizardState {
  currentStep: number;
  formData: {
    step1: Step1Data;
    step2: Step2Data;
    step3: Step3Data;
  };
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
  const [state, setState] = useState<RegistrationWizardState>({
    currentStep: Math.max(1, Math.min(initialStep, 3)),
    formData: {
      step1: {},
      step2: {},
      step3: {},
    },
  });

  // Обработчик изменения данных шага
  const handleStepChange = useCallback((stepData: Partial<Step1Data | Step2Data | Step3Data>) => {
    setState(prev => {
      if (prev.currentStep === 1) {
        return {
          ...prev,
          formData: {
            ...prev.formData,
            step1: { ...prev.formData.step1, ...stepData },
          },
        };
      } else if (prev.currentStep === 2) {
        return {
          ...prev,
          formData: {
            ...prev.formData,
            step2: { ...prev.formData.step2, ...stepData },
          },
        };
      } else {
        return {
          ...prev,
          formData: {
            ...prev.formData,
            step3: { ...prev.formData.step3, ...stepData },
          },
        };
      }
    });
  }, []);

  // Переход к следующему шагу
  const handleNext = useCallback(() => {
    if (state.currentStep < 3) {
      setState(prev => ({
        ...prev,
        currentStep: prev.currentStep + 1,
      }));
    } else {
      // На третьем шаге вызываем завершение регистрации
      const registrationData: RegistrationData = {
        ...state.formData.step1,
        ...state.formData.step2,
        ...state.formData.step3,
      };
      onRegistrationComplete?.(registrationData);
    }
  }, [state.currentStep, state.formData, onRegistrationComplete]);

  // Возврат к предыдущему шагу
  const handleBack = useCallback(() => {
    if (state.currentStep > 1) {
      setState(prev => ({
        ...prev,
        currentStep: prev.currentStep - 1,
      }));
    } else {
      onCancel?.();
    }
  }, [state.currentStep, onCancel]);

  // Рендер текущего шага формы
  const renderCurrentStep = () => {
    switch (state.currentStep) {
      case 1:
        return (
          <FirstStepRegistration
            data={state.formData.step1}
            onChange={handleStepChange}
            onNext={handleNext}
          />
        );
      case 2:
        return (
          <SecondStepRegistration
            data={state.formData.step2}
            onChange={handleStepChange}
            onBack={handleBack}
            onNext={handleNext}
          />
        );
      case 3:
        return (
          <ThirdStepRegistration
            data={state.formData.step3}
            onChange={handleStepChange}
            onBack={handleBack}
            onSubmit={handleNext}
          />
        );
      default:
        return null;
    }
  };

  const currentIllustration = STEP_ILLUSTRATIONS[state.currentStep - 1];

  // RegistrationWizard.tsx
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <ProgressIndicator
          className={styles.progressContainer}
          steps={3}
          currentStep={state.currentStep}
        />
        <div className={styles.layout}>
          {/* Левая колонка - форма с динамическим классом */}
          <div
            className={`${styles.formColumn} ${styles[`formColumnStep${state.currentStep}` as keyof typeof styles]}`}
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
