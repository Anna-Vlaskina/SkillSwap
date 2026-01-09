import { combineReducers } from '@reduxjs/toolkit';
import { registrationReducer } from '@/features/registration';

const rootReducer = combineReducers({
  registration: registrationReducer,
});

export default rootReducer;
