import { z } from 'zod';

export const createUserSchema = z.object({
  phone: z.string().regex(/^\+?\d{10,15}$/, 'Invalid phone number'),
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  accountType: z.enum(['CUSTOMER', 'WORKER', 'COMPANY', 'ADMIN']),
  entityType: z.enum(['COMPANY', 'INDIVIDUAL']),
});

export const updateUserSchema = createUserSchema.partial();
