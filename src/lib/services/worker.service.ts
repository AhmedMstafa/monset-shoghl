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

// TOTAL_WEIGHT ثابت = 100 — حسبناه مرة واحدة بدل ما نحسبه كل call
const TOTAL_WEIGHT = COMPLETION_FIELDS.reduce((s, f) => s + f.weight, 0);

function calculateWorkerCompletionRate(
  profile: Record<string, unknown>,
  user: Record<string, unknown>,
  details: any[],
): number {
  let earned = 0;

  for (const field of COMPLETION_FIELDS) {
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
    } else {
      if (field.key === 'hasSkills') isFilled = details.some((d) => d.skillId);
      if (field.key === 'hasLanguages')
        isFilled = details.some((d) => d.languageId);
      if (field.key === 'hasSocials')
        isFilled = details.some((d) => d.workerExternalProfiles?.profileUrl);
    }

    if (isFilled) earned += field.weight;
  }

  return Math.round((earned / TOTAL_WEIGHT) * 100);
}

// ─── Shared include ──────────────────────────────────────────────────────────
// بدل ما نكرر نفس الـ include في كل دالة
const workerFullInclude = {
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
} as const;

// ─── createWorker ─────────────────────────────────────────────────────────────
export async function createWorker(userId: number, data: WorkerProfileInput) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { accountType: true, email: true, phone: true, image: true },
  });

  if (user?.accountType !== 'WORKER') {
    throw new Error('Only workers can create worker profiles');
  }

  const completionRate = calculateWorkerCompletionRate(
    data as Record<string, unknown>,
    user as Record<string, unknown>,
    [],
  );

  // دمج الـ update والـ create في transaction واحدة بدل query منفصلة
  const [, worker] = await prisma.$transaction([
    prisma.user.update({ where: { id: userId }, data: { completionRate } }),
    prisma.workerProfile.create({
      data: { ...data, user: { connect: { id: userId } } },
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
    }),
  ]);

  return worker;
}

// ─── findWorkerById ───────────────────────────────────────────────────────────
export async function findWorkerById(userId: number) {
  // findUnique أسرع من findFirst لأنه يستخدم الـ PK مباشرة
  return prisma.workerProfile.findUnique({
    where: { userId },
    include: workerFullInclude,
  });
}

// ─── getAllActiveWorkers ───────────────────────────────────────────────────────
// المشكلة الكبيرة: كان بيعمل query منفصلة لكل worker لجلب reviews (N+1 problem)
// الحل: جلب كل البيانات في query واحدة وحساب كل حاجة في الـ app layer
export async function getAllActiveWorkers() {
  const workers = await prisma.workerProfile.findMany({
    where: { user: { accountStatus: 'ACTIVE' } },
    include: {
      ...workerFullInclude,
      proposals: {
        where: { status: 'ACCEPTED', order: { status: 'CLOSED' } },
        select: { order: { select: { customerId: true } } },
      },
      // جلب الـ reviews مع الـ workers في نفس الـ query بدل call منفصلة لكل worker
      reviews: {
        select: {
          rating: true,
          comment: true,
          createdAt: true,
          customer: { select: { firstName: true, lastName: true } },
          order: { select: { title: true } },
        },
      },
    },
  });

  return workers.map((worker) => {
    const { proposals, reviews, ...cleanWorkerProfile } = worker;

    const completedJobs = proposals.length;
    const totalClients = new Set(
      proposals.map((p) => p.order?.customerId).filter(Boolean),
    ).size;
    const averageRating = reviews.length
      ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
      : 0;

    return {
      ...cleanWorkerProfile,
      completedJobs,
      totalClients,
      ratingQuality: averageRating,
      reviewsList: reviews,
    };
  });
}

// ─── updateWorker ─────────────────────────────────────────────────────────────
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
        include: { skill: true, language: true, workerExternalProfiles: true },
      },
    },
  });

  const completionRate = calculateWorkerCompletionRate(
    updated as Record<string, unknown>,
    updated.user as Record<string, unknown>,
    updated.workerProfileDetails ?? [],
  );

  await prisma.user.update({ where: { id: userId }, data: { completionRate } });

  return updated;
}

// ─── recalculateWorkerCompletion ──────────────────────────────────────────────
export async function recalculateWorkerCompletion(userId: number) {
  const worker = await findWorkerById(userId);
  if (!worker) return;

  const completionRate = calculateWorkerCompletionRate(
    worker as Record<string, unknown>,
    worker.user as Record<string, unknown>,
    worker.workerProfileDetails ?? [],
  );

  await prisma.user.update({ where: { id: userId }, data: { completionRate } });

  return completionRate;
}

// ─── softDeleteWorker ─────────────────────────────────────────────────────────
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
