import { NextResponse } from 'next/server';
import { updateUserOnlineStatus } from '@/lib/services/user.service';
import { loginUser } from '@/lib/services/auth.login.service';

export async function POST(req: Request) {
  try {
    const { email, phone, password } = await req.json();

    if ((!email || !phone || !password) && !password) {
      return NextResponse.json(
        { success: false, error: 'invalid credentials' },
        { status: 400 }
      );
    }

    const { user, token } = await loginUser({ email, phone, password });

    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    await updateUserOnlineStatus(user.id, true);

    return NextResponse.json({ success: true, token, user });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }
    return NextResponse.json(
      { success: false, error: 'Unknown error occurred' },
      { status: 500 }
    );
  }
}
