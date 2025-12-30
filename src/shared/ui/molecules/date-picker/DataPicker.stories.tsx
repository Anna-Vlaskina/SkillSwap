import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { DatePicker } from './DatePicker';

const meta: Meta<typeof DatePicker> = {
  title: 'Components/DatePicker',
  component: DatePicker,
  parameters: {
    layout: 'centered',
  },
};

export default meta;

type Story = StoryObj<typeof DatePicker>;

// Основная стори
export const Основной: Story = {
  render: () => {
    const [date, setDate] = useState<Date | null>(null);
    
    return (
      <div style={{ width: '300px' }}>
        <DatePicker 
          selected={date}
          onChange={setDate}
          placeholder="Выберите дату"
        />
      </div>
    );
  },
};

// Отключенный
export const Отключенный: Story = {
  render: () => {
    const [date, setDate] = useState<Date | null>(null);
    
    return (
      <div style={{ width: '300px' }}>
        <DatePicker 
          selected={date}
          onChange={setDate}
          disabled={true}
          placeholder="Дата недоступна"
        />
      </div>
    );
  },
};

// С предустановленной датой
export const СДатой: Story = {
  render: () => {
    const [date, setDate] = useState<Date | null>(new Date());
    
    return (
      <div style={{ width: '300px' }}>
        <DatePicker 
          selected={date}
          onChange={setDate}
          placeholder="дд.мм.гггг"
        />
        <div style={{ marginTop: '10px', fontSize: '12px' }}>
          Выбрано: {date ? date.toLocaleDateString('ru-RU') : 'нет'}
        </div>
      </div>
    );
  },
};