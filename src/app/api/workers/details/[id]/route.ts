import { NextResponse } from 'next/server';
import { updateWorkerProfileDetail } from '@/lib/services/worker-details.service';
import { updateWorkerProfileDetailSchema } from '@/lib/validators/worker-details-validator';
import { verifyToken } from '@/lib/services/auth.register.service';

export async function PUT(req: Request, context: { params: { id: string } }) {
  try {
    const { id } = await context.params;
    const workerId = Number(id);
    if (isNaN(workerId)) {
      return NextResponse.json(
        { success: false, error: 'Invalid worker ID' },
        { status: 400 },
      );
    }

    const authHeader = req.headers.get('authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const payload = verifyToken(token);
      if (!payload) {
        return NextResponse.json(
          { success: false, error: 'Invalid or expired token' },
          { status: 401 },
        );
      }
    }

    const data = updateWorkerProfileDetailSchema.parse(await req.json());
    const workerDetails = await updateWorkerProfileDetail(workerId, data);
    if (!workerDetails) {
      return NextResponse.json(
        { success: false, error: 'No profiles found' },
        { status: 200 },
      );
    }

    return NextResponse.json({
      success: true,
      workerDetails,
    });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 },
    );
  }
}
