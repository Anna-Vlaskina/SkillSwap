import type { Meta, StoryObj } from '@storybook/react-vite';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import { FavoritesPage } from './ui/FavoritesPage';
import { User } from '@/entities/User/model/types';
import { favoritesReducer, initializeFavorites } from '@/features/favorites/model/slice';
import { FavoritesStorage } from '@/features/favorites/lib/storage';

// Моковые навыки, которые будут в избранном для демонстрации
const MOCK_LIKED_SKILL_IDS = [1, 2, 3, 4, 5];

const createStoreWithLiked = () => {
  const store = configureStore({
    reducer: {
      favorites: favoritesReducer,
    },
  });

  // Инициализируем избранное с моковыми данными для Storybook
  if (typeof window !== 'undefined') {
    FavoritesStorage.setFavorites(MOCK_LIKED_SKILL_IDS);
  }

  store.dispatch(initializeFavorites());

  return store;
};

// Декоратор только для Router: он должен быть один на историю
const withRouter = (Story: any) => {
  return (
    <MemoryRouter>
      <Story />
    </MemoryRouter>
  );
};

// Декоратор для историй, где есть избранное (использует MOCK_LIKED_SKILL_IDS)
const withLikedStore = (Story: any) => {
  const store = createStoreWithLiked();

  return (
    <Provider store={store}>
      <Story />
    </Provider>
  );
};

// Декоратор для EmptyFavorites: чистим storage и создаём пустой store
const withEmptyStore = (Story: any) => {
  if (typeof window !== 'undefined') {
    FavoritesStorage.clear();
  }

  const store = configureStore({
    reducer: {
      favorites: favoritesReducer,
    },
  });

  store.dispatch(initializeFavorites());

  return (
    <Provider store={store}>
      <Story />
    </Provider>
  );
};

const meta = {
  title: 'Pages/FavoritesPage',
  component: FavoritesPage,
  decorators: [withRouter], // <-- Router теперь только здесь
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof FavoritesPage>;

export default meta;
type Story = StoryObj<typeof meta>;

const mockUser: User = {
  id: 1,
  name: 'Мария',
  avatar:
    'https://iso.500px.com/wp-content/uploads/2023/03/Creative-studio-portrait-of-beautiful-hispanic-woman-with-diastema-By-Fabio-Formaggio-2-1500x1000.jpeg',
  city: 'moscow',
  email: 'Mariia@gmail.com',
  gender: 'female',
  birthDate: '1995-10-28',
  age: '28',
  about:
    'Люблю учиться новому, особенно если это можно делать за чаем и в пижаме. Всегда готова пообщаться и обменяться чем-то интересным!',
  password: '',
};

// Моковая функция для загрузки избранных пользователей
// Возвращает только пользователей, у которых есть навыки в избранном
const createMockLoadFavorites = (totalUsers: number, delay: number = 500) => {
  return async ({
    page,
    limit,
  }: {
    page: number;
    limit: number;
    sortOptions?: Array<{ field: string; direction: 'asc' | 'desc' }>;
  }): Promise<User[]> => {
    await new Promise((resolve) => setTimeout(resolve, delay));

    // Получаем список избранных навыков
    const favoriteSkillIds =
      typeof window !== 'undefined'
        ? FavoritesStorage.getLikedSkills()
        : MOCK_LIKED_SKILL_IDS;

    // Если нет избранных навыков, возвращаем пустой массив
    if (favoriteSkillIds.length === 0) {
      return [];
    }

    // Фильтруем пользователей: показываем только тех, чьи ID соответствуют избранным навыкам
    // (в реальном приложении здесь была бы проверка навыков пользователя)
    const availableUserIds = favoriteSkillIds.slice(0, totalUsers);

    const startIndex = (page - 1) * limit;
    const endIndex = Math.min(startIndex + limit, availableUserIds.length);
    const usersCount = endIndex - startIndex;

    if (usersCount <= 0) {
      return [];
    }

    const users: User[] = Array.from({ length: usersCount }).map((_, index) => {
      const globalIndex = startIndex + index;
      const userId = availableUserIds[globalIndex];

      return {
        id: userId,
        name: `Пользователь ${userId}`,
        avatar: `https://i.pravatar.cc/150?img=${userId % 70}`,
        city: ['Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань'][
          userId % 5
        ],
        email: `user${userId}@example.com`,
        gender: userId % 2 === 0 ? 'male' : 'female',
        birthDate: `199${userId % 10}-0${(userId % 9) + 1}-${(userId % 28) + 1}`,
        age: String(20 + Math.floor(Math.random() * 40)),
        about: `Описание пользователя ${userId}`,
        password: '',
      };
    });

    return users;
  };
};

// Моковая функция для пустого списка избранного
const mockLoadFavoritesEmpty = async ({
  page,
  limit,
}: {
  page: number;
  limit: number;
  sortOptions?: Array<{ field: string; direction: 'asc' | 'desc' }>;
}): Promise<User[]> => {
  await new Promise((resolve) => setTimeout(resolve, 500));
  return [];
};

export const Default: Story = {
  decorators: [withLikedStore],
  args: {
    user: mockUser,
    loadFavorites: createMockLoadFavorites(20, 600),
    onLogoClick: () => console.log('Logo clicked'),
    onSearch: (value) => console.log('Search:', value),
    onThemeToggle: () => console.log('Theme toggled'),
    onNotifications: () => console.log('Notifications clicked'),
    onLikes: () => console.log('Likes clicked'),
    onProfile: () => console.log('Profile clicked'),
    onUserClick: (userId) => console.log('User clicked:', userId),
    onLikeClick: (userId) => console.log('Like clicked:', userId),
  },
};

export const WithManyFavorites: Story = {
  decorators: [withLikedStore],
  args: {
    user: mockUser,
    loadFavorites: createMockLoadFavorites(50, 700),
    onLogoClick: () => console.log('Logo clicked'),
    onSearch: (value) => console.log('Search:', value),
    onThemeToggle: () => console.log('Theme toggled'),
    onNotifications: () => console.log('Notifications clicked'),
    onLikes: () => console.log('Likes clicked'),
    onProfile: () => console.log('Profile clicked'),
    onUserClick: (userId) => console.log('User clicked:', userId),
    onLikeClick: (userId) => console.log('Like clicked:', userId),
  },
};

export const EmptyFavorites: Story = {
  decorators: [withEmptyStore],
  args: {
    user: mockUser,
    loadFavorites: mockLoadFavoritesEmpty,
    onLogoClick: () => console.log('Logo clicked'),
    onSearch: (value) => console.log('Search:', value),
    onThemeToggle: () => console.log('Theme toggled'),
    onNotifications: () => console.log('Notifications clicked'),
    onLikes: () => console.log('Likes clicked'),
    onProfile: () => console.log('Profile clicked'),
    onUserClick: (userId) => console.log('User clicked:', userId),
    onLikeClick: (userId) => console.log('Like clicked:', userId),
  },
};