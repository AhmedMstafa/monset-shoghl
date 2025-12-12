import { NextResponse } from 'next/server';
import { createUser } from '@/lib/services/user.service';
import { createUserSchema } from '@/lib/validators/user.validator';
import { verifyToken } from '@/lib/services/auth.register.service';
import { getAllUsers } from '@/lib/services/user.service';

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Validate the body using Zod
    const data = createUserSchema.parse(body);

    // Call service to create user with required fields
    const user = await createUser({
      ...data,
      isOnline: true,
      lastSeen: new Date(),
    });

    return NextResponse.json({
      success: true,
      data: user,
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        {
          success: false,
          error: error.message,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: 'Unknown error occurred',
      },
      { status: 400 }
    );
  }
}

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { success: false, error: 'Invalid or expired token' },
        { status: 401 }
      );
    }

    const users = await getAllUsers(payload.userId, payload.accountType);

    return NextResponse.json({ success: true, users });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
