'use client';

import { store } from '@/redux/store';
import { Provider } from 'react-redux';
import type { ReduxProviderProps } from '@/types/redux';

export default function ReduxProvider({ children }: ReduxProviderProps) {
  return <Provider store={store}>{children}</Provider>;
}
