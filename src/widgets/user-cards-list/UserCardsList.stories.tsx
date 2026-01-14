import React from 'react';
import { Meta, StoryFn } from '@storybook/react';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { UserCardsList } from './ui/UserCardsList';
import { User } from '@/entities/User/model/types';
import { authReducer } from '@/features/auth';
import { favoritesReducer } from '@/features/favorites/model/slice';
import { AuthState } from '@/features/auth';
import { FavoritesState } from '@/features/favorites/model/types';

// Создаем store с вашими редьюсерами
const mockStore = configureStore({
  reducer: {
    auth: authReducer,
    favorites: favoritesReducer,
  },
  preloadedState: {
    auth: {
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
      isInitialized: true,
    } as AuthState,
    favorites: {
      likedSkillIds: [],
      status: 'idle',
      error: null,
    } as FavoritesState,
  },
});

export default {
  title: 'Widgets/UserCardsList',
  component: UserCardsList,
  decorators: [
    Story => (
      <Provider store={mockStore}>
        <BrowserRouter>
          <Story />
        </BrowserRouter>
      </Provider>
    ),
  ],
} as Meta<typeof UserCardsList>;

const Template: StoryFn<typeof UserCardsList> = args => (
  <div
    style={{
      padding: '20px',
      maxWidth: '1200px',
      margin: '0 auto',
      backgroundColor: '#f5f5f5',
      minHeight: '100vh',
    }}
  >
    <UserCardsList {...args} />
  </div>
);

// Моковые данные для навыков
const mockLearnSkills = [
  { id: '1', name: 'Английский язык' },
  { id: '2', name: 'Гитара' },
  { id: '3', name: 'Фотография' },
];

const mockTeachSkills = [
  { id: '1', name: 'React' },
  { id: '2', name: 'TypeScript' },
  { id: '3', name: 'UI/UX Design' },
  { id: '4', name: 'Node.js' },
];

// Моковая функция для загрузки пользователей
const createMockLoadUsers = (totalUsers: number, delay: number = 500) => {
  return async ({ page, limit }: { page: number; limit: number; sortOptions?: any[] }) => {
    // Имитация задержки сети
    await new Promise(resolve => setTimeout(resolve, delay));

    const startIndex = (page - 1) * limit;
    const endIndex = Math.min(startIndex + limit, totalUsers);
    const usersCount = endIndex - startIndex;

    if (usersCount <= 0) {
      return [];
    }

    const users: Array<User & Record<string, any>> = Array.from({ length: usersCount }).map(
      (_, index) => {
        const globalIndex = startIndex + index + 1;
        const ageNumber = 20 + Math.floor(Math.random() * 40);

        return {
          // Обязательные поля из User
          id: globalIndex,
          name: `Пользователь ${globalIndex}`,
          avatar: `https://i.pravatar.cc/150?img=${globalIndex % 70}`,
          city: ['Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Казань'][
            globalIndex % 5
          ],
          email: `user${globalIndex}@example.com`,
          gender: Math.random() > 0.5 ? 'male' : 'female',
          birthDate: `1990-01-${String((globalIndex % 28) + 1).padStart(2, '0')}`,
          age: String(ageNumber),
          about: `Я разработчик с ${5 + (globalIndex % 10)} летним опытом. Люблю программирование и путешествия.`,
          password: 'hashed_password_123',

          // Дополнительные поля (не из типа User, но нужные для UserCard)
          isLiked: Math.random() > 0.7,
          title: [
            'Frontend Developer',
            'Backend Developer',
            'Designer',
            'Product Manager',
            'QA Engineer',
          ][globalIndex % 5],
          rating: 3.5 + Math.random() * 1.5,
          reviewsCount: Math.floor(Math.random() * 100),
          learnSkills: mockLearnSkills.slice(0, 1 + (globalIndex % 3)),
          teachSkills: mockTeachSkills.slice(0, 2 + (globalIndex % 2)),
        };
      }
    );

    return users;
  };
};

// Моковая функция для загрузки с ошибкой
const mockLoadUsersWithError = async ({ page, limit }: { page: number; limit: number }) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  throw new Error('Ошибка соединения с сервером');
};

// Моковая функция для пустого списка
const mockLoadUsersEmpty = async ({ page, limit }: { page: number; limit: number }) => {
  await new Promise(resolve => setTimeout(resolve, 500));
  return [];
};

export const Default = Template.bind({});
Default.args = {
  loadUsers: createMockLoadUsers(50, 800),
  title: 'Рекомендуемые пользователи',
  initialLimit: 6,
  showShowAllButton: true,
  showAllButtonText: 'Смотреть всех',
  onUserClick: (userId: number) => {
    console.log('Клик по пользователю с ID:', userId);
  },
  onLikeClick: (userId: number) => {
    console.log('Клик по лайку пользователя с ID:', userId);
  },
};

export const OnMainPage = Template.bind({});
OnMainPage.args = {
  loadUsers: createMockLoadUsers(30, 600),
  title: 'Недавние пользователи',
  initialLimit: 6,
  showShowAllButton: true,
};

export const OnFavoritesPage = Template.bind({});
OnFavoritesPage.args = {
  loadUsers: createMockLoadUsers(100, 700),
  title: 'Избранные пользователи',
  initialLimit: 12,
  showShowAllButton: false,
};

export const EmptyList = Template.bind({});
EmptyList.args = {
  loadUsers: mockLoadUsersEmpty,
  title: 'Пустой список',
  showShowAllButton: false,
};

export const ErrorState = Template.bind({});
ErrorState.args = {
  loadUsers: mockLoadUsersWithError,
  title: 'Ошибка загрузки',
  showShowAllButton: true,
};

export const SmallInitialLimit = Template.bind({});
SmallInitialLimit.args = {
  loadUsers: createMockLoadUsers(20, 500),
  title: 'Популярные',
  initialLimit: 4,
  showShowAllButton: true,
  showAllButtonText: 'Показать еще',
};

export const WithSortOptions = Template.bind({});
WithSortOptions.args = {
  loadUsers: createMockLoadUsers(40, 600),
  title: 'Пользователи с сортировкой',
  initialLimit: 8,
  showShowAllButton: true,
  sortOptions: [{ field: 'name', direction: 'asc' }],
};

// Стори для авторизованного пользователя
export const WithAuthenticatedUser = Template.bind({});
WithAuthenticatedUser.args = {
  ...Default.args,
  title: 'Для вас (вы авторизованы)',
};

// Создаем отдельный store для авторизованного пользователя
const authenticatedStore = configureStore({
  reducer: {
    auth: authReducer,
    favorites: favoritesReducer,
  },
  preloadedState: {
    auth: {
      user: {
        id: 1,
        name: 'Иван Иванов',
        avatar: 'https://i.pravatar.cc/150?img=1',
        city: 'Москва',
        email: 'ivan@example.com',
        gender: 'male',
        birthDate: '1990-01-01',
        age: '35',
        about: 'Опытный разработчик',
        password: 'hashed_password',
      },
      token: 'mock_token',
      isAuthenticated: true,
      isLoading: false,
      error: null,
      isInitialized: true,
    } as AuthState,
    favorites: {
      likedSkillIds: [1, 2, 3],
      status: 'succeeded',
      error: null,
    } as FavoritesState,
  },
});

WithAuthenticatedUser.decorators = [
  Story => (
    <Provider store={authenticatedStore}>
      <Story />
    </Provider>
  ),
];
