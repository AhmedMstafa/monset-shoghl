import { z } from 'zod';

export const createAdSchema = z.object({
  title: z
    .string()
    .min(5, { message: 'Title must be at least 5 characters long' })
    .max(100, { message: 'Title cannot exceed 100 characters' }),

  description: z
    .string()
    .min(20, { message: 'Description must be at least 20 characters long' }),

  price: z
    .number({
      message: 'Price must be a valid number',
    })
    .positive({ message: 'Price must be greater than zero' })
    .optional()
    .nullable(),

  categoryId: z
    .number({ message: 'Price must be a valid number' })
    .int()
    .describe('Please select a category')
    .optional(),

  isActive: z.boolean().default(true).optional(),
});

export const createAttachmentSchema = z.object({
  type: z.enum(['IMAGE', 'VIDEO', 'FILE'], {
    message: 'Unsupported file type',
  }),
  url: z.string().url({ message: 'Invalid file URL' }),
});

export const createAdWithAttachmentsSchema = createAdSchema.extend({
  attachments: z.array(createAttachmentSchema).optional(),
});

export const updateAdSchema = createAdSchema.partial();
export const updateAttachmentSchema = createAttachmentSchema.partial();

export type CreateAdsInput = z.infer<typeof createAdSchema>;
export type CreateAdWithAttachmentsInput = z.infer<
  typeof createAdWithAttachmentsSchema
>;
export type CreateAttachmentInput = z.infer<typeof createAttachmentSchema>;

export type UpdateAdInput = z.infer<typeof updateAdSchema>;
export type UpdateAttachmentInput = z.infer<typeof updateAttachmentSchema>;
