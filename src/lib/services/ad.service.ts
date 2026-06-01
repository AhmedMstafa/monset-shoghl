import { prisma } from '@/lib/prisma';
import {
  CreateAdsInput,
  UpdateAdInput,
  CreateAttachmentInput,
  UpdateAttachmentInput,
} from '../validations/ad.validator';

const activeAttachments = {
  where: { deletedAt: null },
  orderBy: { createdAt: 'desc' as const },
};

export const AdService = {
  async create(workerId: number, data: CreateAdsInput) {
    const user = await prisma.user.findUnique({
      where: { id: workerId },
      select: { accountType: true },
    });

    if (!user || user.accountType !== 'WORKER') {
      throw new Error('Only workers can create ads');
    }

    return prisma.ad.create({ data: { ...data, workerId } });
  },

  async update(adId: number, workerId: number, data: UpdateAdInput) {
    const ad = await prisma.ad.findFirst({
      where: { id: adId, workerId, deletedAt: null },
      select: { id: true },
    });

    if (!ad) throw new Error('Ad not found or you do not own it');

    return prisma.ad.update({ where: { id: adId }, data });
  },

  async getMyAds(workerId: number) {
    return prisma.ad.findMany({
      where: { workerId, deletedAt: null },
      include: {
        category: true,
        attachments: activeAttachments,
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  async getAllAds(page = 1, limit = 20) {
    return prisma.ad.findMany({
      where: { deletedAt: null, isActive: true },
      skip: (page - 1) * limit,
      take: limit,
      include: {
        category: true,
        attachments: activeAttachments,
        worker: {
          select: {
            userId: true,
            firstName: true,
            lastName: true,
            jobTitle: true,
            ratingQuality: true,
            user: { select: { image: true, isOnline: true } },
            reviews: { select: { rating: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  async softDelete(adId: number, workerId: number) {
    const ad = await prisma.ad.findFirst({
      where: { id: adId, workerId, deletedAt: null },
      select: { id: true },
    });

    if (!ad) throw new Error('Ad not found or not owned by you');

    const now = new Date();
    return prisma.$transaction([
      prisma.ad.update({
        where: { id: adId },
        data: { deletedAt: now, isActive: false },
      }),
      prisma.attachment.updateMany({
        where: { adId, deletedAt: null },
        data: { deletedAt: now },
      }),
    ]);
  },

  async addAttachment(
    adId: number,
    workerId: number,
    data: CreateAttachmentInput,
  ) {
    const ad = await prisma.ad.findFirst({
      where: { id: adId, workerId, deletedAt: null },
      select: { id: true },
    });

    if (!ad) throw new Error('Ad not found or you do not own it');

    return prisma.attachment.create({ data: { ...data, adId } });
  },

  async getAttachments(adId: number) {
    return prisma.attachment.findMany({
      where: { adId, deletedAt: null },
      orderBy: { createdAt: 'desc' },
    });
  },

  async updateAttachment(
    attachmentId: number,
    workerId: number,
    data: UpdateAttachmentInput,
  ) {
    const attachment = await prisma.attachment.findFirst({
      where: { id: attachmentId, ad: { workerId }, deletedAt: null },
      select: { id: true },
    });

    if (!attachment)
      throw new Error('Attachment not found or not owned by you');

    return prisma.attachment.update({ where: { id: attachmentId }, data });
  },

  async softDeleteAttachment(attachmentId: number, workerId: number) {
    const attachment = await prisma.attachment.findFirst({
      where: { id: attachmentId, ad: { workerId } },
      select: { id: true },
    });

    if (!attachment)
      throw new Error('Attachment not found or not owned by you');

    return prisma.attachment.update({
      where: { id: attachmentId },
      data: { deletedAt: new Date() },
    });
  },

  async getAdById(adId: number) {
    return prisma.ad.findFirst({
      where: { id: adId, deletedAt: null, isActive: true },
      include: {
        category: true,
        attachments: {
          where: { deletedAt: null },
          orderBy: { createdAt: 'asc' },
        },
        worker: {
          select: {
            userId: true,
            firstName: true,
            lastName: true,
            jobTitle: true,
            ratingQuality: true,
            completedJobs: true,
            user: { select: { image: true, isOnline: true, phone: true } },
            reviews: { select: { rating: true } },
          },
        },
      },
    });
  },

  async getSimilarAds(categoryId: number, excludeId: number, limit = 4) {
    return prisma.ad.findMany({
      where: {
        deletedAt: null,
        isActive: true,
        categoryId,
        id: { not: excludeId },
      },
      take: limit,
      include: {
        attachments: { where: { deletedAt: null }, take: 1 },
        worker: {
          select: {
            userId: true,
            firstName: true,
            lastName: true,
            ratingQuality: true,
            user: { select: { image: true } },
            reviews: { select: { rating: true } },
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  async getCategories() {
    return prisma.category.findMany({ orderBy: { name: 'asc' } });
  },
};
