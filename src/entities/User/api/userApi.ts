import { User } from '../model/types';
import { api } from '@/api/mockApi';

const USERS_STORAGE_KEY = 'skillswap_users';

export const userApi = {
  /**
   * Получить всех пользователей
   */
  async getAll(): Promise<User[]> {
    const users = api.getLocal<User[]>(USERS_STORAGE_KEY);
    return users || [];
  },

  /**
   * Создать нового пользователя
   */
  async create(user: User): Promise<User> {
    const users = await this.getAll();
    users.push(user);
    api.setLocal(USERS_STORAGE_KEY, users);
    return user;
  },

  /**
   * Получить пользователя по ID
   */
  async getById(id: number): Promise<User | null> {
    const users = await this.getAll();
    return users.find(user => user.id === id) || null;
  },

  /**
   * Обновить пользователя
   */
  async update(id: number, updates: Partial<User>): Promise<User | null> {
    const users = await this.getAll();
    const index = users.findIndex(user => user.id === id);
    if (index === -1) {
      return null;
    }
    users[index] = { ...users[index], ...updates };
    api.setLocal(USERS_STORAGE_KEY, users);
    return users[index];
  },

  /**
   * Удалить пользователя
   */
  async delete(id: number): Promise<boolean> {
    const users = await this.getAll();
    const filtered = users.filter(user => user.id !== id);
    if (filtered.length === users.length) {
      return false;
    }
    api.setLocal(USERS_STORAGE_KEY, filtered);
    return true;
  },
};
