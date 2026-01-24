import { prisma } from '@/lib/prisma';
import {
  CreateAdsInput,
  UpdateAdInput,
  CreateAttachmentInput,
  UpdateAttachmentSchema,
} from '../validators/ad.validator';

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
      },
      include: {
        attachments: {
          where: { deletedAt: null },
          orderBy: { createdAt: 'desc' },
        },
        worker: {
          select: {
            userId: true,
            firstName: true,
            lastName: true,
            jobTitle: true,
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

    await prisma.ad.update({
      where: { id: adId },
      data: { deletedAt: new Date() },
    });

    await prisma.attachment.updateMany({
      where: { adId, deletedAt: null },
      data: { deletedAt: new Date() },
    });

    return { success: true };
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

  async updateAttachment(
    attachmentId: number,
    workerId: number,
    data: UpdateAttachmentSchema,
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
