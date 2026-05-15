import { prisma } from '../prisma';
import {
  UpdateWorkerProfileInput,
  WorkerProfileInput,
} from '../validations/worker.validator';

const COMPLETION_FIELDS: {
  key: string;
  source: 'profile' | 'user' | 'details';
  weight: number;
}[] = [
  { key: 'firstName', source: 'profile', weight: 10 },
  { key: 'lastName', source: 'profile', weight: 10 },
  { key: 'email', source: 'user', weight: 10 },
  { key: 'phone', source: 'user', weight: 10 },
  { key: 'image', source: 'user', weight: 10 },
  { key: 'jobTitle', source: 'profile', weight: 10 },
  { key: 'bio', source: 'profile', weight: 10 },
  { key: 'country', source: 'profile', weight: 5 },
  { key: 'city', source: 'profile', weight: 5 },
  { key: 'nationality', source: 'profile', weight: 5 },
  { key: 'nationalId', source: 'profile', weight: 5 },
  { key: 'hasSkills', source: 'details', weight: 10 },
  { key: 'hasLanguages', source: 'details', weight: 5 },
  { key: 'hasSocials', source: 'details', weight: 5 },
];

function calculateWorkerCompletionRate(
  profile: Record<string, unknown>,
  user: Record<string, unknown>,
  details: any[],
): number {
  let earned = 0;
  let total = 0;

  for (const field of COMPLETION_FIELDS) {
    total += field.weight;

    let isFilled = false;

    if (field.source === 'profile') {
      const value = profile[field.key];
      isFilled =
        value !== null &&
        value !== undefined &&
        value !== '' &&
        !(
          typeof value === 'object' && Object.keys(value as object).length === 0
        );
    } else if (field.source === 'user') {
      const value = user[field.key];
      isFilled = value !== null && value !== undefined && value !== '';
    } else if (field.source === 'details') {
      // حقول مشتقة من الـ workerProfileDetails
      if (field.key === 'hasSkills') {
        isFilled = details.some((d) => d.skillId);
      } else if (field.key === 'hasLanguages') {
        isFilled = details.some((d) => d.languageId);
      } else if (field.key === 'hasSocials') {
        isFilled = details.some((d) => d.workerExternalProfiles?.profileUrl);
      }
    }

    if (isFilled) earned += field.weight;
  }

  return Math.round((earned / total) * 100);
}

export async function createWorker(userId: number, data: WorkerProfileInput) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { accountType: true, email: true, phone: true, image: true },
  });

  if (user?.accountType !== 'WORKER') {
    throw new Error('Only workers can create worker profiles');
  }

  const completionRate = calculateWorkerCompletionRate(
    { ...data } as Record<string, unknown>,
    user as Record<string, unknown>,
    [],
  );

  await prisma.user.update({
    where: { id: userId },
    data: { completionRate },
  });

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
          completionRate: true,
        },
      },
    },
  });
}

export async function findWorkerById(userId: number) {
  return prisma.workerProfile.findFirst({
    where: { userId },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          phone: true,
          image: true,
          isOnline: true,
          fullName: true,
          completionRate: true,
          createdAt: true,
        },
      },
      skills: true,
      workerProfileDetails: {
        include: {
          skill: true,
          subSkill: true,
          language: true,
          tag: true,
          verification: true,
          specialization: true,
          portfolio: true,
          workerExternalProfiles: true,
        },
      },
    },
  });
}

export async function getAllActiveWorkers() {
  return prisma.workerProfile.findMany({
    where: { user: { accountStatus: 'ACTIVE' } },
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
  const updated = await prisma.workerProfile.update({
    where: { userId },
    data,
    include: {
      user: {
        select: {
          id: true,
          email: true,
          phone: true,
          image: true,
          isOnline: true,
          fullName: true,
        },
      },
      workerProfileDetails: {
        include: {
          skill: true,
          language: true,
          workerExternalProfiles: true,
        },
      },
    },
  });

  const completionRate = calculateWorkerCompletionRate(
    updated as Record<string, unknown>,
    updated.user as Record<string, unknown>,
    updated.workerProfileDetails ?? [],
  );

  await prisma.user.update({
    where: { id: userId },
    data: { completionRate },
  });

  return updated;
}

export async function recalculateWorkerCompletion(userId: number) {
  const worker = await findWorkerById(userId);
  if (!worker) return;

  const completionRate = calculateWorkerCompletionRate(
    worker as Record<string, unknown>,
    worker.user as Record<string, unknown>,
    worker.workerProfileDetails ?? [],
  );

  await prisma.user.update({
    where: { id: userId },
    data: { completionRate },
  });

  return completionRate;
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
