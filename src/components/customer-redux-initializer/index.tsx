'use client';

import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setCurrentWorker } from '@/redux/features/worker-ui-slice';

interface CustomerReduxInitializerProps {
  customer: any;
}

export default function CustomerReduxInitializer({
  customer,
}: CustomerReduxInitializerProps) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (customer) {
      const serializableCustomer = JSON.parse(JSON.stringify(customer));

      dispatch(setCurrentWorker(serializableCustomer));
    }
  }, [customer, dispatch]);

  return null;
}
