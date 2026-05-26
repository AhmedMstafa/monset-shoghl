import { prisma } from '@/lib/prisma';
import { CreateNotificationInput } from '../validations/notification.validator';

export const NotificationService = {
  async create(input: CreateNotificationInput) {
    return prisma.notification.create({
      data: {
        userId: input.userId,
        type: input.type,
        title: input.title,
        message: input.message,
        data: input.data,
      },
    });
  },

  async createBulk(userIds: number[], input: CreateNotificationInput) {
    const notifications = userIds.map((userId) => ({
      userId,
      type: input.type,
      title: input.title,
      message: input.message,
      data: input.data,
    }));

    return prisma.notification.createMany({ data: notifications });
  },

  // 3. جلب نوتيفيكيشنز اليوزر (مع pagination بسيطة)
  async getUserNotifications(
    userId: number,
    options?: { limit?: number; offset?: number; unreadOnly?: boolean },
  ) {
    const { limit = 20, offset = 0, unreadOnly = false } = options || {};

    return prisma.notification.findMany({
      where: {
        userId,
        deletedAt: null,
        ...(unreadOnly && { isRead: false }),
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
      skip: offset,
    });
  },

  // 4. عدد النوتيفيكيشنز الغير مقروءة (للـ badge)
  async getUnreadCount(userId: number) {
    return prisma.notification.count({
      where: {
        userId,
        isRead: false,
        deletedAt: null,
      },
    });
  },

  // 5. قراءة نوتيفيكيشن معينة
  async markAsRead(notificationId: string, userId: number) {
    return prisma.notification.updateMany({
      where: {
        id: notificationId,
        userId,
        isRead: false,
      },
      data: {
        isRead: true,
        readAt: new Date(),
      },
    });
  },

  // 6. قراءة كل النوتيفيكيشنز لليوزر
  async markAllAsRead(userId: number) {
    return prisma.notification.updateMany({
      where: { userId, isRead: false, deletedAt: null },
      data: { isRead: true, readAt: new Date() },
    });
  },

  // 7. Soft delete نوتيفيكيشن
  async delete(notificationId: string, userId: number) {
    return prisma.notification.updateMany({
      where: { id: notificationId, userId },
      data: { deletedAt: new Date() },
    });
  },
};
