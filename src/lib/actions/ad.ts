'use server';

import { auth } from '@/lib/auth';
import { AdService } from '@/lib/services/ad.service';
import { revalidatePath } from 'next/cache';
import {
  createAdWithAttachmentsSchema,
  CreateAdWithAttachmentsInput,
} from '@/lib/validations/ad.validator';

export async function createAdAction(formData: CreateAdWithAttachmentsInput) {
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
    console.error('Create Ad Error:', error);
    return {
      success: false,
      message: 'An unexpected error occurred while publishing.',
    };
  }
}
