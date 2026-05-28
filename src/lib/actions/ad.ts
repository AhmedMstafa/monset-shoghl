'use server';

import { auth } from '@/lib/auth';
import { AdService } from '@/lib/services/ad.service';
import { revalidatePath } from 'next/cache';
import {
  createAdWithAttachmentsSchema,
  updateAdSchema,
} from '@/lib/validations/ad.validator';
import type {
  CreateAdWithAttachmentsInput,
  UpdateAdInput,
} from '@/lib/validations/ad.validator';
import type { ActionResponse } from '@/types/api';

export async function createAdAction(
  formData: CreateAdWithAttachmentsInput,
): Promise<ActionResponse> {
  const session = await auth();
  if (!session?.user || session.user.accountType !== 'WORKER') {
    return {
      success: false,
      message: 'Unauthorized: Only workers can post ads.',
    };
  }

  try {
    const workerId = parseInt(session.user.id);

    const validatedData = createAdWithAttachmentsSchema.safeParse(formData);

    if (!validatedData.success) {
      const errorMessage = validatedData.error.issues[0].message;
      return { success: false, message: errorMessage };
    }

    const data = validatedData.data;

    const ad = await AdService.create(workerId, {
      title: data.title,
      description: data.description,
      price: data.price,
      categoryId: data.categoryId,
    });

    if (data.attachments && data.attachments.length > 0) {
      for (const attachment of data.attachments) {
        await AdService.addAttachment(ad.id, workerId, {
          url: attachment.url,
          type: attachment.type,
        });
      }
    }

    revalidatePath('/my-ads');
    return { success: true, message: 'Ad published successfully!' };
  } catch (error: unknown) {
    return {
      success: false,
      message: (error as Error).message,
    };
  }
}

export async function updateAdAction(
  adId: number,
  formData: UpdateAdInput,
): Promise<ActionResponse> {
  const session = await auth();
  if (!session?.user) return { success: false, message: 'Unauthorized' };

  const validatedData = updateAdSchema.safeParse(formData);
  if (!validatedData.success) {
    return {
      success: false,
      message: validatedData.error.issues[0].message,
      errors: validatedData.error.flatten().fieldErrors,
    };
  }

  try {
    const workerId = Number(session.user.id);
    await AdService.update(adId, workerId, validatedData.data);

    revalidatePath(`/ads/${adId}`);
    revalidatePath('/my-ads');

    return { success: true, message: 'Ad updated successfully!' };
  } catch (error: unknown) {
    return { success: false, message: (error as Error).message };
  }
}

export async function deleteAdAction(adId: number): Promise<ActionResponse> {
  const session = await auth();
  if (!session?.user) return { success: false, message: 'Unauthorized' };

  try {
    const workerId = Number(session.user.id);
    await AdService.softDelete(adId, workerId);

    revalidatePath('/ads');
    revalidatePath('/my-ads');

    return { success: true, message: 'Ad deleted successfully!' };
  } catch (error: unknown) {
    return { success: false, message: (error as Error).message };
  }
}

export async function getAllAdsAction(): Promise<ActionResponse> {
  try {
    const ads = await AdService.getAllAds();
    return {
      success: true,
      data: ads,
    };
  } catch (error: unknown) {
    return {
      success: false,
      message: (error as Error).message || 'Failed to fetch ads',
      data: [],
    };
  }
}

export async function getMyAdsAction(): Promise<ActionResponse> {
  try {
    const session = await auth();
    if (!session?.user || session.user.accountType !== 'WORKER') {
      return {
        success: false,
        message:
          'Unauthorized: You do not have permission to access this data.',
        data: [],
      };
    }

    const workerId = Number(session.user.id);
    const myAds = await AdService.getMyAds(workerId);

    return {
      success: true,
      data: myAds,
    };
  } catch (error: unknown) {
    return {
      success: false,
      message: (error as Error).message || 'Failed to fetch your ads.',
      data: [],
    };
  }
}

export async function getAdDetailsAction(
  adId: number,
): Promise<ActionResponse> {
  try {
    const ad = await AdService.getAdById(adId);
    if (!ad) return { success: false, message: 'Ad not found.' };
    return { success: true, data: ad };
  } catch (error: unknown) {
    return {
      success: false,
      message: (error as Error).message || 'Failed to fetch ad details.',
    };
  }
}

/**
 * جلب الإعلانات المشابهة
 */
export async function getSimilarAdsAction(
  categoryId: number,
  excludeId: number,
): Promise<ActionResponse> {
  try {
    const ads = await AdService.getSimilarAds(categoryId, excludeId);
    return { success: true, data: ads };
  } catch (error: unknown) {
    return {
      success: false,
      message: (error as Error).message || 'Failed to fetch similar ads.',
    };
  }
}

export async function getCategoriesAction(): Promise<ActionResponse> {
  try {
    const categories = await AdService.getCategories();
    return { success: true, data: categories };
  } catch (error: unknown) {
    return {
      success: false,
      message: (error as Error).message || 'Failed to fetch categories.',
    };
  }
}
