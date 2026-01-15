import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { SecondStepRegistration, SecondStepRegistrationProps } from './index';
import type { SkillSelection } from '@/features/registration';

const s = (name: string, categoryId: number, subcategoryId: number): SkillSelection => ({
  name,
  categoryId,
  subcategoryId,
});

const meta: Meta<typeof SecondStepRegistration> = {
  title: 'Widgets/Registration/SecondStepRegistration',
  component: SecondStepRegistration,
  parameters: {
    docs: {
      description: {
        component: 'UI-компонент второго шага регистрации. Позволяет пользователю заполнить базовую информацию профиля и выбрать навыки для изучения и преподавания.',
      },
    },
  },
  argTypes: {
    data: {
      description: 'Объект с данными формы (name, birthDate, gender, city, wantToLearn, canTeach)',
      control: 'object',
    },
    onChange: {
      description: 'Колбэк для обновления данных формы',
      action: 'onChange',
    },
    onBack: {
      description: 'Колбэк для перехода к предыдущему шагу регистрации',
      action: 'onBack',
    },
    onNext: {
      description: 'Колбэк для перехода к следующему шагу регистрации',
      action: 'onNext',
    },
  },
};

export default meta;
type Story = StoryObj<typeof SecondStepRegistration>;

/**
 * Обертка для управления состоянием в Storybook
 */
const SecondStepRegistrationWithState = (args: SecondStepRegistrationProps) => {
  const [formData, setFormData] = useState(
    args.data || {
      name: '',
      birthDate: undefined,
      gender: undefined,
      city: undefined,
      wantToLearn: [],
    }
  );

  return (
    <SecondStepRegistration
      {...args}
      data={formData}
      onChange={(newData) => {
        setFormData({ ...formData, ...newData });
        args.onChange?.(newData);
      }}
    />
  );
};

/**
 * Пустая форма без кнопок навигации - начальное состояние компонента
 */
export const Default: Story = {
  args: {
    data: {
      name: '',
      birthDate: undefined,
      gender: undefined,
      city: undefined,
      wantToLearn: [],
    },
    onChange: () => {},
  },
  render: (args) => <SecondStepRegistrationWithState {...args} />,
};

/**
 * Форма с заполненными полями и кнопками навигации - демонстрация состояния с данными
 */
export const Filled: Story = {
  args: {
    data: {
      name: 'Иван Иванов',
      birthDate: '1990-05-15',
      gender: 'male',
      city: 'moscow',
      wantToLearn: [s('React', 1, 101), s('TypeScript', 1, 102)],
    },
    onChange: () => {},
    onBack: () => {},
    onNext: () => {},
  },
  render: (args) => <SecondStepRegistrationWithState {...args} />,
};

/**
 * Форма с выбранными навыками - демонстрация работы чекбоксов
 */
export const WithSelectedSkills: Story = {
  args: {
    data: {
      name: 'Мария Петрова',
      birthDate: '1995-08-20',
      gender: 'female',
      city: 'spb',
      wantToLearn: [
        s('React', 1, 101),
        s('TypeScript', 1, 102),
        s('Дизайн', 2, 201),
        s('Английский язык', 3, 301),
      ],
    },
    onChange: () => {},
    onBack: () => {},
    onNext: () => {},
  },
  render: (args) => <SecondStepRegistrationWithState {...args} />,
};

