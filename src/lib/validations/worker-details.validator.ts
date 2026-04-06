import { z } from 'zod';

export const createWorkerProfileDetailSchema = z
  .object({
    skillId: z.number().int().optional(),
    subSkillId: z.number().int().optional(),
    skillProficiency: z.number().min(0).max(100).optional(),

    specializationId: z.number().int().optional(),

    languageId: z.number().int().optional(),
    languageProficiency: z.number().min(0).max(100).optional(),

    tagId: z.number().int().optional(),

    portfolioId: z.number().int().optional(),

    verificationId: z.number().int().optional(),

    workerExternalProfileId: z.number().int().optional(),
  })
  .refine(
    (data) =>
      data.skillId ||
      data.subSkillId ||
      data.specializationId ||
      data.languageId ||
      data.tagId ||
      data.portfolioId ||
      data.verificationId ||
      data.workerExternalProfileId,
    {
      message: 'At least one relation must be provided',
    },
  );

export const updateWorkerProfileDetailSchema =
  createWorkerProfileDetailSchema.safeExtend({
    id: z.number().int().optional(),
  });

export type CreateWorkerProfileDetailInput = z.infer<
  typeof createWorkerProfileDetailSchema
>;

export type updateWorkerProfileDetailInput = z.infer<
  typeof updateWorkerProfileDetailSchema
>;
