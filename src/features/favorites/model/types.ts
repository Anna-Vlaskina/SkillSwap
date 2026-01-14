import { STORAGE_KEYS } from '@/shared/lib/constants/api';

export interface FavoritesState {
  likedSkillIds: number[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}

export const FAVORITES_STORAGE_KEY = STORAGE_KEYS.FAVORITES;

export interface StorageSyncEvent {
  type: 'favorites_updated';
  payload: number[];
}

export interface FavoritesStorageAPI {
  getLikedSkills(): number[];
  addFavorite(skillId: number): void;
  removeFavorite(skillId: number): void;
  toggleFavorite(skillId: number): void;
  isLiked(skillId: number): boolean;
  setFavorites(skillIds: number[]): void;
  clear(): void;
}
