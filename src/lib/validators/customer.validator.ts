import { z } from 'zod';
import { client } from '@/lib/prisma';

export const createCustomerSchema = z.object({
  firstName: z.string().min(2),
  lastName: z.string().min(2),
  gender: z.enum(client.Gender),
  nationality: z.string().optional(),
  country: z.string().optional(),
  city: z.string().optional(),
  district: z.string().optional(),
  nationalId: z.string().optional(),
  socialLinks: z.record(z.string(), z.string()).optional(),
});

export const updateCustomerSchema = createCustomerSchema.partial();
