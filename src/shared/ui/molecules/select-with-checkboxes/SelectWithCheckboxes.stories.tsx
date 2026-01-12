import type { Meta, StoryObj } from '@storybook/react';
import React, { useState } from 'react';
import SelectWithCheckboxes from './SelectWithCheckboxes';
import type { SelectWithCheckboxesProps } from './types';

const meta: Meta<typeof SelectWithCheckboxes> = {
  title: 'Shared/UI/Molecules/SelectWithCheckboxes',
  component: SelectWithCheckboxes,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'Компонент для множественного выбора значений через чекбоксы. Объединяет функциональность SelectWithArrowIcon с возможностью выбора нескольких элементов.',
      },
    },
  },
  argTypes: {
    options: {
      description: 'Массив опций для выбора',
      control: 'object',
    },
    selectedValues: {
      description: 'Массив выбранных значений',
      control: 'object',
    },
    onChange: {
      description: 'Колбэк при изменении выбранных значений',
      action: 'onChange',
    },
    placeholder: {
      description: 'Текст плейсхолдера',
      control: 'text',
    },
    showSelectAll: {
      description: 'Показывать ли опцию "Выбрать все"',
      control: 'boolean',
    },
    searchable: {
      description: 'Включить поиск по опциям',
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof SelectWithCheckboxes>;

const mockOptions = [
  { value: 'react', label: 'React' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'design', label: 'Дизайн' },
  { value: 'english', label: 'Английский язык' },
  { value: 'marketing', label: 'Маркетинг' },
  { value: 'cooking', label: 'Кулинария' },
  { value: 'music', label: 'Музыка' },
  { value: 'photography', label: 'Фотография' },
  { value: 'writing', label: 'Писательство' },
  { value: 'yoga', label: 'Йога' },
];

/**
 * Обертка для управления состоянием в Storybook
 */
const SelectWithCheckboxesWithState = (args: SelectWithCheckboxesProps) => {
  const [selectedValues, setSelectedValues] = useState<string[]>(
    args.selectedValues || []
  );

  return (
    <div style={{ width: '400px' }}>
      <SelectWithCheckboxes
        {...args}
        selectedValues={selectedValues}
        onChange={(newValues) => {
          setSelectedValues(newValues);
          args.onChange?.(newValues);
        }}
      />
    </div>
  );
};

/**
 * Базовый пример использования
 */
export const Default: Story = {
  args: {
    options: mockOptions,
    selectedValues: [],
    placeholder: 'Выберите навыки',
    showSelectAll: false,
    searchable: false,
  },
  render: (args) => <SelectWithCheckboxesWithState {...args} />,
};

/**
 * С выбранными значениями
 */
export const WithSelectedValues: Story = {
  args: {
    options: mockOptions,
    selectedValues: ['react', 'typescript', 'design'],
    placeholder: 'Выберите навыки',
    showSelectAll: false,
    searchable: false,
  },
  render: (args) => <SelectWithCheckboxesWithState {...args} />,
};

/**
 * С опцией "Выбрать все"
 */
export const WithSelectAll: Story = {
  args: {
    options: mockOptions,
    selectedValues: [],
    placeholder: 'Выберите навыки',
    showSelectAll: true,
    selectAllLabel: 'Выбрать все',
    searchable: false,
  },
  render: (args) => <SelectWithCheckboxesWithState {...args} />,
};

/**
 * С поиском
 */
export const Searchable: Story = {
  args: {
    options: mockOptions,
    selectedValues: [],
    placeholder: 'Выберите навыки',
    showSelectAll: false,
    searchable: true,
  },
  render: (args) => <SelectWithCheckboxesWithState {...args} />,
};

/**
 * С поиском и опцией "Выбрать все"
 */
export const SearchableWithSelectAll: Story = {
  args: {
    options: mockOptions,
    selectedValues: [],
    placeholder: 'Выберите навыки',
    showSelectAll: true,
    selectAllLabel: 'Выбрать все',
    searchable: true,
  },
  render: (args) => <SelectWithCheckboxesWithState {...args} />,
};

/**
 * С ограничением отображаемых элементов
 */
export const WithMaxDisplayedItems: Story = {
  args: {
    options: mockOptions,
    selectedValues: ['react', 'typescript', 'design', 'english', 'marketing'],
    placeholder: 'Выберите навыки',
    showSelectAll: false,
    searchable: false,
    maxDisplayedItems: 2,
  },
  render: (args) => <SelectWithCheckboxesWithState {...args} />,
};

/**
 * С лейблом
 */
export const WithLabel: Story = {
  args: {
    options: mockOptions,
    selectedValues: [],
    placeholder: 'Выберите навыки',
    label: 'Навыки',
    showSelectAll: false,
    searchable: false,
  },
  render: (args) => <SelectWithCheckboxesWithState {...args} />,
};

/**
 * С отключенными опциями
 */
export const WithDisabledOptions: Story = {
  args: {
    options: [
      ...mockOptions,
      { value: 'disabled1', label: 'Отключенный навык 1', disabled: true },
      { value: 'disabled2', label: 'Отключенный навык 2', disabled: true },
    ],
    selectedValues: [],
    placeholder: 'Выберите навыки',
    showSelectAll: true,
    searchable: false,
  },
  render: (args) => <SelectWithCheckboxesWithState {...args} />,
};

/**
 * С ошибкой
 */
export const WithError: Story = {
  args: {
    options: mockOptions,
    selectedValues: [],
    placeholder: 'Выберите навыки',
    error: true,
    showSelectAll: false,
    searchable: false,
  },
  render: (args) => <SelectWithCheckboxesWithState {...args} />,
};

/**
 * Отключенное состояние
 */
export const Disabled: Story = {
  args: {
    options: mockOptions,
    selectedValues: ['react', 'typescript'],
    placeholder: 'Выберите навыки',
    disabled: true,
    showSelectAll: false,
    searchable: false,
  },
  render: (args) => <SelectWithCheckboxesWithState {...args} />,
};

