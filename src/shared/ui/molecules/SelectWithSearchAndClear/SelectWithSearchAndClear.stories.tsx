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

// Базовый пример (нет значения)
export const DefaultEmpty: Story = {
  name: 'Пустой (без значения)',
  render: (args) => {
    const [value, setValue] = useState<string>('');
    return (
      <div style={{ width: '300px' }}>
        <SelectWithSearchAndClear 
          {...args} 
          value={value} 
          onChange={setValue} 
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
  name: 'С выбранным значением',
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
    error: false,
    disabled: false,
  },
  parameters: {
    docs: {
      description: {
        story: 'Состояние с выбранным значением. Показывает крестик для очистки (когда закрыто).'
      }
    }
  }
};

// Показывает все состояния вместе
export const AllStates: Story = {
  name: 'Все состояния',
  render: () => {
    const [value1, setValue1] = useState<string>('');
    const [value2, setValue2] = useState<string>('option2');
    const [value3, setValue3] = useState<string>('option3');
    
    return (
      <div style={{ 
        width: '320px', 
        display: 'flex', 
        flexDirection: 'column',
        gap: '20px'
      }}>
        <div>
          <h4>1. Пустой (стрелочка ↓)</h4>
          <SelectWithSearchAndClear
            value={value1}
            options={defaultOptions}
            onChange={setValue1}
            placeholder="Выберите опцию"
          />
        </div>
        
        <div>
          <h4>2. С значением (крестик ✕)</h4>
          <SelectWithSearchAndClear
            value={value2}
            options={defaultOptions}
            onChange={setValue2}
            placeholder="Выберите опцию"
          />
        </div>
        
        <div>
          <h4>3. С ошибкой</h4>
          <SelectWithSearchAndClear
            value={value3}
            options={defaultOptions}
            onChange={setValue3}
            placeholder="Выберите опцию"
            error={true}
          />
        </div>
        
        <div>
          <h4>4. Отключенный</h4>
          <SelectWithSearchAndClear
            value="option4"
            options={defaultOptions}
            onChange={() => {}}
            placeholder="Выберите опцию"
            disabled={true}
          />
        </div>
        
        <div>
          <h4>5. Отключенный с значением</h4>
          <SelectWithSearchAndClear
            value="option5"
            options={defaultOptions}
            onChange={() => {}}
            placeholder="Выберите опцию"
            disabled={true}
          />
        </div>
      </div>
    );
  },
};

// С большим количеством опций
export const ManyOptions: Story = {
  name: 'Много опций',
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
    placeholder: 'Выберите из 10 вариантов',
    error: false,
    disabled: false,
  },
};

// Демонстрация очистки
export const ClearDemo: Story = {
  name: 'Демо: Очистка значения',
  render: () => {
    const [value, setValue] = useState<string>('option2');
    
    return (
      <div style={{ width: '300px' }}>
        <div style={{ marginBottom: '20px' }}>
          <p><strong>Выбрано:</strong> {value || 'ничего'}</p>
          <button 
            onClick={() => setValue('option3')}
            style={{ marginRight: '10px', padding: '8px 12px' }}
          >
            Выбрать "Опция 3"
          </button>
          <button 
            onClick={() => setValue('')}
            style={{ padding: '8px 12px' }}
          >
            Очистить программно
          </button>
        </div>
        
        <SelectWithSearchAndClear
          value={value}
          options={defaultOptions}
          onChange={setValue}
          placeholder="Кликните крестик чтобы очистить"
        />
        
        <div style={{ marginTop: '20px', fontSize: '14px', color: '#666' }}>
          <p>🎯 <strong>Поведение:</strong></p>
          <ul>
            <li>Стрелочка → когда пусто и закрыто</li>
            <li>Крестик → когда есть значение и закрыто</li>
            <li>Ничего → когда открыто (вне зависимости от значения)</li>
          </ul>
        </div>
      </div>
    );
  },
};
