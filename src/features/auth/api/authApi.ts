import { nanoid } from 'nanoid';
import { userApi } from '@/entities/User/api/UserApi';
import { LoginData, LoginResponse } from '../model/types';
import { ERROR_MESSAGES } from '../lib/constants';
import { tokenStorage } from './tokenStorage';

const normalizeEmail = (email: string): string => email.trim().toLowerCase();

type ErrorMessage = (typeof ERROR_MESSAGES)[keyof typeof ERROR_MESSAGES];
const errorMessages = new Set<string>(Object.values(ERROR_MESSAGES));

export const authApi = {
  async login(data: LoginData): Promise<LoginResponse> {
    try {
      const users = await userApi.getAll();
      const email = normalizeEmail(data.email);
      const user = users.find(u => normalizeEmail(u.email) === email);

      if (!user) {
        throw new Error(ERROR_MESSAGES.USER_NOT_FOUND);
      }

      if (user.password !== data.password) {
        throw new Error(ERROR_MESSAGES.INVALID_CREDENTIALS);
      }

      const token = nanoid();
      tokenStorage.setToken(token);
      tokenStorage.setUserId(user.id);

      return { user, token };
    } catch (error) {
      if (error instanceof Error && errorMessages.has(error.message)) {
       throw error;
      }
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  async logout(): Promise<void> {
    tokenStorage.clear();
  },

  async checkAuth(): Promise<LoginResponse | null> {
    const token = tokenStorage.getToken();
    if (!token) {
      return null;
    }

    const userId = tokenStorage.getUserId();
    if (userId === null) {
      tokenStorage.clear();
      return null;
    }

    try {
      const users = await userApi.getAll();
      const user = users.find(u => u.id === userId);

      if (!user) {
        tokenStorage.clear();
        return null;
      }

      return { user, token };
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  async checkEmailAvailability(email: string): Promise<boolean> {
    try {
      const users = await userApi.getAll();
      const normalized = normalizeEmail(email);

      return !users.some(u => normalizeEmail(u.email) === normalized);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },
};
