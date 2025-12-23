import { prisma, client } from '@/lib/prisma';
import bcrypt from 'bcryptjs';

export async function isUserExist(phone?: string, email?: string) {
  const conditions: client.Prisma.UserWhereInput[] = [];

  if (phone) conditions.push({ phone });
  if (email) conditions.push({ email });

  return prisma.user.findFirst({
    where: {
      OR: conditions,
    },
  });
}

export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email } });
}

export async function updateUserOnlineStatus(
  userId: number,
  isOnline: boolean
) {
  return prisma.user.update({
    where: { id: userId },
    data: {
      isOnline,
      lastSeen: new Date(),
    },
  });
}

export async function updateUser(
  userId: number,
  data: Partial<client.Prisma.UserUncheckedUpdateInput>,
  isAdmin = false
) {
  if (!isAdmin && 'accountType' in data) delete data.accountType;
  if (!isAdmin && 'accountStatus' in data) delete data.accountStatus;

  if (data.password) {
    data.password = await bcrypt.hash(data.password as string, 10);
  }

  return prisma.user.update({
    where: { id: userId },
    data,
  });
}

export async function createUser(data: client.Prisma.UserCreateInput) {
  const hashedPassword = await bcrypt.hash(data.password, 10);
  return prisma.user.create({
    data: {
      ...data,
      password: hashedPassword,
    },
  });
}

export async function findUserById(userId: number) {
  return prisma.user.findUnique({
    where: { id: userId, accountStatus: 'ACTIVE' },
    select: {
      id: true,
      phone: true,
      email: true,
      accountType: true,
      accountStatus: true,
      isOnline: true,
      lastSeen: true,
      createdAt: true,
      updatedAt: true,
    },
  });
}

export async function getAllActiveUsers() {
  return prisma.user.findMany({
    where: { accountStatus: 'ACTIVE' },
    select: {
      id: true,
      phone: true,
      email: true,
      accountType: true,
      accountStatus: true,
      isOnline: true,
      lastSeen: true,
      createdAt: true,
      updatedAt: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
}

export async function softDeleteUser(userId: number) {
  return prisma.user.update({
    where: { id: userId },
    data: {
      accountStatus: 'DEACTIVATED',
      isOnline: false,
      lastSeen: new Date(),
    },
  });
}
