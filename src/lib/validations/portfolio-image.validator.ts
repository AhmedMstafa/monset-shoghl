import * as z from 'zod';

export const portfolioImageSchema = z.object({
  url: z.url(),
  title: z.string().optional(),
  detail: z.string().optional(),
});

export type PortfolioImageInput = z.infer<typeof portfolioImageSchema>;
export type UpdatePortfolioImageInput = z.infer<
  ReturnType<typeof portfolioImageSchema.partial>
>;
