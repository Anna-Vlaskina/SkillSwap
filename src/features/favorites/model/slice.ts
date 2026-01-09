import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FavoritesState } from './types';
import { FavoritesStorage } from '../lib/storage';

const initialState: FavoritesState = {
  likedSkillIds: [],
  status: 'idle',
  error: null,
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    initializeFavorites: state => {
      state.status = 'loading';
      try {
        state.likedSkillIds = FavoritesStorage.getLikedSkills();
        state.status = 'succeeded';
      } catch (error) {
        state.status = 'failed';
        state.error = error instanceof Error ? error.message : 'Ошибка загрузки избранного';
      }
    },

    addFavoriteOptimistic: (state, action: PayloadAction<number>) => {
      const skillId = action.payload;
      if (!state.likedSkillIds.includes(skillId)) {
        state.likedSkillIds.push(skillId);
      }
      try {
        FavoritesStorage.addFavorite(skillId);
      } catch (error) {
        state.error = error instanceof Error ? error.message : 'Ошибка сохранения';
      }
    },

    removeFavoriteOptimistic: (state, action: PayloadAction<number>) => {
      const skillId = action.payload;
      state.likedSkillIds = state.likedSkillIds.filter(id => id !== skillId);
      try {
        FavoritesStorage.removeFavorite(skillId);
      } catch (error) {
        state.error = error instanceof Error ? error.message : 'Ошибка сохранения';
      }
    },

    toggleFavoriteOptimistic: (state, action: PayloadAction<number>) => {
      const skillId = action.payload;
      const isCurrentlyLiked = state.likedSkillIds.includes(skillId);

      if (isCurrentlyLiked) {
        state.likedSkillIds = state.likedSkillIds.filter(id => id !== skillId);
      } else {
        state.likedSkillIds.push(skillId);
      }

      try {
        FavoritesStorage.toggleFavorite(skillId);
      } catch (error) {
        state.error = error instanceof Error ? error.message : 'Ошибка сохранения';
      }
    },

    syncFromStorage: state => {
      try {
        const storageLikes = FavoritesStorage.getLikedSkills();

        const currentSet = new Set(state.likedSkillIds);
        const storageSet = new Set(storageLikes);

        let hasChanges = false;
        if (currentSet.size !== storageSet.size) {
          hasChanges = true;
        } else {
          for (const id of currentSet) {
            if (!storageSet.has(id)) {
              hasChanges = true;
              break;
            }
          }
        }

        if (hasChanges) {
          state.likedSkillIds = storageLikes;
        }
      } catch (error) {
        console.error('Ошибка синхронизации избранного:', error);
      }
    },

    clearError: state => {
      state.error = null;
    },

    setFavoritesState: (state, action: PayloadAction<Partial<FavoritesState>>) => {
      return { ...state, ...action.payload };
    },
  },
});

export const {
  initializeFavorites,
  addFavoriteOptimistic,
  removeFavoriteOptimistic,
  toggleFavoriteOptimistic,
  syncFromStorage,
  clearError,
  setFavoritesState,
} = favoritesSlice.actions;

export const selectFavorites = (state: { favorites: FavoritesState }) => state.favorites;
export const selectLikedSkillIds = (state: { favorites: FavoritesState }) =>
  state.favorites.likedSkillIds;
export const selectIsSkillLiked = (skillId: number) => (state: { favorites: FavoritesState }) =>
  state.favorites.likedSkillIds.includes(skillId);
export const selectFavoritesCount = (state: { favorites: FavoritesState }) =>
  state.favorites.likedSkillIds.length;
export const selectFavoritesStatus = (state: { favorites: FavoritesState }) =>
  state.favorites.status;
export const selectFavoritesError = (state: { favorites: FavoritesState }) => state.favorites.error;
export const selectDisplayLikesCount =
  (skillId: number, baseLikesCount: number) => (state: { favorites: FavoritesState }) => {
    const isLiked = state.favorites.likedSkillIds.includes(skillId);
    return isLiked ? baseLikesCount + 1 : baseLikesCount;
  };

export default favoritesSlice.reducer;
export const favoritesReducer = favoritesSlice.reducer;
