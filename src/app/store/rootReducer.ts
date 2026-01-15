import { configureStore } from '@reduxjs/toolkit';
import { favoritesReducer } from '@/features/favorites/model/slice';
import { authReducer } from '@/features/auth';
import { registrationReducer } from '@/features/registration';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    favorites: favoritesReducer,
    registration: registrationReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
