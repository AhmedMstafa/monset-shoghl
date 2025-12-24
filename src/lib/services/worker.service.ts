import { client, prisma } from '../prisma';

export async function createWorker(
  userId: number,
  data: client.Prisma.WorkerProfileCreateInput
) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { accountType: true },
  });

  if (user?.accountType !== 'WORKER') {
    throw new Error('Only workers cant create worker profiles');
  }

  return prisma.workerProfile.create({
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
  data: client.Prisma.WorkerProfileUpdateInput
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
