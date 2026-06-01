import * as z from 'zod';
import arMessages from '@/dictionaries/ar.json';
import { client } from '@/lib/prisma';

const v = arMessages.auth.register.validations;

export const workerProfileSchema = z.object({
  firstName: z.string().min(2, v.name_min),
  lastName: z.string().min(2, v.name_min),
  jobTitle: z.string().min(1, v.required),
  categoryId: z.number().int().optional(),
  bio: z.string().min(10, v.bio_min),
  gender: z.enum(client.Gender),
  nationality: z.string().min(1, v.required),
  nationalId: z.string().optional(),

  country: z.string().min(1, v.required),
  city: z.string().min(1, v.required),
  district: z.string().optional().nullable(),
});

export type WorkerProfileInput = z.infer<typeof workerProfileSchema>;
export type UpdateWorkerProfileInput = Partial<WorkerProfileInput>;
export const updateWorkerProfileSchema = workerProfileSchema.partial();
