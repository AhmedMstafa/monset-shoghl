import * as z from 'zod';
import arMessages from '@/dictionaries/ar.json';
import { client } from '@/lib/prisma';
import { userSchema } from './user.validator';
import { portfolioImageSchema } from './portfolio-image.validator';
import { customerProfileSchema } from './customer.validator';
import { companyDetailsSchema } from './company.validator';

const v = arMessages.auth.register.validations;

export const sharedLocationSchema = z.object({
  country: z.string().min(1, v.required),
  city: z.string().min(1, v.required),
  district: z.string().optional(),
});

export const masterRegistrationSchema = userSchema.extend({
  location: sharedLocationSchema,
  skills: z.array(z.number()).optional(),
  subSkills: z.array(z.number()).optional().default([]),
  portfolioImages: z.array(portfolioImageSchema).optional(),

  workerProfile: z
    .object({
      firstName: z.string().min(2, v.name_min),
      lastName: z.string().min(2, v.name_min),
      jobTitle: z.string().min(1, v.required),
      bio: z.string().min(10, v.bio_min),
      gender: z.enum(client.Gender),
      nationality: z.string().min(1, v.required),
      nationalId: z.string().optional(),
    })
    .optional(),

  companyDetails: companyDetailsSchema.optional(),
  customerProfile: customerProfileSchema.optional(),
});

export type MasterRegistrationInput = z.infer<typeof masterRegistrationSchema>;
