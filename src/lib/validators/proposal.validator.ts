import { z } from 'zod';

export const createProposalSchema = z.object({
  price: z.number().positive(),
  duration: z.string().min(1),
  description: z.string().min(10),
});
