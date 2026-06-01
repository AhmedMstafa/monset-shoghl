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
    return prisma.notification.createMany({
      data: userIds.map((userId) => ({
        userId,
        type: input.type,
        title: input.title,
        message: input.message,
        data: input.data,
      })),
    });
  },

  async getUserNotifications(
    userId: number,
    options?: { limit?: number; offset?: number; unreadOnly?: boolean },
  ) {
    const { limit = 20, offset = 0, unreadOnly = false } = options ?? {};

    return prisma.notification.findMany({
      where: {
        userId,
        deletedAt: null,
        ...(unreadOnly && { isRead: false }),
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
      skip: offset,
      select: {
        id: true,
        type: true,
        title: true,
        message: true,
        isRead: true,
        createdAt: true,
        data: true,
      },
    });
  },

  async getUnreadCount(userId: number) {
    return prisma.notification.count({
      where: { userId, isRead: false, deletedAt: null },
    });
  },

  async markAsRead(notificationId: string, userId: number) {
    return prisma.notification.updateMany({
      where: { id: notificationId, userId, isRead: false },
      data: { isRead: true, readAt: new Date() },
    });
  },

  async markAllAsRead(userId: number) {
    return prisma.notification.updateMany({
      where: { userId, isRead: false, deletedAt: null },
      data: { isRead: true, readAt: new Date() },
    });
  },

  async delete(notificationId: string, userId: number) {
    return prisma.notification.updateMany({
      where: { id: notificationId, userId },
      data: { deletedAt: new Date() },
    });
  },
};
