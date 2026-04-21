import { z } from 'zod';

export const createProposalSchema = z.object({
  price: z
    .number({ message: 'أدخل قيمة صحيحة' })
    .positive('القيمة يجب أن تكون أكبر من 0'),
  duration: z.string().min(1, 'أدخل مدة التنفيذ'),
  description: z.string().min(10, 'اكتب تفاصيل عرضك (10 أحرف على الأقل)'),
});

export const cancelProposalSchema = z.object({
  proposalId: z.number().int().positive(),
});

export type CreateProposalInput = z.infer<typeof createProposalSchema>;
