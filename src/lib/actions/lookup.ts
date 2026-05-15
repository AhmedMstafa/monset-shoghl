'use server';

import { getAllLookups } from '@/lib/services/lookup.service';
import { ActionResponse } from '@/types/api';

export async function getAllLookupsAction(): Promise<ActionResponse> {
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
    console.error('Error in getAllLookupsAction:', error);

    return {
      success: false,
      message: 'حدث خطأ غير متوقع أثناء جلب البيانات',
    };
  }
}
