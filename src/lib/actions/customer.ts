'use server';

import { revalidatePath } from 'next/cache';
import { auth } from '@/lib/auth';
import { ActionResponse } from '@/types/api';
import {
  findCustomerById,
  updateCustomer,
  softDeleteCustomer,
} from '@/lib/services/customer.service';
import { UpdateCustomerProfileInput } from '@/lib/validations/customer.validator';
import { updateUser } from '../services/user.service';

const PROFILE_PATH = '/customer-dashboard/profile';

// ── Get My Profile ────────────────────────────────────────────────────────────
export async function getMyCustomerProfileAction(): Promise<ActionResponse> {
  const session = await auth();

  if (!session?.user || session.user.accountType !== 'CUSTOMER') {
    return { success: false, message: 'Unauthorized: Customers only.' };
  }

  try {
    const userId = parseInt(session.user.id);
    const profile = await findCustomerById(userId);

    if (!profile) {
      return { success: false, message: 'Customer profile not found.' };
    }

    return {
      success: true,
      data: profile,
      message: 'Profile fetched successfully.',
    };
  } catch {
    return { success: false, message: 'Failed to fetch profile.' };
  }
}

export async function updateCustomerProfileAction(
  data: UpdateCustomerProfileInput,
): Promise<ActionResponse> {
  const session = await auth();

  if (!session?.user || session.user.accountType !== 'CUSTOMER') {
    return { success: false, message: 'Unauthorized: Customers only.' };
  }

  try {
    const userId = parseInt(session.user.id);
    await updateUser(userId, {
      fullName: data.firstName + ' ' + data.lastName,
    });
    const updated = await updateCustomer(userId, data);

    revalidatePath(PROFILE_PATH);

    return { success: true, data: updated, message: 'تم حفظ التغييرات بنجاح' };
  } catch {
    return { success: false, message: 'فشل في حفظ التغييرات' };
  }
}

export async function saveCustomerImageAction(
  imageUrl: string,
): Promise<ActionResponse> {
  const session = await auth();

  if (!session?.user || session.user.accountType !== 'CUSTOMER') {
    return { success: false, message: 'Unauthorized: Customers only.' };
  }

  if (!imageUrl || !imageUrl.startsWith('http')) {
    return { success: false, message: 'رابط الصورة غير صحيح' };
  }

  try {
    const userId = parseInt(session.user.id);

    await updateUser(userId, { image: imageUrl });

    revalidatePath(PROFILE_PATH);

    return { success: true, message: 'تم تحديث الصورة بنجاح' };
  } catch {
    return { success: false, message: 'فشل حفظ الصورة' };
  }
}

export async function deactivateMyAccountAction(): Promise<ActionResponse> {
  const session = await auth();

  if (!session?.user || session.user.accountType !== 'CUSTOMER') {
    return { success: false, message: 'Unauthorized: Customers only.' };
  }

  try {
    const userId = parseInt(session.user.id);
    await softDeleteCustomer(userId);

    revalidatePath('/');

    return { success: true, message: 'تم تعطيل الحساب بنجاح' };
  } catch {
    return { success: false, message: 'فشل في تعطيل الحساب' };
  }
}
