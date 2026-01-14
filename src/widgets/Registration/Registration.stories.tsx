import type { Meta, StoryObj } from '@storybook/react';
import React, { useEffect, useState } from 'react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { MemoryRouter } from 'react-router-dom';

import { FirstStepRegistration } from './ui/FirstStepRegistration';
import { SecondStepRegistration } from './ui/SecondStepRegistration';
import { ThirdStepRegistration } from './ui/ThirdStepRegistration';

import {
  useRegistration,
  registrationReducer,
  registrationActions,
} from '@/features/registration';

import { REGISTRATION_STEPS } from '@/features/registration/lib/constants';
import styles from './Registration.stories.module.css';

const createStore = () =>
  configureStore({
    reducer: {
      registration: registrationReducer,
    },
  });

type AppStore = ReturnType<typeof createStore>;



const RegistrationFlow: React.FC = () => {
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
    submitRegistration,
    clearError,
    clearRegistrationData,
  } = useRegistration();

  // Локальное UI-состояние для шага 3 (потому что форма шага 3 не совпадает 1-в-1 с Step3Data)
  // В частности, `skillName` и `description` — разные поля UI, а в Step3Data есть только `about`.
  const [thirdStepUi, setThirdStepUi] = useState<{
    skillName: string;
    category?: string;
    subcategory?: string;
    description: string;
    image?: string;
  }>(() => ({
    skillName: '',
    category: step3Data.canTeach?.[0],
    subcategory: step3Data.canTeach?.[1],
    description: step3Data.about || '',
    image: undefined,
  }));

  useEffect(() => {
    return () => {
      // ничего не чистим — Storybook контролирует жизненный цикл
    };
  }, []);

  // При переходе на шаг 3 инициализируем UI-значения из redux (но skillName оставляем как есть)
  useEffect(() => {
    if (currentStep === REGISTRATION_STEPS.STEP_3) {
      setThirdStepUi((prev) => ({
        ...prev,
        category: step3Data.canTeach?.[0],
        subcategory: step3Data.canTeach?.[1],
        description: step3Data.about || '',
        // image не сериализуем/не подтягиваем из redux
      }));
    }
    // intentionally: не подписываемся на step3Data, чтобы не перетирать ввод в процессе набора
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStep]);

  const handleStep1Change = (data: { email?: string; password?: string }) => {
    updateStep1Data({
      email: data.email || '',
      password: data.password || '',
      confirmPassword: data.password || '',
    });
  };

  const handleStep2Change = (data: Partial<typeof step2Data>) => {
    updateStep2Data(data);
  };

  const handleStep3Change = (data: Partial<{
    skillName?: string;
    category?: string;
    subcategory?: string;
    description?: string;
    image?: string;
  }>) => {
    // Сначала обновляем UI, чтобы поля не были "одинаковые"
    setThirdStepUi((prev) => ({ ...prev, ...data }));

    const update: Partial<typeof step3Data> = {};

    if (data.description !== undefined) {
      update.about = data.description;
    }

    if (data.category !== undefined || data.subcategory !== undefined) {
      const skills: string[] = [];

      if (data.category !== undefined) {
        if (data.subcategory) {
          skills.push(data.category, data.subcategory);
        } else {
          skills.push(data.category);
        }
      } else if (data.subcategory !== undefined) {
        const currentCategory = step3Data.canTeach?.[0];
        if (currentCategory) {
          skills.push(currentCategory, data.subcategory);
        } else {
          skills.push(data.subcategory);
        }
      }

      update.canTeach = skills.length ? skills : step3Data.canTeach;
    }

    updateStep3Data(update);
  };

  const handleSubmit = async () => {
    await submitRegistration();
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Регистрация</h2>

      <div className={styles.stepIndicator}>
        Шаг {currentStep} из {REGISTRATION_STEPS.MAX}
      </div>

      {error && (
        <div className={styles.errorMessage}>
          {error}
          <button onClick={clearError}>×</button>
        </div>
      )}

      <div className={styles.stepContent}>
        {currentStep === REGISTRATION_STEPS.STEP_1 && (
          <FirstStepRegistration
            data={{
              email: step1Data.email,
              password: step1Data.password,
            }}
            onChange={handleStep1Change}
            onNext={goToNextStep}
          />
        )}

        {currentStep === REGISTRATION_STEPS.STEP_2 && (
          <SecondStepRegistration
            data={step2Data}
            onChange={handleStep2Change}
            onBack={goToPrevStep}
            onNext={goToNextStep}
          />
        )}

        {currentStep === REGISTRATION_STEPS.STEP_3 && (
          <ThirdStepRegistration
            data={{
              skillName: thirdStepUi.skillName,
              category: thirdStepUi.category,
              subcategory: thirdStepUi.subcategory,
              description: thirdStepUi.description,
              image: undefined,
            }}
            onChange={handleStep3Change}
            onBack={goToPrevStep}
            onSubmit={handleSubmit}
          />
        )}
      </div>

      {isLoading && <p>Отправка данных…</p>}

      <button onClick={clearRegistrationData}>Сбросить регистрацию</button>
    </div>
  );
};



const withRouterAndLayout = (Story: React.ComponentType) => (
  <MemoryRouter>
    <div style={{ padding: 20, maxWidth: 600, margin: '0 auto' }}>
      <Story />
    </div>
  </MemoryRouter>
);



const meta: Meta<typeof RegistrationFlow> = {
  title: 'Widgets/Registration/RegistrationFlow',
  component: RegistrationFlow,
  decorators: [withRouterAndLayout],
};

export default meta;
type Story = StoryObj<typeof RegistrationFlow>;



export const Default: Story = {
  render: () => {
    const store = createStore();
    return (
      <Provider store={store}>
        <RegistrationFlow />
      </Provider>
    );
  },
};

export const Step1Filled: Story = {
  render: () => {
    const store = createStore();

    store.dispatch(
      registrationActions.updateStep1Data({
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123',
      })
    );

    return (
      <Provider store={store}>
        <RegistrationFlow />
      </Provider>
    );
  },
};

export const Step2: Story = {
  render: () => {
    const store = createStore();

    store.dispatch(registrationActions.setCurrentStep(2));
    store.dispatch(
      registrationActions.updateStep1Data({
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123',
      })
    );
    store.dispatch(
      registrationActions.updateStep2Data({
        name: 'Иван Иванов',
        birthDate: '1990-05-15',
        gender: 'male',
        city: 'moscow',
        wantToLearn: ['react', 'typescript'],
      })
    );

    return (
      <Provider store={store}>
        <RegistrationFlow />
      </Provider>
    );
  },
};

export const Step3: Story = {
  render: () => {
    const store = createStore();

    store.dispatch(registrationActions.setCurrentStep(3));
    store.dispatch(
      registrationActions.updateStep1Data({
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123',
      })
    );
    store.dispatch(
      registrationActions.updateStep2Data({
        name: 'Иван Иванов',
        birthDate: '1990-05-15',
        gender: 'male',
        city: 'moscow',
        wantToLearn: ['react', 'typescript'],
      })
    );
    store.dispatch(
      registrationActions.updateStep3Data({
        about: 'Опытный React-разработчик',
        canTeach: ['react', 'typescript'],
      })
    );

    return (
      <Provider store={store}>
        <RegistrationFlow />
      </Provider>
    );
  },
};
