import { FAVORITES_STORAGE_KEY } from '../model/types';
import { FavoritesStorageAPI } from '../model/types';

const LIKES_COUNT_KEY = 'skillswap_likes_count';

class FavoritesStorageImpl implements FavoritesStorageAPI {
  private readonly key = FAVORITES_STORAGE_KEY;

  getLikesCount(skillId: number): number {
    try {
      if (typeof window === 'undefined') return 0;

      const data = localStorage.getItem(LIKES_COUNT_KEY);
      if (!data) return 0;

      const counts: Record<string, number> = JSON.parse(data);
      return counts[skillId.toString()] || 0;
    } catch (error) {
      console.error('Ошибка при чтении счетчика лайков:', error);
      return 0;
    }
  }

  setLikesCount(skillId: number, count: number): void {
    try {
      if (typeof window === 'undefined') return;

      const data = localStorage.getItem(LIKES_COUNT_KEY);
      const counts: Record<string, number> = data ? JSON.parse(data) : {};

      counts[skillId.toString()] = Math.max(0, count);
      localStorage.setItem(LIKES_COUNT_KEY, JSON.stringify(counts));
    } catch (error) {
      console.error('Ошибка при установке счетчика лайков:', error);
    }
  }

  // Увеличить счетчик на 1
  incrementLikesCount(skillId: number): void {
    try {
      if (typeof window === 'undefined') return;

      const current = this.getLikesCount(skillId);
      this.setLikesCount(skillId, current + 1);
    } catch (error) {
      console.error('Ошибка при увеличении счетчика лайков:', error);
    }
  }

  // Уменьшить счетчик на 1
  decrementLikesCount(skillId: number): void {
    try {
      if (typeof window === 'undefined') return;

      const current = this.getLikesCount(skillId);
      this.setLikesCount(skillId, Math.max(0, current - 1));
    } catch (error) {
      console.error('Ошибка при уменьшении счетчика лайков:', error);
    }
  }

  getLikedSkills(): number[] {
    try {
      if (typeof window === 'undefined') {
        return [];
      }

      const data = localStorage.getItem(this.key);
      if (!data) {
        return [];
      }

      const parsed = JSON.parse(data);

      if (!Array.isArray(parsed)) {
        this.setFavorites([]);
        return [];
      }

      return parsed.filter(
        (id): id is number => typeof id === 'number' && Number.isInteger(id) && id > 0
      );
    } catch (error) {
      console.error('Ошибка при чтении избранного из localStorage:', error);
      return [];
    }
  }

  addFavorite(skillId: number): void {
    try {
      if (typeof window === 'undefined') return;

      const current = this.getLikedSkills();
      if (!current.includes(skillId)) {
        const updated = [...current, skillId];
        localStorage.setItem(this.key, JSON.stringify(updated));

        // Увеличиваем счетчик лайков
        this.incrementLikesCount(skillId);

        this.dispatchUpdateEvent(updated);
      }
    } catch (error) {
      console.error('Ошибка при добавлении в избранное:', error);
    }
  }

  removeFavorite(skillId: number): void {
    try {
      if (typeof window === 'undefined') return;

      const current = this.getLikedSkills();
      const updated = current.filter(id => id !== skillId);
      localStorage.setItem(this.key, JSON.stringify(updated));

      // Уменьшаем счетчик лайков
      this.decrementLikesCount(skillId);

      this.dispatchUpdateEvent(updated);
    } catch (error) {
      console.error('Ошибка при удалении из избранного:', error);
    }
  }

  toggleFavorite(skillId: number): void {
    const current = this.getLikedSkills();
    const isLiked = current.includes(skillId);

    if (isLiked) {
      this.removeFavorite(skillId);
    } else {
      this.addFavorite(skillId);
    }
  }

  isLiked(skillId: number): boolean {
    return this.getLikedSkills().includes(skillId);
  }

  setFavorites(skillIds: number[]): void {
    try {
      if (typeof window === 'undefined') return;

      const validIds = skillIds.filter(
        id => typeof id === 'number' && Number.isInteger(id) && id > 0
      );

      localStorage.setItem(this.key, JSON.stringify(validIds));
      this.dispatchUpdateEvent(validIds);
    } catch (error) {
      console.error('Ошибка при сохранении избранного:', error);
    }
  }

  clear(): void {
    try {
      if (typeof window === 'undefined') return;

      localStorage.removeItem(this.key);
      localStorage.removeItem(LIKES_COUNT_KEY);
      this.dispatchUpdateEvent([]);
    } catch (error) {
      console.error('Ошибка при очистке избранного:', error);
    }
  }

  private dispatchUpdateEvent(skillIds: number[]): void {
    try {
      if (typeof window === 'undefined') return;

      window.dispatchEvent(
        new StorageEvent('storage', {
          key: this.key,
          newValue: JSON.stringify(skillIds),
          oldValue: localStorage.getItem(this.key),
          storageArea: localStorage,
        })
      );
    } catch (error) {
      console.error('Ошибка при отправке события синхронизации:', error);
    }
  }
}

export const FavoritesStorage = new FavoritesStorageImpl();
