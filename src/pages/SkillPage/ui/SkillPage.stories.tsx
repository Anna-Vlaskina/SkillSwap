import type { Meta, StoryObj } from '@storybook/react';
import { Provider } from 'react-redux';
import { configureStore, type PreloadedState } from '@reduxjs/toolkit';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { SkillPage } from './SkillPage';
import type { SkillCardProps } from '@/widgets/SkillCard/SkillCard.type';
import type { User } from '@/entities/User/model/types';
import { authReducer } from '@/features/auth';
import { favoritesReducer } from '@/features/favorites/model/slice';
import type { AuthState } from '@/features/auth';
import type { FavoritesState } from '@/features/favorites/model/types';

type MockState = {
  auth: AuthState;
  favorites: FavoritesState;
};

const preloadedState: PreloadedState<MockState> = {
  auth: {
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
    isInitialized: true,
  },
  favorites: {
    likedSkillIds: [],
    status: 'idle',
    error: null,
  },
};

const createMockStore = () =>
  configureStore({
    reducer: {
      auth: authReducer,
      favorites: favoritesReducer,
    },
    preloadedState,
  });

const meta = {
  title: 'Pages/SkillPage',
  component: SkillPage,
  parameters: {
    layout: 'fullscreen',
  },
  decorators: [
    (Story) => (
      <Provider store={createMockStore()}>
        <MemoryRouter initialEntries={['/skill/1']}>
          <Routes>
            <Route path="/skill/:id" element={<Story />} />
          </Routes>
        </MemoryRouter>
      </Provider>
    ),
  ],
} satisfies Meta<typeof SkillPage>;

export default meta;

type Story = StoryObj<typeof meta>;

const mockSkillCard: SkillCardProps = {
  skill: {
    title: 'Drum Basics',
    categories: ['Music', 'Drums'],
    description: 'I teach rhythm and basic drum techniques with practice sessions.',
    images: [
      { id: '1', src: '/school-board.png', alt: 'Drums 1' },
      { id: '2', src: '/light-bulb.png', alt: 'Drums 2' },
      { id: '3', src: '/user-info.png', alt: 'Drums 3' },
    ],
  },
  user: {
    name: 'Ivan',
    avatarUrl: 'https://i.pravatar.cc/150?img=11',
    description: 'Love music and sharing the basics.',
    skills: ['Music', 'Drums'],
  },
};

const mockMentors: User[] = [
  {
    id: 1,
    name: 'Anna',
    avatar: 'https://i.pravatar.cc/150?img=12',
    city: 'Moscow',
    email: 'anna@example.com',
    gender: 'female',
    birthDate: '1992-02-10',
    age: '33',
    about: 'Teaching rhythm and percussion.',
    password: 'secret',
  },
  {
    id: 2,
    name: 'Max',
    avatar: 'https://i.pravatar.cc/150?img=13',
    city: 'Kazan',
    email: 'max@example.com',
    gender: 'male',
    birthDate: '1990-06-21',
    age: '35',
    about: 'Live sessions and practice plans.',
    password: 'secret',
  },
  {
    id: 3,
    name: 'Daria',
    avatar: 'https://i.pravatar.cc/150?img=14',
    city: 'Perm',
    email: 'daria@example.com',
    gender: 'female',
    birthDate: '1995-04-02',
    age: '30',
    about: 'From zero to basic grooves.',
    password: 'secret',
  },
];

export const Default: Story = {
  args: {
    mockState: {
      skillCardData: mockSkillCard,
      mentors: mockMentors,
      headerUser: { name: 'Maria', avatar: 'https://i.pravatar.cc/150?img=15' },
    },
  },
};

export const ErrorState: Story = {
  args: {
    mockState: {
      error: 'Service is temporarily unavailable.',
      headerUser: { name: 'Maria', avatar: 'https://i.pravatar.cc/150?img=15' },
    },
  },
};

export const EmptyState: Story = {
  args: {
    mockState: {
      skillCardData: mockSkillCard,
      mentors: [],
      headerUser: { name: 'Maria', avatar: 'https://i.pravatar.cc/150?img=15' },
    },
  },
};
