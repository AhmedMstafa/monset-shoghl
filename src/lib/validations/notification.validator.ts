import { z } from 'zod';
import { client } from '@/lib/prisma';

export const NotificationValidator = {
  create: z.object({
    userId: z.number().int().positive(),
    type: z.enum(client.NotificationType),
    title: z.string().max(255),
    message: z.string().max(1000),
    data: z.record(z.string(), z.any()).optional(),
    senderId: z.number().int().positive().optional(),
  }),
};

export const updateNotificationSchema = NotificationValidator.create.partial();

export type CreateNotificationInput = z.infer<
  typeof NotificationValidator.create
>;
export type UpdateNotificationInput = z.infer<typeof updateNotificationSchema>;
