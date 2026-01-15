import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { LoginPage } from './ui';
import { authReducer } from '@/features/auth';

// Создаем мок store для Storybook
const createMockStore = (initialState = {}) => {
  return configureStore({
    reducer: {
      auth: authReducer,
    },
    preloadedState: {
      auth: {
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
        error: null,
        isInitialized: true,
        ...initialState,
      },
    },
  });
};

// Общий декоратор для всех историй - Router только здесь
const withProviders = (Component: React.ComponentType, initialState = {}) => (
  <MemoryRouter>
    <Provider store={createMockStore(initialState)}>
      <Component />
    </Provider>
  </MemoryRouter>
);

const meta: Meta<typeof LoginPage> = {
  title: 'Pages/LoginPage',
  component: LoginPage,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Страница входа в аккаунт с формой авторизации и информационным блоком с иллюстрацией.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => withProviders(LoginPage),
};

export const WithError: Story = {
  render: () =>
    withProviders(LoginPage, {
      error: 'Email или пароль введён неверно. Пожалуйста проверьте правильность введённых данных.',
    }),
};

export const Loading: Story = {
  render: () =>
    withProviders(LoginPage, {
      isLoading: true,
    }),
};
