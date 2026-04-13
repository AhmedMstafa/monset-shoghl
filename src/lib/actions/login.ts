'use server';

import { ActionResponse } from '@/types/api';
import { signIn } from '@/lib/auth';
import { AuthError } from 'next-auth';

export async function loginUserAction(formData: {
  email?: string;
  phone?: string;
  password: string;
}): Promise<ActionResponse> {
  try {
    await signIn('credentials', {
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      redirect: false,
    });

    return {
      success: true,
      message: 'Login successful',
    };
  } catch (error: unknown) {
    if (error instanceof AuthError) {
      return {
        success: false,
        message: 'Invalid email or password',
      };
    }

    return {
      success: false,
      message: 'Something went wrong',
    };
  }
}
