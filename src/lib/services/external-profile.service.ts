import { prisma } from '@/lib/prisma';
import {
  CreateWorkerExternalDetailsInput,
  UpdateWorkerExternalDetailsInput,
} from '../validations/external-profile.validator';

export async function createWorkerExternalProfile(
  workerId: number,
  data: CreateWorkerExternalDetailsInput,
) {
  const externalProfile = await prisma.workerExternalProfile.create({
    data,
  });

  await prisma.workerProfileDetail.create({
    data: {
      workerId: workerId,
      workerExternalProfileId: externalProfile.id,
    },
  });

  return externalProfile;
}

export async function updateWorkerExternalProfile(
  externalProfileId: number,
  data: UpdateWorkerExternalDetailsInput,
) {
  return await prisma.workerExternalProfile.update({
    where: { id: externalProfileId },
    data,
    include: {
      workerProfileDetail: {
        select: { worker: true },
      },
    },
  });
}

export async function getWorkerExternalProfiles(workerId: number) {
  return await prisma.workerProfileDetail.findMany({
    where: {
      workerId,
      workerExternalProfileId: { not: null },
    },
    include: {
      workerExternalProfiles: true,
    },
    orderBy: { id: 'desc' },
  });
}
