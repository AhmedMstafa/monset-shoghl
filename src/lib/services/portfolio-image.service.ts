// src/services/portfolio.service.ts
import { prisma } from '@/lib/prisma';

import {
  PortfolioImageInput,
  UpdatePortfolioImageInput,
} from '../validations/portfolio-image.validator';

export async function createPortfolioImage(
  workerId: number,
  data: PortfolioImageInput,
) {
  return await prisma.portfolioImage.create({
    data: {
      url: data.url,
      title: data.title,
      detail: data.detail,
      workerProfileDetails: {
        create: {
          workerId: workerId,
        },
      },
    },
  });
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
