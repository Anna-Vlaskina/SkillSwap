import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { registrationReducer } from '@/features/registration';
import { RegistrationWizard } from './RegistrationWizard';

const createStore = () =>
  configureStore({
    reducer: {
      registration: registrationReducer,
    },
  });

const meta: Meta<typeof RegistrationWizard> = {
  title: 'Widgets/Registration/RegistrationWizard',
  component: RegistrationWizard,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Мастер регистрации, объединяющий три шага в единый процесс с индикатором прогресса и иллюстрациями.',
      },
    },
  },
  argTypes: {
    initialStep: {
      description: 'Начальный шаг (1, 2, 3)',
      control: { type: 'number', min: 1, max: 3 },
      defaultValue: 1,
    },
    onRegistrationComplete: {
      description: 'Колбэк при успешной регистрации',
      action: 'onRegistrationComplete',
    },
    onCancel: {
      description: 'Колбэк при отмене регистрации',
      action: 'onCancel',
    },
  },
  decorators: [
    (Story) => {
      const store = createStore();
      return (
        <Provider store={store}>
          <Story />
        </Provider>
      );
    },
  ],
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof RegistrationWizard>;

/**
 * Дефолтное состояние - шаг 1
 */
export const Default: Story = {
  args: {
    initialStep: 1,
  },
  parameters: {
    docs: {
      description: {
        story: 'Первоначальный вид мастера регистрации с первым шагом.',
      },
    },
  },
};

/**
 * Шаг 2
 */
export const Step2: Story = {
  args: {
    initialStep: 2,
  },
  parameters: {
    docs: {
      description: {
        story: 'Мастер регистрации на втором шаге - заполнение профиля.',
      },
    },
  },
};

/**
 * Шаг 3
 */
export const Step3: Story = {
  args: {
    initialStep: 3,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Мастер регистрации на третьем шаге - выбор интересов. Кнопка "Далее" заменяется на "Зарегистрироваться".',
      },
    },
  },
};

/**
 * Мобильная версия
 */
export const MobileView: Story = {
  args: {
    initialStep: 1,
  },
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
    docs: {
      description: {
        story: 'Адаптивная версия мастера регистрации для мобильных устройств. Иллюстрация скрыта.',
      },
    },
  },
};

/**
 * Интерактивная демонстрация навигации
 */
export const Interactive: Story = {
  args: {
    initialStep: 1,
  },
  render: args => {
    return (
      <div style={{ width: '100%', maxWidth: '1200px', margin: '0 auto' }}>
        <RegistrationWizard {...args} />
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story:
          'Интерактивная демонстрация работы мастера регистрации с возможностью навигации между шагами.',
      },
    },
  },
};
