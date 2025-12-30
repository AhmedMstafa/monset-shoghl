import { z } from 'zod';
import { client } from '@/lib/prisma';

export const createOrderSchema = z.object({
  orderId: z.number().optional(),
  status: z.enum(client.OrderStatus),
  title: z.string().min(3),
  description: z.string().min(10),
  budget: z.number().positive(),
  expectedDuration: z.string(),
  acceptedProposals: z.number().optional(),
  skills: z.array(z.number()).optional(),
});

export const updateOrderSchema = z.object({
  orderId: z.number(),
  title: z.string().min(3).optional(),
  description: z.string().min(10).optional(),
  budget: z.number().positive().optional(),
  expectedDuration: z.string().optional(),
  skills: z.array(z.number()).optional(),
});

export const deleteOrderSchema = z.object({
  orderId: z.number(),
});
