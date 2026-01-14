// ServerErrorPage.stories.ts
import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';
import { ServerErrorPage } from './ServerErrorPage';

const meta: Meta<typeof ServerErrorPage> = {
  title: 'Pages/ServerErrorPage',
  component: ServerErrorPage,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Страница 500 (Внутренняя ошибка сервера). Отображается при возникновении серверных ошибок.',
      },
    },
  },
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ServerErrorPage>;

// Базовая стори
export const Default: Story = {
  args: {},
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/file/...', // ссылка на макет Figma, если есть
    },
  },
};

// Стори для демонстрации состояния с аутентифицированным пользователем
export const WithAuthenticatedUser: Story = {
  args: {},
  parameters: {
    ...Default.parameters,
    docs: {
      description: {
        story: 'Вид страницы 500 для аутентифицированного пользователя.',
      },
    },
  },
};

// Стори для демонстрации поведения при кликах
export const WithInteractions: Story = {
  args: {},
  parameters: {
    ...Default.parameters,
    docs: {
      description: {
        story: 'Демонстрация работы кнопок на странице 500.',
      },
    },
  },
};