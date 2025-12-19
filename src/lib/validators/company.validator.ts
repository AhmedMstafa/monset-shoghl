import { z } from 'zod';

export const createCompanySchema = z.object({
  companyName: z.string().min(2),
  shortDescription: z.string().max(255).optional(),
  about: z.string().optional(),
  commercialRecordNumber: z.string().optional(),
  nationality: z.string().optional(),
  country: z.string().optional(),
  city: z.string().optional(),
  district: z.string().optional(),
  logo: z.string().url().optional(),
});

export const updateCompanySchema = createCompanySchema.partial();
