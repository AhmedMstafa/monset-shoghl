'use client';

import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import {
  setCurrentWorker,
  clearCurrentWorker,
} from '@/redux/features/worker-ui-slice';

interface WorkerReduxInitializerProps {
  worker: any;
}

export default function WorkerReduxInitializer({ worker }: { worker: any }) {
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
