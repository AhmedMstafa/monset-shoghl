import { z } from 'zod';

export const createWorkerSchema = z.object({
  userId: z.number(),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  gender: z.string().optional(),
  nationality: z.string().optional(),
  country: z.string().optional(),
  city: z.string().optional(),
  jobTitle: z.string().optional(),
  bio: z.string().optional(),
  location: z.string().optional(),
});

export const updateWorkerSchema = createWorkerSchema.partial();
