import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { FirstStepRegistration, FirstStepRegistrationProps } from './index';

const meta: Meta<typeof FirstStepRegistration> = {
  title: 'Widgets/Registration/FirstStepRegistration',
  component: FirstStepRegistration,
  parameters: {
    docs: {
      description: {
        component: 'UI-компонент первого шага регистрации. Позволяет пользователю выбрать способ аутентификации через социальные сети или ввести email и пароль.',
      },
    },
  },
  argTypes: {
    data: {
      description: 'Объект с данными формы (email, password)',
      control: 'object',
    },
    onChange: {
      description: 'Колбэк для обновления данных формы',
      action: 'onChange',
    },
    onNext: {
      description: 'Колбэк для перехода к следующему шагу регистрации',
      action: 'onNext',
    },
  },
};

export default meta;
type Story = StoryObj<typeof FirstStepRegistration>;

/**
 * Обертка для управления состоянием в Storybook
 */
const FirstStepRegistrationWithState = (args: FirstStepRegistrationProps) => {
  const [formData, setFormData] = useState(args.data || { email: '', password: '' });

  return (
    <FirstStepRegistration
      {...args}
      data={formData}
      onChange={(newData) => {
        setFormData(newData);
        args.onChange?.(newData);
      }}
    />
  );
};

/**
 * Пустая форма - начальное состояние компонента
 */
export const Default: Story = {
  args: {
    data: {
      email: '',
      password: '',
    },
    onChange: () => {},
    onNext: () => {},
  },
  render: (args) => <FirstStepRegistrationWithState {...args} />,
};

/**
 * Форма с заполненными полями - демонстрация состояния с данными
 */
export const WithData: Story = {
  args: {
    data: {
      email: 'user@example.com',
      password: 'securePassword123',
    },
    onChange: () => {},
    onNext: () => {},
  },
  render: (args) => <FirstStepRegistrationWithState {...args} />,
};

/**
 * Состояния валидации - демонстрация ошибок валидации
 * Примечание: Валидация будет добавлена в следующей задаче, здесь показана структура
 */
export const Validation: Story = {
  args: {
    data: {
      email: 'invalid-email',
      password: 'short',
    },
    onChange: () => {},
    onNext: () => {},
  },
  render: (args) => <FirstStepRegistrationWithState {...args} />,
  parameters: {
    docs: {
      description: {
        story: 'Демонстрация формы с невалидными данными. Валидация будет реализована в следующей задаче.',
      },
    },
  },
};
