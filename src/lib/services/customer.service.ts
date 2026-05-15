import { prisma } from '../prisma';
import {
  CustomerProfileInput,
  UpdateCustomerProfileInput,
} from '../validations/customer.validator';

const COMPLETION_FIELDS: {
  key: string;
  source: 'profile' | 'user';
  weight: number;
}[] = [
  { key: 'firstName', source: 'profile', weight: 10 },
  { key: 'lastName', source: 'profile', weight: 10 },
  { key: 'email', source: 'user', weight: 15 },
  { key: 'phone', source: 'user', weight: 15 },
  { key: 'country', source: 'profile', weight: 10 },
  { key: 'city', source: 'profile', weight: 10 },
  { key: 'nationality', source: 'profile', weight: 10 },
  { key: 'nationalId', source: 'profile', weight: 10 },
  { key: 'socialLinks', source: 'profile', weight: 10 },
  { key: 'image', source: 'user', weight: 10 },
];

function calculateCompletionRate(
  profile: Record<string, unknown>,
  user: Record<string, unknown>,
): number {
  let earned = 0;
  let total = 0;

  for (const field of COMPLETION_FIELDS) {
    total += field.weight;
    const value =
      field.source === 'profile' ? profile[field.key] : user[field.key];

    const isFilled =
      value !== null &&
      value !== undefined &&
      value !== '' &&
      !(typeof value === 'object' && Object.keys(value as object).length === 0);

    if (isFilled) earned += field.weight;
  }

  return Math.round((earned / total) * 100);
}

export async function createCustomer(
  userId: number,
  data: CustomerProfileInput,
) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { accountType: true, email: true, phone: true, image: true },
  });

  if (user?.accountType !== 'CUSTOMER') {
    throw new Error('Only customers can create customer profiles');
  }

  const completionRate = calculateCompletionRate(
    { ...data } as Record<string, unknown>,
    user as Record<string, unknown>,
  );

  return await prisma.customerProfile.create({
    data: {
      ...data,
      completionRate,
      user: { connect: { id: userId } },
    },
    include: {
      user: { select: { id: true, entityType: true } },
    },
  });
}

export async function findCustomerById(userId: number) {
  return prisma.customerProfile.findUnique({
    where: {
      userId,
      user: { accountStatus: 'ACTIVE' },
    },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          phone: true,
          image: true,
          entityType: true,
          isOnline: true,
          lastSeen: true,
          createdAt: true,
        },
      },
    },
  });
}

export async function getAllActiveCustomers() {
  return prisma.customerProfile.findMany({
    where: {
      user: {
        accountStatus: 'ACTIVE',
        accountType: 'CUSTOMER',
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

export async function updateCustomer(
  userId: number,
  data: UpdateCustomerProfileInput,
) {
  const current = await prisma.customerProfile.findUnique({
    where: { userId },
    include: {
      user: {
        select: { email: true, phone: true, image: true },
      },
    },
  });

  if (!current) throw new Error('Customer not found');

  const mergedProfile = { ...current, ...data } as Record<string, unknown>;
  const mergedUser = current.user as Record<string, unknown>;

  const completionRate = calculateCompletionRate(mergedProfile, mergedUser);

  return prisma.customerProfile.update({
    where: { userId },
    data: {
      ...data,
      completionRate,
    },
  });
}

export async function softDeleteCustomer(userId: number) {
  return prisma.user.update({
    where: { id: userId },
    data: {
      accountStatus: 'DEACTIVATED',
      isOnline: false,
      lastSeen: new Date(),
    },
  });
}
