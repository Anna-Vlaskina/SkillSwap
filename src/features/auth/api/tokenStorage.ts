import {
  getToken,
  setToken,
  removeToken,
  getUserId,
  setUserId,
  removeUserId,
} from '../lib/storage';

export const tokenStorage = {
  getToken,
  setToken,
  removeToken,
  getUserId,
  setUserId,
  removeUserId,
  clear(): void {
    removeToken();
    removeUserId();
  },
};