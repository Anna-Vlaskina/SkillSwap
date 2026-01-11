import { STORAGE_KEYS } from './constants';

export const getToken = ():string | null => {
  try {
    return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  } catch (error) {
    console.error('Error reading auth token:', error);
    return null;
  }
};

export const setToken = (token: string): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  } catch (error) {
    console.error('Error saving auth token:', error);
  }
};

export const removeToken = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
  } catch (error) {
    console.error('Error removing auth token:', error);
  }
};

export const getUserId = (): number | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.AUTH_USER_ID);
    if (!raw) {
      return null;
    }
    const id = Number(raw);
    return Number.isFinite(id) ? id : null;
  } catch (error) {
    console.error('Error reading auth user id:', error);
    return null;
  }
};

export const setUserId = (userId: number): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.AUTH_USER_ID, String(userId));
  } catch (error) {
    console.error('Error saving auth user id:', error);
  }
};

export const removeUserId = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.AUTH_USER_ID);
  } catch (error) {
    console.error('Error removing auth user id:', error);
  }
};