'use client';

import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import {
  setCurrentWorker,
  clearCurrentWorker,
} from '@/redux/features/worker-ui-slice';

import type { WorkerReduxInitializerProps } from '@/types/redux';

export default function WorkerReduxInitializer({
  worker,
}: WorkerReduxInitializerProps) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (worker) {
      const serializableWorker = JSON.parse(JSON.stringify(worker));
      dispatch(setCurrentWorker(serializableWorker));
    }

    return () => {
      dispatch(clearCurrentWorker());
    };
  }, [worker, dispatch]);

  return null;
}
