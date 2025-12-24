import { client, prisma } from '../prisma';

export async function createCompany(
  userId: number,
  data: client.Prisma.CompanyDetailsCreateInput
) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { entityType: true },
  });

  if (user?.entityType !== 'COMPANY') {
    throw new Error('Only companies can add company details');
  }

  return prisma.companyDetails.create({
    data,
    include: {
      user: {
        select: {
          id: true,
          accountType: true,
          isOnline: true,
          lastSeen: true,
          createdAt: true,
        },
      },
    },
  });
}

export async function findCompanyById(userId: number) {
  return prisma.companyDetails.findUnique({
    where: {
      userId,
      user: { accountStatus: 'ACTIVE' },
    },
    include: {
      user: {
        select: {
          id: true,
          accountType: true,
          isOnline: true,
          lastSeen: true,
          createdAt: true,
        },
      },
    },
  });
}

export async function getAllActiveCompanies() {
  return prisma.companyDetails.findMany({
    where: {
      user: {
        accountStatus: 'ACTIVE',
      },
    },
    include: {
      user: {
        select: {
          id: true,
          accountType: true,
          isOnline: true,
          lastSeen: true,
          createdAt: true,
        },
      },
    },
  });
}

export async function updateCompanyDetails(
  userId: number,
  data: client.Prisma.CompanyDetailsUpdateInput
) {
  return prisma.companyDetails.update({ where: { userId }, data: data, });
}

export async function softDeleteCompany(userId: number) {
  return prisma.user.update({
    where: { id: userId },
    data: {
      accountStatus: 'DEACTIVATED',
      isOnline: false,
      lastSeen: new Date(),
    },
  });
}
