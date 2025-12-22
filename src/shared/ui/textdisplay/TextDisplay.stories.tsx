import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import TextDisplay from './TextDisplay';

const meta = {
  title: 'UI/TextDisplay',
  component: TextDisplay,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    value: {
      control: 'text',
      description: 'Значение текстового поля',
    },
    onChange: {
      action: 'changed',
      description: 'Обработчик изменения значения',
    },
    placeholder: {
      control: 'text',
      description: 'Плейсхолдер для текстового поля',
    },
    rows: {
      control: { type: 'number', min: 1, max: 20 },
      description: 'Количество строк текстового поля',
    },
    disabled: {
      control: 'boolean',
      description: 'Отключено ли поле',
    },
    label: {
      control: 'text',
      description: 'Метка для поля (если указана, aria-label не используется)',
    },
    'aria-label': {
      control: 'text',
      description: 'ARIA метка для доступности (используется если нет label)',
    },
  },
} satisfies Meta<typeof TextDisplay>;

export default meta;
type Story = StoryObj<typeof meta>;

// Компонент-обертка для управления состоянием
const TextDisplayWithState = (args: typeof meta) => {
  const [value, setValue] = useState(args.value || '');
  return <TextDisplay {...args} value={value} onChange={setValue} />;
};

// С меткой
export const WithLabel: Story = {
  render: (args) => {
    const [value, setValue] = useState('');
    return <TextDisplay {...args} value={value} onChange={setValue} />;
  },
  args: {
    label: 'Описание',
    placeholder: 'Введите описание...',
    value: '',
    rows: 3,
    disabled: false,
  },
};

// С плейсхолдером
export const WithPlaceholder: Story = {
  render: (args) => {
    const [value, setValue] = useState('');
    return <TextDisplay {...args} value={value} onChange={setValue} />;
  },
  args: {
    label: 'Комментарий',
    placeholder: 'Введите ваш комментарий здесь...',
    value: '',
    rows: 4,
  },
};

// С предзаполненным текстом
export const WithValue: Story = {
  render: (args) => {
    const [value, setValue] = useState(
      'Это предзаполненный текст в текстовом поле. Пользователь может его редактировать.'
    );
    return <TextDisplay {...args} value={value} onChange={setValue} />;
  },
  args: {
    label: 'Текст',
    rows: 5,
  },
};

// Отключенное поле
export const Disabled: Story = {
  render: (args) => {
    const [value, setValue] = useState('Этот текст нельзя редактировать');
    return <TextDisplay {...args} value={value} onChange={setValue} />;
  },
  args: {
    label: 'Неактивное поле',
    disabled: true,
    rows: 3,
  },
};

// С ARIA меткой (без видимой метки)
export const WithAriaLabel: Story = {
  render: (args) => {
    const [value, setValue] = useState('');
    return <TextDisplay {...args} value={value} onChange={setValue} />;
  },
  args: {
    'aria-label': 'Текстовое поле для ввода',
    placeholder: 'Введите текст...',
    value: '',
    rows: 3,
  },
};

// С большим количеством строк
export const LargeRows: Story = {
  render: (args) => {
    const [value, setValue] = useState('');
    return <TextDisplay {...args} value={value} onChange={setValue} />;
  },
  args: {
    label: 'Большое текстовое поле',
    placeholder: 'Введите длинный текст...',
    value: '',
    rows: 10,
  },
};

// Минимальное количество строк
export const SmallRows: Story = {
  render: (args) => {
    const [value, setValue] = useState('');
    return <TextDisplay {...args} value={value} onChange={setValue} />;
  },
  args: {
    label: 'Короткое поле',
    placeholder: 'Короткий текст...',
    value: '',
    rows: 1,
  },
};

