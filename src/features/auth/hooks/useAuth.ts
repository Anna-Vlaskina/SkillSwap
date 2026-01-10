import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { Dispatch } from '@reduxjs/toolkit';
import { authApi } from '../api/authApi';
import { ERROR_MESSAGES, STORAGE_KEYS } from '../lib/constants';
import { validateLogin } from '../model/validation';
import { authActions, selectAuthState } from '../model/slice';
import { LoginData } from '../model/types';

const {
  setAuth,
  clearAuth,
  setLoading,
  setError,
  clearError: clearAuthError,
  setInitialized,
} = authActions;

export const useAuth = () => {
  const dispatch = useDispatch<Dispatch>();
  const authState = useSelector(selectAuthState);

  const initialize = useCallback(async () => {
    dispatch(setLoading(true));
    try {
      const result = await authApi.checkAuth();
      if (result) {
        dispatch(setAuth(result));
      } else {
        dispatch(clearAuth());
      }
    } catch (error) {
      const message =
        error instanceof Error ? error.message : ERROR_MESSAGES.NETWORK_ERROR;
      dispatch(setError(message));
    } finally {
      dispatch(setInitialized(true));
      dispatch(setLoading(false));
    }
  }, [dispatch]);

  useEffect(() => {
    if (!authState.isInitialized) {
      void initialize();
    }
  }, [authState.isInitialized, initialize]);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (
        event.key !== STORAGE_KEYS.AUTH_TOKEN &&
        event.key !== STORAGE_KEYS.AUTH_USER_ID
      ) {
        return;
      }

      void authApi
        .checkAuth()
        .then(result => {
          if (result) {
            dispatch(setAuth(result));
          } else {
            dispatch(clearAuth());
          }
        })
        .catch(error => {
          const message =
            error instanceof Error ? error.message : ERROR_MESSAGES.NETWORK_ERROR;
          dispatch(setError(message));
        });
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [dispatch]);

  const login = useCallback(
    async (data: LoginData) => {
      const validation = validateLogin(data);
      if (!validation.isValid) {
        const firstError =
          Object.values(validation.errors)[0] || ERROR_MESSAGES.INVALID_CREDENTIALS;
        dispatch(setError(firstError));
        return Promise.reject(new Error(firstError));
      }

      dispatch(setLoading(true));
      dispatch(clearAuthError());

      try {
        const response = await authApi.login(data);
        dispatch(setAuth(response));
        return response;
      } catch (error) {
        const message =
          error instanceof Error ? error.message : ERROR_MESSAGES.NETWORK_ERROR;
        dispatch(setError(message));
        throw error;
      } finally {
        dispatch(setLoading(false));
      }
    },
    [dispatch]
  );

  const logout = useCallback(async () => {
    dispatch(setLoading(true));
    try {
      await authApi.logout();
      dispatch(clearAuth());
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch]);

  const clearError = useCallback(() => {
    dispatch(clearAuthError());
  }, [dispatch]);

  const checkEmailAvailability = useCallback(
    async (email: string) => {
      try {
        return await authApi.checkEmailAvailability(email);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : ERROR_MESSAGES.NETWORK_ERROR;
        dispatch(setError(message));
        throw error;
      }
    },
    [dispatch]
  );

  return {
    ...authState,
    login,
    logout,
    clearError,
    checkEmailAvailability,
  };
};
