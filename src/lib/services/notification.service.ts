import { prisma } from '@/lib/prisma';
import { CreateNotificationInput } from '../validations/notification.validator';

export const NotificationService = {
  // ─── create ───────────────────────────────────────────────────────────────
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

  // ─── createBulk ───────────────────────────────────────────────────────────
  // createMany أسرع بكتير من loop of create — query واحدة بدل N queries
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

  // ─── getUserNotifications ─────────────────────────────────────────────────
  // composite index على (userId, isRead) و (userId, createdAt) بيخلي الـ query دي سريعة جداً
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
      // select الحقول اللي الـ UI محتاجها بس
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

  // ─── getUnreadCount ───────────────────────────────────────────────────────
  // count سريعة جداً مع الـ composite index (userId, isRead)
  async getUnreadCount(userId: number) {
    return prisma.notification.count({
      where: { userId, isRead: false, deletedAt: null },
    });
  },

  // ─── markAsRead ───────────────────────────────────────────────────────────
  async markAsRead(notificationId: string, userId: number) {
    return prisma.notification.updateMany({
      where: { id: notificationId, userId, isRead: false },
      data: { isRead: true, readAt: new Date() },
    });
  },

  // ─── markAllAsRead ────────────────────────────────────────────────────────
  async markAllAsRead(userId: number) {
    return prisma.notification.updateMany({
      where: { userId, isRead: false, deletedAt: null },
      data: { isRead: true, readAt: new Date() },
    });
  },

  // ─── delete ───────────────────────────────────────────────────────────────
  async delete(notificationId: string, userId: number) {
    return prisma.notification.updateMany({
      where: { id: notificationId, userId },
      data: { deletedAt: new Date() },
    });
  },
};
