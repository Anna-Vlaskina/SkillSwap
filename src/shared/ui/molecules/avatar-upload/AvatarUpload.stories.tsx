import { type Meta, type StoryObj } from '@storybook/react-vite';
import AvatarUpload from './AvatarUpload';
import type { AvatarUploadProps } from './types';

const meta: Meta<typeof AvatarUpload> = {
  title: 'UI/Molecules/AvatarUpload',
  component: AvatarUpload,
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['sm', 'lg']
    },
    loading: { control: 'boolean' },
    avatarUrl: { control: 'text' },
    name: { control: 'text' },
    onChange: { action: 'file changed' }
  },
  args: {
    size: 'lg',
    name: 'Александр Иванов'
  }
};

export default meta;

type Story = StoryObj<typeof AvatarUpload>;

// Аватар без фото (для регистрации/первого добавления)
export const DefaultEmpty: Story = {
  name: 'Без фото, с кнопкой добавления фото',
  args: {
    avatarUrl: undefined,
    size: 'sm'
  },
  parameters: {
    docs: {
      description: {
        story: 'Состояние для регистрации или первого добавления аватара. Показывает иконку user и кнопку с плюсом.'
      }
    }
  }
};

// Аватар с фото (для редактирования профиля)
export const DefaultWithImage: Story = {
  name: 'С фото и кнопкой редактирования',
  args: {
    avatarUrl: 'https://iso.500px.com/wp-content/uploads/2023/03/Creative-studio-portrait-of-beautiful-hispanic-woman-with-diastema-By-Fabio-Formaggio-2-1500x1000.jpeg',
    size: 'lg'
  },
  parameters: {
    docs: {
      description: {
        story: 'Состояние для редактирования профиля. Показывает загруженное фото и кнопку с иконкой камеры для изменения.'
      }
    }
  }
};


// Для разных сценариев использования
export const UsageScenarios: Story = {
  name: 'Сценарии использования',
  render: () => (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column',
      gap: '40px',
      padding: '20px'
    }}>
      <div>
        <h3>Регистрация (новый пользователь)</h3>
        <AvatarUpload 
          size="sm" 
          name="Новый пользователь"
          avatarUrl={undefined}
        />
      </div>
      
      <div>
        <h3>Редактирование профиля</h3>
        <AvatarUpload 
          size="lg" 
          name="Александра Иванова"
          avatarUrl= "https://iso.500px.com/wp-content/uploads/2023/03/Creative-studio-portrait-of-beautiful-hispanic-woman-with-diastema-By-Fabio-Formaggio-2-1500x1000.jpeg"
        />
      </div>
    </div>
  )
};