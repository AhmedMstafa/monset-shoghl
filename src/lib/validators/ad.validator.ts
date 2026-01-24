import { z } from 'zod';

export const createAdSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(10),
  price: z.number().positive().optional(),
  isActive: z.boolean().optional(),
});

export const createAttachmentSchema = z.object({
  type: z.enum(['IMAGE', 'VIDEO', 'FILE']),
  url: z.url(),
});

export const updateAdSchema = createAdSchema.partial();
export const updateAttachmentSchema = createAttachmentSchema.partial();
export type CreateAdsInput = z.infer<typeof createAdSchema>;
export type CreateAttachmentInput = z.infer<typeof createAttachmentSchema>;
export type UpdateAttachmentSchema = z.infer<typeof updateAttachmentSchema>;
export type UpdateAdInput = z.infer<typeof updateAdSchema>;
