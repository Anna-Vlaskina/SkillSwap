import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import SelectWithSearchAndClear from './SelectWithSearchAndClear';
import type { SelectOption } from '../../select/type';

const meta: Meta<typeof SelectWithSearchAndClear> = {
  title: 'UI/Molecules/SelectWithSearchAndClear',
  component: SelectWithSearchAndClear,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SelectWithSearchAndClear>;

const defaultOptions: SelectOption[] = [
  { value: 'option1', label: 'Опция 1' },
  { value: 'option2', label: 'Опция 2' },
  { value: 'option3', label: 'Опция 3' },
  { value: 'option4', label: 'Опция 4' },
  { value: 'option5', label: 'Опция 5' },
];

const manyOptions: SelectOption[] = [
  { value: '1', label: 'Первая опция' },
  { value: '2', label: 'Вторая опция' },
  { value: '3', label: 'Третья опция' },
  { value: '4', label: 'Четвертая опция' },
  { value: '5', label: 'Пятая опция' },
  { value: '6', label: 'Шестая опция' },
  { value: '7', label: 'Седьмая опция' },
  { value: '8', label: 'Восьмая опция' },
  { value: '9', label: 'Девятая опция' },
  { value: '10', label: 'Десятая опция' },
];

// Базовый пример
export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '300px' }}>
        <SelectWithSearchAndClear {...args} value={value} onChange={setValue} />
      </div>
    );
  },
  args: {
    options: defaultOptions,
    placeholder: 'Выберите значение',
    searchPlaceholder: 'Поиск...',
    error: false,
    disabled: false,
  },
};

// С выбранным значением
export const WithValue: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('option2');
    return (
      <div style={{ width: '300px' }}>
        <SelectWithSearchAndClear {...args} value={value} onChange={setValue} />
      </div>
    );
  },
  args: {
    options: defaultOptions,
    placeholder: 'Выберите значение',
    searchPlaceholder: 'Поиск...',
    error: false,
    disabled: false,
  },
};

// С большим количеством опций
export const ManyOptions: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '300px' }}>
        <SelectWithSearchAndClear {...args} value={value} onChange={setValue} />
      </div>
    );
  },
  args: {
    options: manyOptions,
    placeholder: 'Выберите значение',
    searchPlaceholder: 'Поиск...',
    error: false,
    disabled: false,
  },
};

// С ошибкой
export const Error: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '300px' }}>
        <SelectWithSearchAndClear {...args} value={value} onChange={setValue} />
      </div>
    );
  },
  args: {
    options: defaultOptions,
    placeholder: 'Выберите значение',
    searchPlaceholder: 'Поиск...',
    error: true,
    disabled: false,
  },
};

// Отключенный
export const Disabled: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '300px' }}>
        <SelectWithSearchAndClear {...args} value={value} onChange={setValue} />
      </div>
    );
  },
  args: {
    options: defaultOptions,
    placeholder: 'Выберите значение',
    searchPlaceholder: 'Поиск...',
    error: false,
    disabled: true,
  },
};

// С кастомным плейсхолдером поиска
export const CustomSearchPlaceholder: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '300px' }}>
        <SelectWithSearchAndClear {...args} value={value} onChange={setValue} />
      </div>
    );
  },
  args: {
    options: defaultOptions,
    placeholder: 'Выберите значение',
    searchPlaceholder: 'Введите текст для поиска...',
    error: false,
    disabled: false,
  },
};

