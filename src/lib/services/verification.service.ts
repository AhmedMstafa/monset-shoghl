import { prisma } from '@/lib/prisma';
import {
  UpdateVerificationInput,
  VerificationInput,
} from '@/lib/validations/verification.validator';

export async function addVerification(
  workerId: number,
  data: VerificationInput,
) {
  const newVerification = await prisma.verification.create({
    data: {
      ...data,
    },
  });

  await prisma.workerProfileDetail.create({
    data: {
      workerId: workerId,
      verificationId: newVerification.id,
    },
  });

  return newVerification;
}

export async function updateVerification(
  verificationId: number,
  data: UpdateVerificationInput,
) {
  return prisma.verification.update({
    where: { id: verificationId },
    data,
  });
}

export async function getVerificationsByWorkerId(workerId: number) {
  return prisma.workerProfileDetail.findMany({
    where: {
      workerId,
      verificationId: { not: null },
    },
    include: {
      verification: true,
    },
    orderBy: { id: 'desc' },
  });
}
