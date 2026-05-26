import { z } from 'zod';

export const createWorkerExternalDetailsSchema = z.object({
  platform: z.string().min(1, 'Platform is required'),
  profileUrl: z.url('Invalid URL'),
  logoUrl: z.url('Invalid URL').optional(),
});

export const updateWorkerExternalDetailsSchema =
  createWorkerExternalDetailsSchema.safeExtend({});

export type CreateWorkerExternalDetailsInput = z.infer<
  typeof createWorkerExternalDetailsSchema
>;
export type UpdateWorkerExternalDetailsInput = z.infer<
  typeof updateWorkerExternalDetailsSchema
>;
