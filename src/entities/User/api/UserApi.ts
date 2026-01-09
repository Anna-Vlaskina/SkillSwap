import { api } from '@/api';
import { User } from '../model/types';

export const userApi = {
  async getAll(): Promise<User[]> {
    const data = await api.get<{ users: User[] }>('users');

    return data.users.map(user => ({
      ...user,
      id: Number(user.id),
    }));
  },

  async getById(id: number): Promise<User> {
    const users = await this.getAll();
    const user = users.find(u => u.id === id);

    if (!user) {
      throw new Error(`Пользователь с id ${id} не найден`);
    }

    return user;
  },
};
