import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
// 1. Исправлен регистр: файл называется PasswordInput, а не Passwordinput
import { PasswordInputUI } from './PasswordInput'; 
import { PasswordInputProps } from './PasswordInput.type';

const meta: Meta<typeof PasswordInputUI> = {
  title: 'Shared/Molecules/PasswordInput',
  component: PasswordInputUI,
  // 2. Добавляем параметры, чтобы Storybook корректно отображал контролируемые компоненты
  argTypes: {
    isPasswordVisible: { control: 'boolean' },
    onToggleVisibility: { action: 'toggled' },
  },
};

export default meta;
type Story = StoryObj<typeof PasswordInputUI>;

/**
 * Обертка для управления внутренним состоянием в рамках Storybook.
 * Позволяет "пощелкать" глаз и вводить текст.
 */
const PasswordInputWithState = (args: PasswordInputProps) => {
  // Инициализируем состояние из пропсов для гибкости
  const [isVisible, setIsVisible] = useState(args.isPasswordVisible || false);
  const [value, setValue] = useState(String(args.value || ''));

  return (
    <PasswordInputUI
      {...args}
      value={value}
      onChange={(newValue) => {
        setValue(newValue);
        args.onChange?.(newValue); // Вызываем колбэк из args для логов Storybook
      }}
      isPasswordVisible={isVisible}
      onToggleVisibility={() => setIsVisible(!isVisible)}
    />
  );
};

export const Default: Story = {
  args: {
    label: 'Пароль',
    placeholder: 'Введите ваш пароль',
    requirementsText: 'Пароль должен содержать не менее 8 знаков',
    value: '',
    // 3. Обязательно передаем объект с текстами, иначе компонент упадет при попытке прочитать их
    toggleButtonAriaLabel: {
      show: 'Показать пароль',
      hide: 'Скрыть пароль',
    },
    // Начальные значения для контролируемых пропсов
    isPasswordVisible: false,
    onToggleVisibility: () => {},
  },
  render: (args) => <PasswordInputWithState {...args} />,
};

export const Error: Story = {
  args: {
    ...Default.args,
    error: true,
    errorMessage: 'Неверный пароль. Попробуйте еще раз.',
  },
  render: (args) => <PasswordInputWithState {...args} />,
};