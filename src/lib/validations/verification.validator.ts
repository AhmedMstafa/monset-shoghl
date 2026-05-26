import { z } from 'zod';
import { client } from '@/lib/prisma';

export const verificationSchema = z.object({
  type: z.enum(client.VerificationType),
  documentNumber: z.string().optional(),
  documentUrl: z.url().optional(),
  status: z.enum(client.VerificationStatus).optional().default('PENDING'),
});

export const updateVerificationSchema = verificationSchema.partial();

export type UpdateVerificationInput = z.infer<typeof updateVerificationSchema>;

export type VerificationInput = z.infer<typeof verificationSchema>;
