import type { RegistrationState } from '@/features/registration/model/types';

/**
 * Тип корневого состояния приложения
 */
export interface RootState {
  registration: RegistrationState;
}
