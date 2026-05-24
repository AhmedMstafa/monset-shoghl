import { z } from 'zod';

export const sendMessageSchema = z.object({
  content: z.string().min(1, 'الرسالة لا يمكن أن تكون فارغة').max(2000),
});

export const createConversationSchema = z.object({
  recipientId: z.number().int().positive(),
  content: z.string().min(1).max(2000),
});

export type SendMessageInput = z.infer<typeof sendMessageSchema>;
export type CreateConversationInput = z.infer<typeof createConversationSchema>;
