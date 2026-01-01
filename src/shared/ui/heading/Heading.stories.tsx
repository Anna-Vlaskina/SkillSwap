import type { Meta, StoryObj } from '@storybook/react';
import { Heading } from './Heading';

const meta = {
  title: 'Shared/Heading',
  component: Heading,
  tags: ['autodocs'],
  argTypes: {
    color: { control: 'color' },
    level: {
      control: { type: 'select' },
      options: [1, 2, 3, 4, 5, 6],
    },
  },
} satisfies Meta<typeof Heading>;

export default meta;

type Story = StoryObj<typeof meta>;

// Основной пример (Default) с осмысленным текстом по рекомендации ревьюера
export const Default: Story = {
  args: {
    level: 1,
    children: 'Заголовок первого уровня',
    align: 'left',
    truncate: false,
  },
};

// Дополнительный пример со всеми уровнями для проверки визуальной иерархии
export const AllLevels: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <Heading level={1}>Заголовок H1</Heading>
      <Heading level={2}>Заголовок H2</Heading>
      <Heading level={3}>Заголовок H3</Heading>
      <Heading level={4}>Заголовок H4</Heading>
      <Heading level={5}>Заголовок H5</Heading>
      <Heading level={6}>Заголовок H6</Heading>
    </div>
  ),
};

// Пример с обрезкой текста (Truncate)
export const Truncated: Story = {
  args: {
    level: 1,
    children: 'Этот заголовок слишком длинный, чтобы уместиться в одну строку, поэтому он будет обрезан многоточием',
    truncate: true,
  },
  decorators: [
    (Story) => (
      <div style={{ width: '300px', border: '1px dotted #ccc' }}>
        <Story />
      </div>
    ),
  ],
};