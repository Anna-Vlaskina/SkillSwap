import type { Meta, StoryObj } from '@storybook/react';
import { ProfileCard } from '@/widgets/ProfileCard/ProfileCard';
import { UserActionId } from '@/shared/ui/molecules/UserActionsList';
import { useState } from 'react';
import { ProfileFormData } from './types';


const meta = {
title: 'Widgets/ProfileCard',
component: ProfileCard,
parameters: {
layout: 'centered',
},
} satisfies Meta<typeof ProfileCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    activeActionId: 'profile' as UserActionId,
    formData: {
      name: 'Александра Иванова',
      email: 'a.ivanovа@example.com',
      birthDate: new Date('1990-05-15'),
      gender: 'female',
      city: 'moscow',
      about: 'Фронтенд-разработчик с 5-летним опытом.',
    },
    avatarUrl: 'https://iso.500px.com/wp-content/uploads/2023/03/Creative-studio-portrait-of-beautiful-hispanic-woman-with-diastema-By-Fabio-Formaggio-2-1500x1000.jpeg',
    onChange: (field, value) => console.log(`Field ${field} changed:`, value),
    onActionSelect: (id) => console.log('Action selected:', id),
  },
};

export const InteractiveForm: Story = {
  render: () => {
    const [formData, setFormData] = useState<ProfileFormData>({
      name: '',
      email: '',
      birthDate: null,
      gender: '',
      city: '',
      about: '',
    });

    const handleChange = (field: keyof ProfileFormData, value: unknown) => {
      setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSave = () => {
      alert('Профиль сохранен!');
    };

    // Проверка валидности
    const isNameValid = formData.name.trim() !== '';
    const isEmailValid = formData.email.trim() !== '' && formData.email.includes('@');
    const isFormValid = isNameValid && isEmailValid;

    return (
      <div>
        <ProfileCard
          activeActionId="profile"
          formData={formData}
          onChange={handleChange}
          onActionSelect={() => {}}
          onSave={handleSave}
          saveButtonDisabled={!isFormValid}
        />
        
      </div>
    );
  },
  args: {
    activeActionId: 'profile' as UserActionId,
    formData: {
      name: '',
      email: '',
      birthDate: null,
      gender: '',
      city: '',
      about: '',
    } as ProfileFormData,
    onChange: () => {},
    onActionSelect: () => {},
    onSave: () => {},
  },
  parameters: {
    docs: {
      description: {
        story: 'Интерактивная форма. Кнопка "Сохранить" неактивна (серый цвет) пока не заполнены поля "Имя" и "Email".',
      },
    },
  },
};