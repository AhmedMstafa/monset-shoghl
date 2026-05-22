import { z } from 'zod';

export const createDeliverySchema = z.object({
  details: z.string().min(10, 'الوصف مطلوب (10 حروف على الأقل)'),
  attachments: z
    .array(z.object({ url: z.string().url(), type: z.string() }))
    .optional()
    .default([]),
});

export type CreateDeliveryInput = z.infer<typeof createDeliverySchema>;
