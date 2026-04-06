import * as z from 'zod';
import arMessages from '@/dictionaries/ar.json';
import { client } from '@/lib/prisma';

const v = arMessages.auth.register.validations;

export const customerProfileSchema = z.object({
  firstName: z.string().min(2, v.name_min),
  lastName: z.string().min(2, v.name_min),
  gender: z.enum(client.Gender),
  nationality: z.string().min(1, v.required),
  nationalId: z.string().optional(),

  country: z.string().min(1, v.required),
  city: z.string().min(1, v.required),
  district: z.string().optional().nullable(),
});

export const updateCustomerProfileSchema = customerProfileSchema.partial();

export type CustomerProfileInput = z.infer<typeof customerProfileSchema>;

export type UpdateCustomerProfileInput = z.infer<
  typeof updateCustomerProfileSchema
>;
