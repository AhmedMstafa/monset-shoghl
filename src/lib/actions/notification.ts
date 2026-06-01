'use server';

import { revalidatePath } from 'next/cache';
import { auth } from '@/lib/auth';
import type { ActionResponse } from '@/types/api';
import { NotificationService } from '@/lib/services/notification.service';

export async function getMyNotificationsAction(options?: {
  limit?: number;
  offset?: number;
  unreadOnly?: boolean;
}): Promise<ActionResponse> {
  const session = await auth();
  if (!session?.user) return { success: false, message: 'غير مصرح لك' };

  try {
    const userId = parseInt(session.user.id);
    const notifications = await NotificationService.getUserNotifications(
      userId,
      options,
    );
    const unreadCount = await NotificationService.getUnreadCount(userId);

    return { success: true, data: { notifications, unreadCount } };
  } catch {
    return { success: false, message: 'فشل جلب الإشعارات' };
  }
}

export async function markNotificationAsReadAction(
  notificationId: string,
): Promise<ActionResponse> {
  const session = await auth();
  if (!session?.user) return { success: false, message: 'غير مصرح لك' };

  try {
    const userId = parseInt(session.user.id);
    await NotificationService.markAsRead(notificationId, userId);

    revalidatePath('/notifications');
    return { success: true };
  } catch {
    return { success: false, message: 'فشل تحديث الإشعار' };
  }
}

export async function markAllNotificationsAsReadAction(): Promise<ActionResponse> {
  const session = await auth();
  if (!session?.user) return { success: false, message: 'غير مصرح لك' };

  try {
    const userId = parseInt(session.user.id);
    await NotificationService.markAllAsRead(userId);

    revalidatePath('/notifications');
    return { success: true, message: 'تم تحديد الكل كمقروء' };
  } catch {
    return { success: false, message: 'فشل التحديث' };
  }
}

export async function deleteNotificationAction(
  notificationId: string,
): Promise<ActionResponse> {
  const session = await auth();
  if (!session?.user) return { success: false, message: 'غير مصرح لك' };

  try {
    const userId = parseInt(session.user.id);
    await NotificationService.delete(notificationId, userId);

    revalidatePath('/notifications');
    return { success: true };
  } catch {
    return { success: false, message: 'فشل حذف الإشعار' };
  }
}
