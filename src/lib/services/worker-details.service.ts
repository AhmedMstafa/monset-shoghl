import { prisma } from '@/lib/prisma';
import {
  CreateWorkerProfileDetailInput,
  updateWorkerProfileDetailInput,
} from '../validators/worker-details-validator';

export async function createWorkerProfileDetail(
  workerId: number,
  data: CreateWorkerProfileDetailInput,
) {
  return prisma.workerProfileDetail.create({
    data: {
      ...data,
      workerId,
    },
    include: {
      skill: true,
      portfolio: true,
    },
  });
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
