import { prisma } from '@/lib/prisma';
import {
  CreateAdsInput,
  UpdateAdInput,
  CreateAttachmentInput,
  UpdateAttachmentInput,
} from '../validations/ad.validator';

export const AdService = {
  async create(workerId: number, data: CreateAdsInput) {
    const user = await prisma.user.findUnique({
      where: { id: workerId },
      select: { accountType: true },
    });

    if (!user || user.accountType !== 'WORKER') {
      throw new Error('Only workers can create ads');
    }

    return prisma.ad.create({
      data: {
        ...data,
        workerId,
      },
    });
  },

  async update(adId: number, workerId: number, data: UpdateAdInput) {
    const ad = await prisma.ad.findFirst({
      where: { id: adId, workerId, deletedAt: null },
    });

    if (!ad) {
      throw new Error('Ad not found or you do not own it');
    }

    return prisma.ad.update({
      where: { id: adId },
      data,
    });
  },

  async getMyAds(workerId: number) {
    return prisma.ad.findMany({
      where: {
        workerId,
        deletedAt: null,
      },
      include: {
        category: true,
        attachments: {
          where: { deletedAt: null },
          orderBy: { createdAt: 'desc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  async getAllAds() {
    return prisma.ad.findMany({
      where: {
        deletedAt: null,
        isActive: true,
      },
      include: {
        category: true,
        attachments: {
          where: { deletedAt: null },
          orderBy: { createdAt: 'desc' },
        },
        worker: {
          include: {
            user: {
              select: {
                fullName: true,
                image: true,
              },
            },
          },
        },
      },
      orderBy: [{ createdAt: 'desc' }],
    });
  },

  async softDelete(adId: number, workerId: number) {
    const ad = await prisma.ad.findFirst({
      where: { id: adId, workerId, deletedAt: null },
    });

    if (!ad) {
      throw new Error('Ad not found or not owned by you');
    }

    return prisma.$transaction([
      prisma.ad.update({
        where: { id: adId },
        data: {
          deletedAt: new Date(),
          isActive: false,
        },
      }),
      prisma.attachment.updateMany({
        where: { adId, deletedAt: null },
        data: { deletedAt: new Date() },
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
    });

    if (!ad) {
      throw new Error('Ad not found or you do not own it');
    }

    return prisma.attachment.create({
      data: {
        ...data,
        adId,
      },
    });
  },

  async getAttachments(adId: number) {
    return prisma.attachment.findMany({
      where: {
        adId,
        deletedAt: null,
      },
      orderBy: { createdAt: 'desc' },
    });
  },

  // تحديث مرفق
  async updateAttachment(
    attachmentId: number,
    workerId: number,
    data: UpdateAttachmentInput,
  ) {
    const attachment = await prisma.attachment.findFirst({
      where: {
        id: attachmentId,
        ad: { workerId },
        deletedAt: null,
      },
    });

    if (!attachment) {
      throw new Error('Attachment not found or not owned by you');
    }

    return prisma.attachment.update({
      where: { id: attachmentId },
      data,
    });
  },

  async softDeleteAttachment(attachmentId: number, workerId: number) {
    const attachment = await prisma.attachment.findFirst({
      where: {
        id: attachmentId,
        ad: { workerId },
      },
    });

    if (!attachment) {
      throw new Error('Attachment not found or not owned by you');
    }

    return prisma.attachment.update({
      where: { id: attachmentId },
      data: { deletedAt: new Date() },
    });
  },
};
