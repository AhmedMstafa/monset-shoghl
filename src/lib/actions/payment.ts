'use server';

import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import {
  createPaymentAndCheckoutSession,
  getPaymentByOrderId,
} from '@/lib/services/payment.service';
import type { ActionResponse } from '@/types/api';

export async function initiatePaymentAction(orderId: number) {
  const session = await auth();

  if (!session?.user || session.user.accountType !== 'CUSTOMER') {
    redirect('/login');
  }

  const customerId = parseInt(session.user.id);

  const { url } = await createPaymentAndCheckoutSession({
    orderId,
    customerId,
  });

  redirect(url);
}

export async function getPaymentAction(
  orderId: number,
): Promise<ActionResponse> {
  const session = await auth();

  if (!session?.user) {
    return { success: false, message: 'Unauthorized' };
  }

  try {
    const payment = await getPaymentByOrderId(orderId);
    return { success: true, data: payment };
  } catch {
    return { success: false, message: 'Failed to fetch payment' };
  }
}
