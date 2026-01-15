import type { Meta, StoryObj } from '@storybook/react-vite';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { configureStore } from '@reduxjs/toolkit';
import { within, userEvent, expect } from 'storybook/test';
import { SkillsFeedPage } from './ui/SkillsFeedPage';
import { favoritesReducer } from '@/features/favorites/model/slice';
import type { FavoritesState } from '@/features/favorites/model/types';

const createStore = () => {
  const preloadedFavorites: FavoritesState = {
    likedSkillIds: [],
    status: 'idle',
    error: null,
  };

  return configureStore({
    reducer: {
      favorites: favoritesReducer,
    },
    preloadedState: {
      favorites: preloadedFavorites,
    },
  });
};

const withProviders = (Story: any) => {
  const store = createStore();

  return (
    <Provider store={store}>
      <MemoryRouter>
        <Story />
      </MemoryRouter>
    </Provider>
  );
};

const meta = {
  title: 'Pages/SkillsFeedPage',
  component: SkillsFeedPage,
  decorators: [withProviders],
  parameters: {
    layout: 'fullscreen',
  },
} satisfies Meta<typeof SkillsFeedPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const FiltersApplied: Story = {
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step('Выбираем фильтр "Хочу научиться"', async () => {
      await userEvent.click(canvas.getByText('Хочу научиться'));
    });

    await step('Проверяем, что показан список с примененными фильтрами', async () => {
      await expect(canvas.getByText(/Подходящие предложения/)).toBeInTheDocument();
    });
  },
};
