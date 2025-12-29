// MonthYearSelector.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { MonthYearSelector } from './MonthYearSelector';
import { useState } from 'react';

const meta: Meta<typeof MonthYearSelector> = {
  title: 'Components/MonthYearSelector',
  component: MonthYearSelector,
  tags: ['autodocs'],
  argTypes: {
    month: {
      control: { type: 'number', min: 1, max: 12 },
      description: 'Выбранный месяц (1-12)'
    },
    year: {
      control: { type: 'number' },
      description: 'Выбранный год'
    },
    onMonthChange: {
      action: 'month changed',
      description: 'Обработчик изменения месяца'
    },
    onYearChange: {
      action: 'year changed',
      description: 'Обработчик изменения года'
    },
    className: {
      control: 'text',
      description: 'Дополнительный CSS класс'
    }
  },
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof MonthYearSelector>;

export default meta;
type Story = StoryObj<typeof MonthYearSelector>;

// Шаблон с состоянием для интерактивных историй
const InteractiveTemplate = (args: any) => {
  const [month, setMonth] = useState(args.month || 1);
  const [year, setYear] = useState(args.year || new Date().getFullYear());

  return (
    <MonthYearSelector
      {...args}
      month={month}
      year={year}
      onMonthChange={setMonth}
      onYearChange={setYear}
    />
  );
};

// Базовая история
export const Default: Story = {
  args: {
    month: 6,
    year: new Date().getFullYear(),
  },
  render: InteractiveTemplate,
};

// История с текущей датой
export const CurrentDate: Story = {
  args: {
    month: new Date().getMonth() + 1, // Текущий месяц
    year: new Date().getFullYear(),    // Текущий год
  },
  render: InteractiveTemplate,
};

// История с пользовательским классом
export const WithCustomClass: Story = {
  args: {
    month: 3,
    year: 2023,
    className: 'custom-border',
  },
  render: InteractiveTemplate,
  parameters: {
    docs: {
      description: {
        story: 'Пример с дополнительным CSS классом для стилизации'
      }
    }
  }
};

// История с минимальными значениями
export const MinValues: Story = {
  args: {
    month: 1,
    year: new Date().getFullYear() - 10, // Самое старое значение из списка
  },
  render: InteractiveTemplate,
};

// История с максимальными значениями
export const MaxValues: Story = {
  args: {
    month: 12,
    year: new Date().getFullYear() + 10, // Самое новое значение из списка
  },
  render: InteractiveTemplate,
};

// История с состоянием по умолчанию
export const Empty: Story = {
  args: {
    month: undefined,
    year: undefined,
  },
  render: (args) => {
    const [month, setMonth] = useState<number | undefined>(args.month);
    const [year, setYear] = useState<number | undefined>(args.year);
    
    return (
      <MonthYearSelector
        {...args}
        month={month}
        year={year}
        onMonthChange={setMonth}
        onYearChange={setYear}
      />
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Компонент без выбранных значений'
      }
    }
  }
};

// История с ошибкой (если ваш компонент поддерживает)
export const WithErrorState: Story = {
  args: {
    month: 15, // Некорректное значение
    year: 1800, // Вне диапазона
  },
  render: InteractiveTemplate,
  parameters: {
    docs: {
      description: {
        story: 'Демонстрация поведения с некорректными значениями'
      }
    }
  }
};

// История в составе формы
export const InForm: Story = {
  render: () => {
    const [month, setMonth] = useState(1);
    const [year, setYear] = useState(2024);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      setSubmitted(true);
    };

    return (
      <div style={{ width: '400px' }}>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '16px' }}>
            <label htmlFor="name">Имя:</label>
            <input 
              id="name" 
              type="text" 
              style={{ marginLeft: '8px', padding: '4px' }}
            />
          </div>
          
          <div style={{ marginBottom: '24px' }}>
            <label style={{ display: 'block', marginBottom: '8px' }}>
              Дата начала:
            </label>
            <MonthYearSelector
              month={month}
              year={year}
              onMonthChange={setMonth}
              onYearChange={setYear}
            />
          </div>

          <button type="submit" style={{ padding: '8px 16px' }}>
            Отправить
          </button>
        </form>

        {submitted && (
          <div style={{ marginTop: '16px', padding: '12px', backgroundColor: '#f0f0f0' }}>
            Выбрана дата: {month}/{year}
          </div>
        )}
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Пример использования компонента внутри формы'
      }
    }
  }
};