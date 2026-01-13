import { api } from '@/api';
import { User } from '../model/types';

export const userApi = {
  async getAll(): Promise<User[]> {
    // Check localStorage first for updated users
    const localUsers = api.getLocal<{ users: User[] }>('skillswap_users');
    if (localUsers?.users) {
      return localUsers.users.map(user => ({
        ...user,
        id: Number(user.id),
      }));
    }

    // Fallback to JSON file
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
<<<<<<< HEAD:src/entities/User/api/userApi.ts

  async create(user: User): Promise<User> {
    const users = await this.getAll();
    users.push(user);
    localStorage.setItem('users', JSON.stringify({ users }));
    return user;
  },
};
=======
};
>>>>>>> origin/develop:src/entities/User/api/UserApi.ts
