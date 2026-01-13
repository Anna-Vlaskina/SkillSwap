import { configureStore } from '@reduxjs/toolkit';
import { favoritesReducer } from '@/features/favorites/model/slice';
import { authReducer } from '@/features/auth';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    favorites: favoritesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
