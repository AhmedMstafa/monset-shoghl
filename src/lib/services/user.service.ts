import { prisma, type Prisma } from '../prisma';
import bcrypt from 'bcryptjs';

export async function isUserExist(phone?: string, email?: string) {
  const conditions: Prisma.UserWhereInput[] = [];

  if (phone) conditions.push({ phone });
  if (email) conditions.push({ email });

  return prisma.user.findFirst({
    where: {
      OR: conditions,
    },
  });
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
  data: Partial<Prisma.UserUncheckedUpdateInput>,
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

export async function createUser(data: Prisma.UserCreateInput) {
  const hashedPassword = await bcrypt.hash(data.password, 10); // تشفير الباسورد
  return prisma.user.create({
    data: {
      ...data,
      isOnline: true,
      lastSeen: new Date(),
      password: hashedPassword,
    },
  });
}

export async function deleteUserById(userId: number) {
  return prisma.user.delete({
    where: { id: userId },
  });
}

export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email } });
}

export async function comparePasswords(plain: string, hashed: string) {
  return bcrypt.compare(plain, hashed);
}

export async function getAllUsers(
  currentUserId: number,
  currentUserType: string
) {
  const users = await prisma.user.findMany({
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

  return users
    .map((user) => {
      if (currentUserType !== 'ADMIN') {
        if (user.accountType === 'ADMIN') return null;
        return {
          accountStatus: user.accountStatus,
          isOnline: user.isOnline,
          lastSeen: user.lastSeen,
        };
      }
      return user;
    })
    .filter(Boolean);
}

export async function getUserById(userId: number) {
  return prisma.user.findUnique({
    where: { id: userId },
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
