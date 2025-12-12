import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/services/auth.register.service';
import { deleteUserById } from '@/lib/services/user.service';

export async function DELETE(req: Request) {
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

    const body = await req.json();
    const userIdToDelete = body.id;

    if (!userIdToDelete) {
      return NextResponse.json(
        { success: false, error: 'User ID is required' },
        { status: 400 }
      );
    }

    const isAdmin = payload.accountType === 'ADMIN';
    if (!isAdmin && payload.userId !== userIdToDelete) {
      return NextResponse.json(
        { success: false, error: 'You can only delete your own account' },
        { status: 403 }
      );
    }

    const deletedUser = await deleteUserById(userIdToDelete);

    return NextResponse.json({
      success: true,
      message: 'User deleted successfully',
      user: deletedUser,
    });
  } catch (error: unknown) {
    console.error(error);
    const msg = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ success: false, error: msg }, { status: 400 });
  }
}
