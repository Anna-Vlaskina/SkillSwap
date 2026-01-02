import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import SelectWithArrowIcon from './SelectWithArrowIcon';
import type { SelectOption } from '../../select/type';

const meta: Meta<typeof SelectWithArrowIcon> = {
  title: 'UI/Molecules/SelectWithArrowIcon',
  component: SelectWithArrowIcon,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof SelectWithArrowIcon>;

const defaultOptions: SelectOption[] = [
  { value: 'option1', label: 'Опция 1' },
  { value: 'option2', label: 'Опция 2' },
  { value: 'option3', label: 'Опция 3' },
];

// Базовый пример
export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '300px' }}>
        <SelectWithArrowIcon {...args} value={value} onChange={setValue} />
      </div>
    );
  },
  args: {
    options: defaultOptions,
    placeholder: 'Выберите значение',
    error: false,
    disabled: false,
    iconPosition: 'right',
    iconSize: 24,
  },
};

// С label
export const WithLabel: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '300px' }}>
        <SelectWithArrowIcon {...args} value={value} onChange={setValue} />
      </div>
    );
  },
  args: {
    options: defaultOptions,
    placeholder: 'Выберите значение',
    label: 'Выберите опцию',
    error: false,
    disabled: false,
    iconPosition: 'right',
    iconSize: 24,
  },
};

// С иконкой слева
export const IconLeft: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '300px' }}>
        <SelectWithArrowIcon {...args} value={value} onChange={setValue} />
      </div>
    );
  },
  args: {
    options: defaultOptions,
    placeholder: 'Выберите значение',
    label: 'Иконка слева',
    error: false,
    disabled: false,
    iconPosition: 'left',
    iconSize: 24,
  },
};

// С выбранным значением
export const WithValue: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('option2');
    return (
      <div style={{ width: '300px' }}>
        <SelectWithArrowIcon {...args} value={value} onChange={setValue} />
      </div>
    );
  },
  args: {
    options: defaultOptions,
    placeholder: 'Выберите значение',
    label: 'Выберите опцию',
    error: false,
    disabled: false,
    iconPosition: 'right',
    iconSize: 24,
  },
};

// С ошибкой
export const Error: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '300px' }}>
        <SelectWithArrowIcon {...args} value={value} onChange={setValue} />
      </div>
    );
  },
  args: {
    options: defaultOptions,
    placeholder: 'Выберите значение',
    label: 'Выберите опцию',
    error: true,
    disabled: false,
    iconPosition: 'right',
    iconSize: 24,
  },
};

// Отключенный
export const Disabled: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '300px' }}>
        <SelectWithArrowIcon {...args} value={value} onChange={setValue} />
      </div>
    );
  },
  args: {
    options: defaultOptions,
    placeholder: 'Выберите значение',
    label: 'Выберите опцию',
    error: false,
    disabled: true,
    iconPosition: 'right',
    iconSize: 24,
  },
};

// С кастомным размером иконки
export const CustomIconSize: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '300px' }}>
        <SelectWithArrowIcon {...args} value={value} onChange={setValue} />
      </div>
    );
  },
  args: {
    options: defaultOptions,
    placeholder: 'Выберите значение',
    label: 'Большая иконка',
    error: false,
    disabled: false,
    iconPosition: 'right',
    iconSize: 32,
  },
};

