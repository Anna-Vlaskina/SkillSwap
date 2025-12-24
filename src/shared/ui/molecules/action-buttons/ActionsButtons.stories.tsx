// ActionsButtons.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { ActionsButtons } from './ActionButtons';
import type { ButtonConfig } from './types';

const meta: Meta<typeof ActionsButtons> = {
  title: 'Components/ActionsButtons',
  component: ActionsButtons,
  tags: ['autodocs'],
  argTypes: {
    leftButton: {
      control: 'object',
      description: 'Конфигурация левой кнопки'
    },
    rightButton: {
      control: 'object',
      description: 'Конфигурация правой кнопки'
    },
    className: {
      control: 'text',
      description: 'Дополнительный CSS класс'
    }
  },
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof ActionsButtons>;

export default meta;
type Story = StoryObj<typeof ActionsButtons>;

// Базовые конфигурации кнопок для повторного использования
const defaultLeftButton: ButtonConfig = {
  label: 'Отмена',
  onClick: () => console.log('Отмена нажата'),
  variant: 'secondary',
  'aria-label': 'Кнопка отмены'
};

const defaultRightButton: ButtonConfig = {
  label: 'Сохранить',
  onClick: () => console.log('Сохранение нажато'),
  variant: 'primary',
  'aria-label': 'Кнопка сохранения'
};

const deleteButton: ButtonConfig = {
  label: 'Удалить',
  onClick: () => console.log('Удаление нажато'),
  variant: 'danger',
  'aria-label': 'Кнопка удаления'
};

const disabledButton: ButtonConfig = {
  label: 'Неактивная',
  onClick: () => console.log('Не должно сработать'),
  variant: 'secondary',
  disabled: true,
  'aria-label': 'Неактивная кнопка'
};

// Базовая история
export const Default: Story = {
  args: {
    leftButton: defaultLeftButton,
    rightButton: defaultRightButton,
  },
};

// История с кнопками удаления/отмены
export const DeleteCancel: Story = {
  args: {
    leftButton: deleteButton,
    rightButton: defaultLeftButton,
  },
  parameters: {
    docs: {
      description: {
        story: 'Комбинация для подтверждения удаления'
      }
    }
  }
};

// История с неактивной кнопкой
export const WithDisabledButton: Story = {
  args: {
    leftButton: disabledButton,
    rightButton: defaultRightButton,
  },
  parameters: {
    docs: {
      description: {
        story: 'Левая кнопка неактивна'
      }
    }
  }
};

// История с разными типами кнопок
export const MixedVariants: Story = {
  args: {
    leftButton: {
      label: 'Назад',
      onClick: () => console.log('Назад'),
      variant: 'outline',
    },
    rightButton: {
      label: 'Далее',
      onClick: () => console.log('Далее'),
      variant: 'primary',
    },
  },
};

// История с длинным текстом
export const LongTextButtons: Story = {
  args: {
    leftButton: {
      label: 'Отменить изменения и выйти',
      onClick: () => console.log('Длинная кнопка 1'),
      variant: 'secondary',
    },
    rightButton: {
      label: 'Сохранить все изменения и продолжить',
      onClick: () => console.log('Длинная кнопка 2'),
      variant: 'primary',
    },
  },
};

// История с иконками (если ButtonUI поддерживает иконки)
export const WithIcons: Story = {
  args: {
    leftButton: {
      label: 'Скачать',
      onClick: () => console.log('Скачать'),
      variant: 'secondary',
      // icon: 'download', // Раскомментировать если поддерживается
    },
    rightButton: {
      label: 'Загрузить',
      onClick: () => console.log('Загрузить'),
      variant: 'primary',
      // icon: 'upload', // Раскомментировать если поддерживается
    },
  },
  parameters: {
    docs: {
      description: {
        story: 'Кнопки с иконками (если компонент ButtonUI их поддерживает)'
      }
    }
  }
};

// История с пользовательским классом
export const WithCustomClass: Story = {
  args: {
    leftButton: defaultLeftButton,
    rightButton: defaultRightButton,
    className: 'custom-spacing',
  },
  parameters: {
    docs: {
      description: {
        story: 'С дополнительным CSS классом для стилизации контейнера'
      }
    }
  }
};

// История для мобильного вида
export const MobileLayout: Story = {
  args: {
    leftButton: defaultLeftButton,
    rightButton: defaultRightButton,
  },
  parameters: {
    viewport: {
      defaultViewport: 'mobile1',
    },
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <div style={{ 
        padding: '20px',
        width: '100%',
        maxWidth: '375px',
        margin: '0 auto'
      }}>
        <Story />
      </div>
    ),
  ],
};

// История в составе формы
export const InForm: Story = {
  render: () => {
    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      alert('Форма отправлена!');
    };

    const handleCancel = () => {
      alert('Изменения отменены!');
    };

    return (
      <div style={{ width: '500px', padding: '24px', border: '1px solid #ddd', borderRadius: '8px' }}>
        <h3 style={{ marginBottom: '20px' }}>Настройки профиля</h3>
        
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px' }}>Имя:</label>
            <input 
              type="text" 
              defaultValue="Иван Иванов"
              style={{ 
                width: '100%', 
                padding: '8px',
                border: '1px solid #ccc',
                borderRadius: '4px'
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '8px' }}>Email:</label>
            <input 
              type="email" 
              defaultValue="ivan@example.com"
              style={{ 
                width: '100%', 
                padding: '8px',
                border: '1px solid #ccc',
                borderRadius: '4px'
              }}
            />
          </div>

          <ActionsButtons
            leftButton={{
              label: 'Отмена',
              onClick: handleCancel,
              variant: 'secondary',
              type: 'button'
            }}
            rightButton={{
              label: 'Сохранить изменения',
              onClick: () => {}, // Обработчик в onSubmit формы
              variant: 'primary',
              type: 'submit'
            }}
          />
        </form>
      </div>
    );
  },
  parameters: {
    docs: {
      description: {
        story: 'Пример использования компонента в форме'
      }
    }
  }
};

// История с кастомными стилями через className
export const StyledContainer: Story = {
  args: {
    leftButton: defaultLeftButton,
    rightButton: defaultRightButton,
  },
  decorators: [
    (Story) => (
      <div>
        <style>
          {`
            .styled-actions {
              border: 2px dashed #4CAF50;
              border-radius: 12px;
              padding: 24px;
              background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
            }
          `}
        </style>
        <div className="styled-actions">
          <Story />
        </div>
      </div>
    ),
  ],
};

// История с перевернутым порядком
export const ReversedOrder: Story = {
  args: {
    leftButton: defaultRightButton, // Сохранить слева
    rightButton: defaultLeftButton, // Отмена справа
  },
  parameters: {
    docs: {
      description: {
        story: 'Альтернативный порядок кнопок (действие слева, отмена справа)'
      }
    }
  }
};