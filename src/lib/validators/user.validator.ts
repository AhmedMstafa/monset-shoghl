import { z } from 'zod';
import { client } from '@/lib/prisma';
export const createUserSchema = z.object({
  phone: z.string().regex(/^\+?\d{10,15}$/, 'Invalid phone number'),
  email: z.email('Invalid email format'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  accountType: z.enum(client.AccountType),
  entityType: z.enum(client.UserEntityType),
});

export const updateUserSchema = createUserSchema.partial();