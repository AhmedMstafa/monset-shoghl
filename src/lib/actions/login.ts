'use server';

import { ActionResponse } from '@/types/api';
import { loginUser } from '../services/auth.login.service';

export async function loginUserAction(formData: {
  email?: string;
  phone?: string;
  password: string;
}): Promise<ActionResponse> {
  try {
    const { user, token } = await loginUser(formData);

    return {
      success: true,
      message: 'Login successful',
      data: {
        user: {
          id: user.id,
          email: user.email,
          accountType: user.accountType,
        },
        token,
      },
    };
  } catch (error: unknown) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : 'Invalid credentials or server error';

    return {
      success: false,
      message: errorMessage,
      errors: undefined,
    };
  }
}
