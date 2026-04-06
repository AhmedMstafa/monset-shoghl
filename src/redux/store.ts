import { configureStore } from '@reduxjs/toolkit';
import authRegistrationReducer from './features/auth-registration-slice';

export const store = configureStore({
  reducer: {
    authRegistration: authRegistrationReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          'registration/setConfirmationResult',
          'registration/updateUserData',
        ],
        ignoredPaths: ['authRegistration.confirmationResult'],
      },
    }),
  devTools: process.env.NODE_ENV !== 'production',
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
