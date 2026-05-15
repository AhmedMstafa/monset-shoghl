import { prisma } from '@/lib/prisma';
import {
  CreateWorkerProfileDetailInput,
  updateWorkerProfileDetailInput,
} from '../validations/worker-details.validator';

export async function createWorkerProfileDetail(
  workerId: number,
  data: CreateWorkerProfileDetailInput,
) {
  try {
    return await prisma.workerProfileDetail.create({
      data: {
        ...data,
        workerId,
      },
      include: {
        skill: true,
        subSkill: true,
        portfolio: true,
      },
    });
  } catch (error: unknown) {
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 'P2003'
    ) {
      return null;
    }
    throw error;
  }
}

export async function getWorkerProfileDetails(workerId: number) {
  return prisma.workerProfileDetail.findMany({
    where: { workerId },
    include: {
      skill: true,
      specialization: true,
      language: true,
      tag: true,
      portfolio: true,
      verification: true,
      workerExternalProfiles: true,
    },
  });
}

export async function updateWorkerProfileDetail(
  detailId: number,
  data: updateWorkerProfileDetailInput,
) {
  return prisma.workerProfileDetail.update({
    where: { id: detailId },
    data: { ...data },
    include: {
      skill: true,
      portfolio: true,
      verification: true,
    },
  });
}

export async function deleteWorkerProfileDetail(detailId: number) {
  return prisma.workerProfileDetail.delete({
    where: { id: detailId },
  });
}
