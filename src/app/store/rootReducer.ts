import { combineReducers } from '@reduxjs/toolkit';
import { registrationReducer } from '@/features/registration';
import { authReducer } from '@/features/auth';

export const rootReducer = combineReducers({
  auth: authReducer,
  registration: registrationReducer,
});
