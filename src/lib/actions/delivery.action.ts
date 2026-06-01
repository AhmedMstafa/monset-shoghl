'use server';

import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { createDelivery } from '@/lib/services/delivery.service';
import { createDeliverySchema } from '@/lib/validations/delivery.validator';
import type { ActionResponse } from '@/types/api';

export async function createDeliveryAction(
  orderId: number,
  formData: { details: string; attachments: { url: string; type: string }[] },
): Promise<ActionResponse> {
  const session = await auth();

  if (!session?.user || session.user.accountType !== 'WORKER') {
    redirect('/login');
  }

  const workerId = parseInt(session.user.id);

  const parsed = createDeliverySchema.safeParse(formData);
  if (!parsed.success) {
    return {
      success: false,
      errors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const delivery = await createDelivery(orderId, workerId, parsed.data);
    return { success: true, data: delivery };
  } catch (error: any) {
    return { success: false, message: error.message };
  }
}
