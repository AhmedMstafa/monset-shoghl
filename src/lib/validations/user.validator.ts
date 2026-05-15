import * as z from 'zod';
import arMessages from '@/dictionaries/ar.json';
import { client } from '@/lib/prisma';

const v = arMessages.auth.register.validations;

export const userSchema = z.object({
  phone: z.string().min(10, v.phone_invalid),
  email: z.email(v.email_invalid),
  fullName: z.string().min(2).max(100).optional(),
  password: z.string().min(8, v.password_min),
  accountType: z.enum(client.AccountType),
  entityType: z.enum(client.UserEntityType).optional(),
  isOnline: z.boolean().optional(),
  image: z.string().optional(),
});

export type UserInput = z.infer<typeof userSchema>;
export type UpdateUserInput = z.infer<ReturnType<typeof userSchema.partial>>;
export const updateUserSchema = userSchema.partial();
