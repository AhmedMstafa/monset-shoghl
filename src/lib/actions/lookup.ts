'use server';

import { getAllLookups } from '@/lib/services/lookup.service';
import type { ActionResponse } from '@/types/api';
import { logger } from '../logger';

export async function getAllLookupsAction(): Promise<
  ActionResponse<{
    categories: Array<{ id: number; name: string }>;
    skills: Array<{
      id: number;
      name: string;
      subSkills: Array<{ id: number; name: string }>;
    }>;
    specializations: Array<{ id: number; name: string }>;
    languages: Array<{ id: number; name: string }>;
    tags: Array<{ id: number; name: string }>;
    workerExternalProfiles: Array<{ logoUrl: string | null; platform: string }>;
  }>
> {
  try {
    const data = await getAllLookups();

    if (!data) {
      return {
        success: false,
        message: 'فشل في جلب البيانات المرجعية',
      };
    }

    return {
      success: true,
      data,
      message: 'تم جلب البيانات بنجاح',
    };
  } catch (error: any) {
    logger.error('Error in getAllLookupsAction:', error);

    return {
      success: false,
      message: 'حدث خطأ غير متوقع أثناء جلب البيانات',
    };
  }
}
