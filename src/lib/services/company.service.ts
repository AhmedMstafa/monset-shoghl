import { prisma } from '../prisma';
import {
  CompanyDetailsInput,
  UpdateCompanyDetailsInput,
} from '../validations/company.validator';

export async function createCompany(userId: number, data: CompanyDetailsInput) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { entityType: true },
  });

  if (user?.entityType !== 'COMPANY') {
    throw new Error('Only companies can add company details');
  }

  return await prisma.companyDetails.create({
    data: {
      ...data,
      user: { connect: { id: userId } },
    },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          phone: true,
          image: true,
          isOnline: true,
          fullName: true,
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
          email: true,
          phone: true,
          image: true,
          isOnline: true,
          fullName: true,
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
          email: true,
          phone: true,
          image: true,
          isOnline: true,
          fullName: true,
          createdAt: true,
        },
      },
    },
  });
}

export async function updateCompanyDetails(
  userId: number,
  data: UpdateCompanyDetailsInput,
) {
  return prisma.companyDetails.update({ where: { userId }, data: data });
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
