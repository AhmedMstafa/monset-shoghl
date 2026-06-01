import * as z from 'zod';
import arMessages from '@/dictionaries/ar.json';

const v = arMessages.auth.register.validations;

export const companyDetailsSchema = z.object({
  companyName: z.string().min(3, v.required),
  shortDescription: z.string().min(5, v.required),
  about: z.string().min(10, v.bio_min),
  commercialRecordNumber: z.string().optional(),
  nationality: z.string().optional(),

  country: z.string().min(1, v.required),
  city: z.string().min(1, v.required),
  district: z.string().optional().nullable(),
});

export type CompanyDetailsInput = z.infer<typeof companyDetailsSchema>;
export type UpdateCompanyDetailsInput = Partial<CompanyDetailsInput>;
