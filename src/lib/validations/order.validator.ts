import { z } from 'zod';

export const createOrderSchema = z.object({
  title: z
    .string()
    .min(5, { message: 'Title must be at least 5 characters long' }),
  description: z.string().min(20, {
    message: 'Please provide a more detailed description (min 20 chars)',
  }),

  status: z.enum(['OPEN', 'IN_PROGRESS', 'CLOSED']).default('OPEN'),

  budget: z
    .union([
      z.number().positive({ message: 'Budget must be a positive number' }),
      z.literal(''), // للسماح بالحقل الفارغ
      z.undefined(), // أو undefined
    ])
    .optional()
    .transform((val) => (val === '' || val === undefined ? undefined : val)),
  expectedDuration: z.string().optional().or(z.literal('')),

  skillIds: z
    .array(z.number())
    .min(1, { message: 'Please select at least one skill' })
    .optional(),

  subSkillIds: z.array(z.number()).optional(),

  attachments: z
    .array(
      z.object({
        url: z.string().url({ message: 'Invalid attachment URL' }),
        type: z.enum(['IMAGE', 'VIDEO', 'FILE']).default('FILE'),
      }),
    )
    .optional(),
});

export const updateOrderSchema = createOrderSchema
  .extend({
    orderId: z.number({ message: 'Order ID is required for updates' }),
  })
  .partial();

export const deleteOrderSchema = z.object({
  orderId: z.number({ message: 'Order ID is required' }),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type UpdateOrderInput = z.infer<typeof updateOrderSchema>;
export type DeleteOrderInput = z.infer<typeof deleteOrderSchema>;
