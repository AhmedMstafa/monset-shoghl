import { NextResponse } from 'next/server';
import { createUser, isUserExist } from '@/lib/services/user.service';
import { generateToken } from '@/lib/services/auth.register.service';
import { createUserSchema } from '@/lib/validators/user.validator';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = createUserSchema.parse(body);

    if (data.accountType === 'ADMIN') {
      return NextResponse.json(
        { success: false, error: 'Only admins can create ADMIN users' },
        { status: 403 }
      );
    }

    const exists = await isUserExist(data.email, data.phone);
    if (exists) {
      return NextResponse.json(
        { success: false, error: 'User already exists' },
        { status: 400 }
      );
    }

    const user = await createUser({
      ...data,
      isOnline: true,
      lastSeen: new Date(),
    });

    const token = generateToken(user.id, user.accountType);

    return NextResponse.json({ success: true, token, user });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Unknown error occurred';
    return NextResponse.json(
      { success: false, error: message },
      { status: 400 }
    );
  }
}
