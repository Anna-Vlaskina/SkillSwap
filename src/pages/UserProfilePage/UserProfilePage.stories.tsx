import type { Meta, StoryObj } from '@storybook/react-vite';
import { UserProfilePage } from './ui/UserProfilePage';
import { User } from '@/entities/User/model/types';
import { MemoryRouter } from 'react-router-dom';

const meta = {
  title: 'Pages/UserProfilePage',
  component: UserProfilePage,
  decorators: [
    (Story) => (
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof UserProfilePage>;

export default meta;
type Story = StoryObj<typeof meta>;

const mockUser: User = {
  id: 1,
  name: 'Мария',
  avatar: 'https://iso.500px.com/wp-content/uploads/2023/03/Creative-studio-portrait-of-beautiful-hispanic-woman-with-diastema-By-Fabio-Formaggio-2-1500x1000.jpeg',
  city: 'moscow',
  email: 'Mariia@gmail.com',
  gender: 'female',
  birthDate: '1995-10-28',
  age: '28',
  about: 'Люблю учиться новому, особенно если это можно делать за чаем и в пижаме. Всегда готова пообщаться и обменяться чем-то интересным!',
  password: '',
};

export const Default: Story = {
  args: {
    user: mockUser,
    onLogoClick: () => console.log('Logo clicked'),
    onSearch: (value) => console.log('Search:', value),
    onThemeToggle: () => console.log('Theme toggled'),
    onNotifications: () => console.log('Notifications clicked'),
    onLikes: () => console.log('Likes clicked'),
    onProfile: () => console.log('Profile clicked'),
    onActionSelect: (id) => console.log('Action selected:', id),
    onSave: (formData) => {
      console.log('Profile saved:', formData);
      alert('Профиль сохранен!');
    },
    onAvatarChange: (file) => console.log('Avatar changed:', file.name),
  },
};

export const WithEmptyFields: Story = {
  args: {
    user: {
      id: 2,
      name: '',
      avatar: '',
      city: '',
      email: '',
      gender: 'male',
      birthDate: '',
      age: '',
      about: '',
      password: '',
    },
    onLogoClick: () => console.log('Logo clicked'),
    onSearch: (value) => console.log('Search:', value),
    onThemeToggle: () => console.log('Theme toggled'),
    onNotifications: () => console.log('Notifications clicked'),
    onLikes: () => console.log('Likes clicked'),
    onProfile: () => console.log('Profile clicked'),
    onActionSelect: (id) => console.log('Action selected:', id),
    onSave: (formData) => {
      console.log('Profile saved:', formData);
      alert('Профиль сохранен!');
    },
    onAvatarChange: (file) => console.log('Avatar changed:', file.name),
  },
};

export const WithMinimalData: Story = {
  args: {
    user: {
      id: 3,
      name: 'Иван',
      avatar: 'https://i.pravatar.cc/150?u=ivan',
      city: 'spb',
      email: 'ivan@example.com',
      gender: 'male',
      birthDate: '1990-01-01',
      age: '34',
      about: 'Разработчик',
      password: '',
    },
    onLogoClick: () => console.log('Logo clicked'),
    onSearch: (value) => console.log('Search:', value),
    onThemeToggle: () => console.log('Theme toggled'),
    onNotifications: () => console.log('Notifications clicked'),
    onLikes: () => console.log('Likes clicked'),
    onProfile: () => console.log('Profile clicked'),
    onActionSelect: (id) => console.log('Action selected:', id),
    onSave: (formData) => {
      console.log('Profile saved:', formData);
      alert('Профиль сохранен!');
    },
    onAvatarChange: (file) => console.log('Avatar changed:', file.name),
  },
};
