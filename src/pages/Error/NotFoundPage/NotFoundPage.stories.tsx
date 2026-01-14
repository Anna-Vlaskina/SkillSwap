// NotFoundPage.stories.ts
import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';
import { NotFoundPage } from './NotFoundPage';

const meta: Meta<typeof NotFoundPage> = {
  title: 'Pages/NotFoundPage',
  component: NotFoundPage,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Страница 404 (Не найдено). Отображается при переходе на несуществующий маршрут.',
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
type Story = StoryObj<typeof NotFoundPage>;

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
        story: 'Вид страницы 404 для аутентифицированного пользователя. Компонент HeaderAuth отображает имя пользователя.',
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
        story: 'Демонстрация работы кнопок. Обратите внимание на console.log для кнопки "Сообщить об ошибке".',
      },
    },
  },
  play: async ({ canvasElement }) => {
    // Пример интерактивного тестирования (если используется @storybook/test)
    const buttons = canvasElement.querySelectorAll('button');
    
    if (buttons.length > 0) {
      console.log('На странице найдены кнопки:', buttons.length);
    }
  },
};