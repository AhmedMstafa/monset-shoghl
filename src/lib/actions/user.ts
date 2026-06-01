'use server';

import { revalidatePath } from 'next/cache';
import { auth } from '@/lib/auth';
import type { ActionResponse } from '@/types/api';
import { updateUser } from '@/lib/services/user.service';

export async function toggleAvailabilityAction(
  isOnlineValue: boolean,
): Promise<ActionResponse> {
  const session = await auth();
  if (!session?.user) return { success: false, message: 'غير مصرح لك' };

  try {
    const updated = await updateUser(parseInt(session.user.id), {
      isOnline: isOnlineValue,
    });

    const path =
      session.user.accountType === 'WORKER'
        ? '/worker-dashboard/profile'
        : '/customer-dashboard/profile';

    revalidatePath(path);

    return { success: true, data: updated };
  } catch {
    return { success: false, message: 'فشل تغيير الحالة' };
  }
}
