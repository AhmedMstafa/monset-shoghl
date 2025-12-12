import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/services/auth.register.service';
import { updateUser } from '@/lib/services/user.service';
import { updateUserSchema } from '@/lib/validators/user.validator';

export async function PUT(req: Request) {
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

    const userIdFromToken = payload.userId;
    const isAdmin = payload.accountType === 'ADMIN';

    const body = await req.json();
    const data = updateUserSchema.parse(body);

    let targetUserId = userIdFromToken;

    if (isAdmin && body.id) {
      targetUserId = body.id;
    }

    if (!isAdmin && body.id && body.id !== userIdFromToken) {
      return NextResponse.json(
        { success: false, error: 'You can only update your own account' },
        { status: 403 }
      );
    }

    const updatedUser = await updateUser(targetUserId, data, isAdmin);

    return NextResponse.json({
      success: true,
      message: 'User updated successfully',
      user: updatedUser,
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, error: error.message || 'Unknown error' },
        { status: 400 }
      );
    }
  }
}
