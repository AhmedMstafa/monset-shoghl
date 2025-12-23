import { NextResponse } from 'next/server';
import {
  getUserByEmail,
  updateUserOnlineStatus,
} from '@/lib/services/user.service';
import { generateToken } from '@/lib/services/auth.register.service';
import { comparePasswords } from '@/lib/services/auth.login.service';
export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { success: false, error: 'Email and password are required' },
        { status: 400 }
      );
    }

    const user = await getUserByEmail(email);
    if (!user) {
      return NextResponse.json(
        { success: false, error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    const isPasswordValid = await comparePasswords(password, user.password);
    if (!isPasswordValid) {
      return NextResponse.json(
        { success: false, error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    await updateUserOnlineStatus(user.id, true);

    const token = generateToken(user.id, user.accountType);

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
