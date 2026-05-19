import { configureStore } from '@reduxjs/toolkit';
import authRegistrationReducer from './features/auth-registration-slice';
import workerUiReducer from './features/worker-ui-slice';
export const store = configureStore({
  reducer: {
    authRegistration: authRegistrationReducer,
    workerUi: workerUiReducer,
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
