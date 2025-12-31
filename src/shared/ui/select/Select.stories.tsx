import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import Select from './Select';
import type { SelectOption } from './type';

const meta: Meta<typeof Select> = {
  title: 'UI/Select',
  component: Select,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Select>;

const defaultOptions: SelectOption[] = [
  { value: 'option1', label: 'Опция 1' },
  { value: 'option2', label: 'Опция 2' },
  { value: 'option3', label: 'Опция 3' },
];

// Базовый пример (контролируемый)
export const Default: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('');
    const [isOpen, setIsOpen] = useState(false);
    return (
      <div style={{ width: '300px' }}>
        <Select
          {...args}
          value={value}
          onChange={setValue}
          isOpen={isOpen}
          onToggle={setIsOpen}
        />
      </div>
    );
  },
  args: {
    options: defaultOptions,
    placeholder: 'Выберите значение',
    error: false,
    disabled: false,
  },
};

// С выбранным значением
export const WithValue: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('option2');
    const [isOpen, setIsOpen] = useState(false);
    return (
      <div style={{ width: '300px' }}>
        <Select
          {...args}
          value={value}
          onChange={setValue}
          isOpen={isOpen}
          onToggle={setIsOpen}
        />
      </div>
    );
  },
  args: {
    options: defaultOptions,
    placeholder: 'Выберите значение',
    error: false,
    disabled: false,
  },
};

// Отключенный
export const Disabled: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('');
    const [isOpen, setIsOpen] = useState(false);
    return (
      <div style={{ width: '300px' }}>
        <Select
          {...args}
          value={value}
          onChange={setValue}
          isOpen={isOpen}
          onToggle={setIsOpen}
        />
      </div>
    );
  },
  args: {
    options: defaultOptions,
    placeholder: 'Выберите значение',
    error: false,
    disabled: true,
  },
};

// С ошибкой
export const Error: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('');
    const [isOpen, setIsOpen] = useState(false);
    return (
      <div style={{ width: '300px' }}>
        <Select
          {...args}
          value={value}
          onChange={setValue}
          isOpen={isOpen}
          onToggle={setIsOpen}
        />
      </div>
    );
  },
  args: {
    options: defaultOptions,
    placeholder: 'Выберите значение',
    error: true,
    disabled: false,
  },
};

// С кастомным плейсхолдером
export const CustomPlaceholder: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('');
    const [isOpen, setIsOpen] = useState(false);
    return (
      <div style={{ width: '300px' }}>
        <Select
          {...args}
          value={value}
          onChange={setValue}
          isOpen={isOpen}
          onToggle={setIsOpen}
        />
      </div>
    );
  },
  args: {
    options: defaultOptions,
    placeholder: 'Пожалуйста, выберите опцию',
    error: false,
    disabled: false,
  },
};

// С большим количеством опций
export const ManyOptions: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('');
    const [isOpen, setIsOpen] = useState(false);
    return (
      <div style={{ width: '300px' }}>
        <Select
          {...args}
          value={value}
          onChange={setValue}
          isOpen={isOpen}
          onToggle={setIsOpen}
        />
      </div>
    );
  },
  args: {
    options: [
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
    ],
    placeholder: 'Выберите значение',
    error: false,
    disabled: false,
  },
};

// Комплексный пример: с выбранным значением и ошибкой
export const WithValueAndError: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('option1');
    const [isOpen, setIsOpen] = useState(false);
    return (
      <div style={{ width: '300px' }}>
        <Select
          {...args}
          value={value}
          onChange={setValue}
          isOpen={isOpen}
          onToggle={setIsOpen}
        />
      </div>
    );
  },
  args: {
    options: defaultOptions,
    placeholder: 'Выберите значение',
    error: true,
    disabled: false,
  },
};

// Демонстрация контролируемости: всегда открыт
export const AlwaysOpen: Story = {
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '300px' }}>
        <Select
          {...args}
          value={value}
          onChange={setValue}
          isOpen={true}
          onToggle={() => {}}
        />
      </div>
    );
  },
  args: {
    options: defaultOptions,
    placeholder: 'Выберите значение',
    error: false,
    disabled: false,
  },
};

