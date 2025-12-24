import { NextResponse } from 'next/server';
import { getAllActiveWorkers } from '@/lib/services/worker.service';
import { verifyToken } from '@/lib/services/auth.register.service';

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(authHeader.split(' ')[1]);
    if (!payload) {
      return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
    }

    const workers = await getAllActiveWorkers();

    if (workers.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No workers found' },
        { status: 404 }
      );
    }
    return NextResponse.json({ success: true, data: workers });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, message: 'Failed to get workers' },
        { status: 500 }
      );
    }
  }
}
