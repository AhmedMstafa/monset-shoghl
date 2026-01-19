import { z } from 'zod';

export const CreatePortfolioImageSchema = z.object({
  url: z.url({ message: 'Invalid image URL' }),
  title: z.string().min(1).max(100).optional(),
  description: z.string().max(500).optional(),
});

export const UpdatePortfolioImageSchema = z.object({
  url: z.url().optional(),
  title: z.string().min(1).max(100).optional(),
  description: z.string().max(500).optional(),
});

export type CreatePortfolioImageInput = z.infer<
  typeof CreatePortfolioImageSchema
>;
export type UpdatePortfolioImageInput = z.infer<
  typeof UpdatePortfolioImageSchema
>;
