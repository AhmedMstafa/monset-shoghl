import { prisma, client } from '../prisma';

export async function createCustomer(
  userId: number,
  data: client.Prisma.CustomerProfileCreateInput
) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { accountType: true },
  });

  if (user?.accountType !== 'CUSTOMER') {
    throw new Error('Only customers can create customer profiles');
  }

  return prisma.customerProfile.create({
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

export async function findCustomerById(userId: number) {
  return prisma.customerProfile.findUnique({
    where: {
      userId,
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
  data: client.Prisma.CustomerProfileUpdateInput
) {
  return prisma.customerProfile.update({
    where: { userId },
    data,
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
