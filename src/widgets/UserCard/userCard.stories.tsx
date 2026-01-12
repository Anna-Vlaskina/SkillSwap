// src/widgets/UserCard/userCard.stories.tsx
import React, { useEffect } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import favoritesReducer, { initializeFavorites } from '@/features/favorites/model/slice';
import UserCard from './userCard';
import { UserCardProps } from './type';
import { STORAGE_KEYS } from '@/shared/lib/constants/api';

// Улучшенный мок localStorage, который сохраняет данные в sessionStorage
const createPersistentMockLocalStorage = () => {
  const SESSION_KEY = 'storybook_mock_localstorage';

  // Загружаем сохраненные данные из sessionStorage
  let storage: Record<string, string> = {};
  try {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved) {
      storage = JSON.parse(saved);
      console.log('MOCK localStorage: Загружены сохраненные данные:', storage);
    }
  } catch (error) {
    console.error('MOCK localStorage: Ошибка загрузки из sessionStorage:', error);
  }

  const saveToSessionStorage = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(storage));
    } catch (error) {
      console.error('MOCK localStorage: Ошибка сохранения в sessionStorage:', error);
    }
  };

  return {
    getItem: (key: string) => {
      const value = storage[key] || null;
      console.log('MOCK localStorage: getItem', key, '=', value);
      return value;
    },
    setItem: (key: string, value: string) => {
      console.log('MOCK localStorage: setItem', key, '=', value);
      storage[key] = value;
      saveToSessionStorage();
    },
    removeItem: (key: string) => {
      console.log('MOCK localStorage: removeItem', key);
      delete storage[key];
      saveToSessionStorage();
    },
    clear: () => {
      console.log('MOCK localStorage: clear');
      storage = {};
      saveToSessionStorage();
    },
    key: (index: number) => {
      const key = Object.keys(storage)[index] || null;
      console.log('MOCK localStorage: key', index, '=', key);
      return key;
    },
    get length() {
      const length = Object.keys(storage).length;
      console.log('MOCK localStorage: length =', length);
      return length;
    },
  };
};

// Переопределяем глобальный localStorage один раз при загрузке
if (typeof window !== 'undefined' && !window.localStorage._isMocked) {
  const mockStorage = createPersistentMockLocalStorage();
  Object.defineProperty(window, 'localStorage', {
    value: mockStorage,
    writable: false, // Делаем read-only чтобы не перезаписать
  });
  Object.defineProperty(window.localStorage, '_isMocked', {
    value: true,
    writable: false,
  });
}

const DebugComponent = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    console.log('DEBUG: Инициализация favorites');
    dispatch(initializeFavorites());
  }, [dispatch]);

  const favorites = useSelector((state: any) => state.favorites);

  useEffect(() => {
    console.log('DEBUG: Состояние favorites:', favorites);
  }, [favorites]);

  const handleTestLocalStorage = () => {
    console.log(
      'DEBUG: localStorage content:',
      window.localStorage.getItem(STORAGE_KEYS.FAVORITES)
    );
    console.log('DEBUG: Все localStorage:', { ...window.localStorage });
  };

  return (
    <div
      style={{
        position: 'fixed',
        top: 10,
        right: 10,
        background: 'white',
        padding: '10px',
        border: '1px solid #ccc',
        zIndex: 9999,
        fontSize: '12px',
        maxWidth: '300px',
      }}
    >
      <h4 style={{ margin: '0 0 10px 0' }}>Debug Favorites</h4>
      <p>
        <strong>Liked IDs:</strong> {JSON.stringify(favorites?.likedSkillIds)}
      </p>
      <p>
        <strong>Status:</strong> {favorites?.status}
      </p>
      <p>
        <strong>Error:</strong> {favorites?.error || 'null'}
      </p>
      <div style={{ display: 'flex', gap: '5px', marginTop: '10px' }}>
        <button onClick={handleTestLocalStorage} style={{ fontSize: '10px', padding: '5px' }}>
          Check localStorage
        </button>
        <button
          onClick={() => {
            window.localStorage.clear();
            dispatch(initializeFavorites());
          }}
          style={{ fontSize: '10px', padding: '5px' }}
        >
          Clear storage
        </button>
      </div>
    </div>
  );
};

const withProviders = (Story: any) => {
  const store = configureStore({
    reducer: {
      favorites: favoritesReducer,
    },
  });

  // Инициализируем favorites при монтировании
  useEffect(() => {
    store.dispatch(initializeFavorites());
  }, []);

  return (
    <Provider store={store}>
      <MemoryRouter>
        <DebugComponent />
        <div style={{ maxWidth: '400px', margin: '80px auto 0 auto' }}>
          <Story />
        </div>
      </MemoryRouter>
    </Provider>
  );
};

const meta: Meta<typeof UserCard> = {
  title: 'Components/UserCard',
  component: UserCard,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  decorators: [withProviders],
};

export default meta;
type Story = StoryObj<typeof UserCard>;

const mockUser: UserCardProps['user'] = {
  id: 1,
  name: 'Анна Петрова',
  avatarUrl: 'https://i.pravatar.cc/150?img=1',
  title: 'Frontend Developer',
  rating: 4.8,
  reviewsCount: 12,
  age: 28,
  location: 'Москва',
  isLiked: false,
};

export const localStorageLikeButton: Story = {
  args: {
    user: mockUser,
    learnSkills: [
      { id: '1', name: 'JavaScript' },
      { id: '2', name: 'React' },
    ],
    teachSkills: [{ id: '3', name: 'Менторство' }],
  },
};

export const DefaultCard: Story = {
  args: {
    user: {
      ...mockUser,
      id: 2,
      name: 'Дмитрий Иванов',
      avatarUrl: 'https://i.pravatar.cc/150?img=2',
    },
    learnSkills: [{ id: '4', name: 'TypeScript' }],
    teachSkills: [
      { id: '5', name: 'Проектирование' },
      { id: '6', name: 'Архитектура' },
    ],
  },
};
