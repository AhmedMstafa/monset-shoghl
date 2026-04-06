import { prisma } from '../prisma';

import {
  UpdateWorkerProfileInput,
  WorkerProfileInput,
} from '../validations/worker.validator';

export async function createWorker(userId: number, data: WorkerProfileInput) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { accountType: true },
  });

  if (user?.accountType !== 'WORKER') {
    throw new Error('Only workers can create worker profiles');
  }

  return prisma.workerProfile.create({
    data: {
      ...data,
      user: { connect: { id: userId } },
    },
    include: {
      user: {
        select: {
          id: true,
          entityType: true,
          isOnline: true,
          lastSeen: true,
          createdAt: true,
        },
      },
    },
  });
}

export async function findWorkerById(userId: number) {
  return prisma.workerProfile.findFirst({
    where: { userId, user: { accountStatus: 'ACTIVE' } },
    include: {
      user: {
        select: {
          id: true,
          entityType: true,
          isOnline: true,
          lastSeen: true,
          createdAt: true,
        },
      },
    },
  });
}

export async function getAllActiveWorkers() {
  return prisma.workerProfile.findMany({
    where: {
      user: {
        accountStatus: 'ACTIVE',
      },
    },
    include: {
      user: {
        select: {
          id: true,
          entityType: true,
          isOnline: true,
          lastSeen: true,
          createdAt: true,
        },
      },
    },
  });
}

export async function updateWorker(
  userId: number,
  data: UpdateWorkerProfileInput,
) {
  return prisma.workerProfile.update({
    where: { userId },
    data,
    include: {
      user: {
        select: {
          id: true,
          entityType: true,
          isOnline: true,
          lastSeen: true,
          createdAt: true,
        },
      },
    },
  });
}

export async function softDeleteWorker(userId: number) {
  return prisma.user.update({
    where: { id: userId },
    data: {
      accountStatus: 'DEACTIVATED',
      isOnline: false,
      lastSeen: new Date(),
    },
  });
}
