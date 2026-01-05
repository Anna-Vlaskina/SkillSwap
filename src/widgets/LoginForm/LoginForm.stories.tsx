import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import { LoginForm, LoginFormProps } from './index';

const meta: Meta<typeof LoginForm> = {
  title: 'Widgets/LoginForm',
  component: LoginForm,
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: 'Login form widget with social buttons and error states.',
      },
    },
  },
  argTypes: {
    data: {
      description: 'Form data (email, password).',
      control: 'object',
    },
    onChange: {
      description: 'Callback for form data changes.',
      action: 'onChange',
    },
    onGoogleLogin: {
      description: 'Callback for Google login.',
      action: 'onGoogleLogin',
    },
    onAppleLogin: {
      description: 'Callback for Apple login.',
      action: 'onAppleLogin',
    },
    onLogin: {
      description: 'Callback for login action.',
      action: 'onLogin',
    },
    onRegister: {
      description: 'Callback for registration action.',
      action: 'onRegister',
    },
    errors: {
      description: 'Common error message.',
      control: 'text',
    },
    isLoading: {
      description: 'Loading state.',
      control: 'boolean',
    },
    className: {
      description: 'Additional CSS class.',
      control: 'text',
    },
  },
};

export default meta;
type Story = StoryObj<typeof LoginForm>;

const LoginFormWithState = (args: LoginFormProps) => {
  const [formData, setFormData] = useState(args.data);
  const [errorText, setErrorText] = useState(args.errors);

  const handleChange = (next: { email?: string; password?: string }) => {
    setFormData(next);
    if (errorText) {
      setErrorText(undefined);
    }
    args.onChange(next);
  };

  return (
    <LoginForm
      {...args}
      data={formData}
      errors={errorText}
      onChange={handleChange}
    />
  );
};

export const Default: Story = {
  args: {
    data: { email: '', password: '' },
    onChange: () => {},
    onGoogleLogin: () => {},
    onAppleLogin: () => {},
    onLogin: () => {},
    onRegister: () => {},
  },
  render: (args) => <LoginFormWithState {...args} />,
};

export const WithData: Story = {
  args: {
    data: { email: 'user@example.com', password: 'secret123' },
    onChange: () => {},
    onGoogleLogin: () => {},
    onAppleLogin: () => {},
    onLogin: () => {},
    onRegister: () => {},
  },
  render: (args) => <LoginFormWithState {...args} />,
};

export const WithErrors: Story = {
  args: {
    data: { email: 'petrov@mail.ru', password: '123' },
    errors:
      'Email или пароль введён неверно. Пожалуйста проверьте правильность введённых данных.',
    onChange: () => {},
    onGoogleLogin: () => {},
    onAppleLogin: () => {},
    onLogin: () => {},
    onRegister: () => {},
  },
  render: (args) => <LoginFormWithState {...args} />,
};
