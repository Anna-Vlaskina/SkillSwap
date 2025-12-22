import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { LikeButton } from './index';

const meta: Meta<typeof LikeButton> = {
  title: 'UI/LikeButton',
  component: LikeButton,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    liked: { 
      control: 'boolean',
      description: 'Состояние лайка'
    },
    onToggle: { 
      action: 'toggled',
      description: 'Обработчик переключения'
    },
    disabled: { 
      control: 'boolean',
      description: 'Заблокирована ли кнопка'
    },
    showCount: { 
      control: 'boolean',
      description: 'Показывать счетчик лайков'
    },
    count: { 
      control: 'number',
      description: 'Количество лайков'
    },
    size: { 
      control: 'select', 
      options: ['sm'],
      description: 'Размер кнопки (только sm)'
    }
  }
};

export default meta;
type Story = StoryObj<typeof LikeButton>;

// Интерактивная демонстрация с переключением
export const Interactive: Story = {
  render: () => {
    const [liked, setLiked] = useState(false);
    const [count, setCount] = useState(42);

    const handleToggle = () => {
      const newLiked = !liked;
      setLiked(newLiked);
      setCount(newLiked ? count + 1 : count - 1);
    };

    return (
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '30px', 
        alignItems: 'center',
        padding: '20px'
      }}>
        <div style={{ textAlign: 'center' }}>
          <h4 style={{ marginBottom: '10px' }}>Интерактивный пример</h4>
          <div style={{ transform: 'scale(2)', margin: '20px 0' }}>
            <LikeButton 
              liked={liked} 
              onToggle={handleToggle}
              ariaLabel={liked ? 'Убрать лайк' : 'Поставить лайк'}
            />
          </div>
        </div>

        <div style={{ 
          display: 'flex', 
          gap: '30px', 
          alignItems: 'flex-start',
          flexWrap: 'wrap'
        }}>
          <div style={{ textAlign: 'center' }}>
            <h4>Со счетчиком</h4>
            <div style={{ margin: '10px 0' }}>
              <LikeButton 
                liked={liked} 
                onToggle={handleToggle}
                showCount
                count={count}
              />
            </div>
          </div>
          
          <div style={{ textAlign: 'center' }}>
            <h4>Заблокировано</h4>
            <div style={{ margin: '10px 0' }}>
              <LikeButton 
                liked={true} 
                onToggle={() => {}}
                disabled
                showCount
                count={5}
              />
            </div>
          </div>

          <div style={{ textAlign: 'center' }}>
            <h4>Не лайкнуто</h4>
            <div style={{ margin: '10px 0' }}>
              <LikeButton 
                liked={false} 
                onToggle={() => {}}
                showCount
                count={0}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }
};
