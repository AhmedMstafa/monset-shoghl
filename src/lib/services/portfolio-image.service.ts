// src/services/portfolio.service.ts
import { prisma } from '@/lib/prisma';
import {
  CreatePortfolioImageInput,
  UpdatePortfolioImageInput,
} from '@/lib/validators/portfolio-image.validator';

export async function createPortfolioImage(
  workerId: number,
  data: CreatePortfolioImageInput,
) {
  const portfolioImage = await prisma.portfolioImage.create({
    data,
  });

  await prisma.workerProfileDetail.create({
    data: {
      workerId,
      portfolioId: portfolioImage.id,
    },
  });

  return portfolioImage;
}

export async function updatePortfolioImage(
  portfolioImageId: number,
  data: UpdatePortfolioImageInput,
) {
  return prisma.portfolioImage.update({
    where: { id: portfolioImageId },
    data,
  });
}

export async function getWorkerPortfolioImages(workerId: number) {
  return prisma.workerProfileDetail.findMany({
    where: {
      workerId,
      portfolioId: { not: null },
    },
    include: {
      portfolio: true,
    },
    orderBy: { id: 'desc' },
  });
}
