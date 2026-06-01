'use server';

import { revalidatePath } from 'next/cache';
import { auth } from '@/lib/auth';
import type { ActionResponse } from '@/types/api';
import { createReview, getReviewForOrder } from '@/lib/services/review.service';
import { createReviewSchema } from '@/lib/validations/review.validator';

export async function createReviewAction(
  orderId: number,
  data: { rating: number; comment?: string },
): Promise<ActionResponse> {
  const session = await auth();

  if (!session?.user || session.user.accountType !== 'CUSTOMER') {
    return { success: false, message: 'غير مصرح لك' };
  }

  const parsed = createReviewSchema.safeParse(data);
  if (!parsed.success) {
    return { success: false, errors: parsed.error.flatten().fieldErrors };
  }

  const customerId = parseInt(session.user.id);

  try {
    const review = await createReview(orderId, customerId, parsed.data);
    revalidatePath(`/customer-dashboard/orders/${orderId}`);
    return { success: true, data: review, message: 'تم إرسال تقييمك بنجاح' };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}

export async function getReviewForOrderAction(
  orderId: number,
): Promise<ActionResponse> {
  const session = await auth();
  if (!session?.user) return { success: false, message: 'Unauthorized' };

  try {
    const review = await getReviewForOrder(orderId);
    return { success: true, data: review };
  } catch {
    return { success: false, message: 'Failed to fetch review' };
  }
}
