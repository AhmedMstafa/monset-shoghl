import { z } from 'zod';

export const createUserSchema = z.object({
  phone: z.string().regex(/^\+?\d{10,15}$/, 'Invalid phone number'),
  email: z.string().email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  accountType: z.enum(['CUSTOMER', 'WORKER', 'COMPANY', 'ADMIN']),
});

export const updateUserSchema = z.object({
  phone: z
    .string()
    .regex(/^\+?\d{10,15}$/, 'Invalid phone number')
    .optional(),
  email: z.string().email('Invalid email format').optional(),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .optional(),
  accountType: z.enum(['CUSTOMER', 'WORKER', 'COMPANY', 'ADMIN']).optional(),
  accountStatus: z.enum(['ACTIVE', 'LOCKED', 'DEACTIVATED']).optional(),
});
