
import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ActionButtons } from './ActionButtons';

const meta: Meta<typeof ActionButtons> = {
  title: 'Components/ActionButtons',
  component: ActionButtons,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ActionButtons>;

// Базовая история - самый простой пример
export const Default: Story = {
  args: {
    leftButton: {
      label: 'Отмена',
      onClick: () => console.log('Отмена'),
      variant: 'outlined',
    },
    rightButton: {
      label: 'Сохранить',
      onClick: () => console.log('Сохранить'),
      variant: 'filled',
    },
  },
};

// Горизонтальный layout (по умолчанию)
export const Horizontal: Story = {
  args: {
    leftButton: {
      label: 'Назад',
      onClick: () => console.log('Назад'),
    },
    rightButton: {
      label: 'Вперед',
      onClick: () => console.log('Вперед'),
    },
    layout: 'horizontal',
  },
};

// Вертикальный layout
export const Vertical: Story = {
  args: {
    leftButton: {
      label: 'Продолжить',
      onClick: () => console.log('Продолжить'),
    },
    rightButton: {
      label: 'Отмена',
      onClick: () => console.log('Отмена'),
    },
    layout: 'vertical',
  },
};

// Reverse layout (обратный порядок)
export const Reverse: Story = {
  args: {
    leftButton: {
      label: 'Первая',
      onClick: () => console.log('Первая'),
    },
    rightButton: {
      label: 'Вторая',
      onClick: () => console.log('Вторая'),
    },
    layout: 'reverse',
  },
};

// С разными отступами
export const WithGap: Story = {
  args: {
    leftButton: {
      label: 'Кнопка 1',
      onClick: () => console.log('Кнопка 1'),
    },
    rightButton: {
      label: 'Кнопка 2',
      onClick: () => console.log('Кнопка 2'),
    },
    gap: 'lg', // или 'sm', 'md', или число типа 20
  },
};

// С выравниванием
export const Aligned: Story = {
  args: {
    leftButton: {
      label: 'Коротко',
      onClick: () => console.log('Коротко'),
    },
    rightButton: {
      label: 'Длинный текст кнопки',
      onClick: () => console.log('Длинная'),
    },
    align: 'center',
    justify: 'start',
  },
};

// Отключенные кнопки
export const Disabled: Story = {
  args: {
    leftButton: {
      label: 'Неактивная',
      onClick: () => console.log('Не должно работать'),
      disabled: true,
    },
    rightButton: {
      label: 'Активная',
      onClick: () => console.log('Работает'),
    },
  },
};

// Простой пример использования
export const ExampleUsage: Story = {
  render: () => (
    <div style={{ maxWidth: '400px', padding: '20px', border: '1px solid #eee' }}>
      <h3 style={{ marginBottom: '20px' }}>Пример формы</h3>
      <p style={{ marginBottom: '20px' }}>Заполните данные и нажмите кнопку</p>
      
      <ActionButtons
        leftButton={{
          label: 'Отмена',
          onClick: () => alert('Отмена'),
          variant: 'outlined',
        }}
        rightButton={{
          label: 'Отправить',
          onClick: () => alert('Данные отправлены'),
          variant: 'filled',
        }}
        justify="end"
        gap="md"
      />
    </div>
  ),
};