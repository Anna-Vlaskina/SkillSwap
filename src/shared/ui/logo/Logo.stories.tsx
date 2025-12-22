import type { Meta, StoryObj } from '@storybook/react';
import { MemoryRouter } from 'react-router-dom';
import Logo from './Logo';

const meta: Meta<typeof Logo> = {
  title: 'UI/Logo',
  component: Logo,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['s', 'm', 'l'],
      description: 'Размер логотипа',
    },
    showText: {
      control: { type: 'boolean' },
      description: 'Показывать ли текст рядом с иконкой',
    },
    text: {
      control: { type: 'text' },
      description: 'Текст логотипа',
    },
    href: {
      control: { type: 'text' },
      description: 'Ссылка (внутренняя или внешняя)',
    },
    onClick: {
      action: 'clicked',
      description: 'Обработчик клика (используется если нет href)',
    },
    className: {
      control: { type: 'text' },
      description: 'Дополнительные CSS классы',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Logo>;

// Базовый вариант с текстом
export const Default: Story = {
  args: {
    showText: true,
    text: 'SkillSwap',
    size: 'm',
  },
};

// Без текста (только иконка)
export const IconOnly: Story = {
  args: {
    showText: false,
    text: 'SkillSwap',
    size: 'm',
  },
};

// Разные размеры
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', alignItems: 'flex-start' }}>
      <Logo showText={true} text="SkillSwap" size="s" />
      <Logo showText={true} text="SkillSwap" size="m" />
      <Logo showText={true} text="SkillSwap" size="l" />
    </div>
  ),
};

// Как внутренняя ссылка (SPA)
export const AsInternalLink: Story = {
  args: {
    showText: true,
    text: 'SkillSwap',
    size: 'm',
    href: '/',
  },
};

// Как внешняя ссылка
export const AsExternalLink: Story = {
  args: {
    showText: true,
    text: 'SkillSwap',
    size: 'm',
    href: 'https://example.com',
  },
};

// Как кнопка
export const AsButton: Story = {
  args: {
    showText: true,
    text: 'SkillSwap',
    size: 'm',
    onClick: () => console.log('Logo clicked'),
  },
};

// Как div (без интерактивности)
export const AsDiv: Story = {
  args: {
    showText: true,
    text: 'SkillSwap',
    size: 'm',
  },
};

// Кастомный текст
export const CustomText: Story = {
  args: {
    showText: true,
    text: 'Мой Проект',
    size: 'm',
  },
};

