import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
// В 10-й версии всё (fn, expect, within, userEvent) берется отсюда:
import { within, userEvent, expect, fn } from 'storybook/test';

import { OfferExchangeButtonUI } from './OfferExchangeButton';

const meta = {
  title: 'Components/OfferExchangeButton',
  component: OfferExchangeButtonUI,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  // В Storybook 10 используем fn() для автоматического логирования кликов
  args: {
    onClick: fn(),
    initialState: 'default',
    fullWidth: false,
    disabled: false,
    className: '',
  },
  argTypes: {
    initialState: {
      control: 'radio',
      options: ['default', 'confirmed'],
      description: 'Начальное состояние кнопки',
    },
    fullWidth: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof OfferExchangeButtonUI>;

export default meta;
type Story = StoryObj<typeof meta>;

// В Storybook 10 формат StoryObj — это стандарт (вместо Template.bind)
export const Default: Story = {
  args: {
    initialState: 'default',
  },
};

export const ConfirmedInitial: Story = {
  args: {
    initialState: 'confirmed',
  },
};

export const FullWidth: Story = {
  args: {
    fullWidth: true,
  },
  // Используем декоратор прямо в объекте истории
  decorators: [
    (Story) => (
      <div style={{ width: '350px', border: '1px dashed #ccc', padding: '10px' }}>
        <Story />
      </div>
    ),
  ],
};

export const Interactive: Story = {
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole('button');

    await step('Нажимаем на кнопку', async () => {
      await userEvent.click(button);
    });

    await step('Проверяем, что текст изменился и кнопка заблокирована', async () => {
      await expect(button).toHaveTextContent('Запрос отправлен');
      await expect(button).toBeDisabled();
    });
  },
};