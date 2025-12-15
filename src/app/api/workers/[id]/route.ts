import { NextResponse } from 'next/server';
import {
  createWorker,
  findWorkerById,
  softDeleteWorker,
} from '@/lib/services/worker.service';
import { updateWorker } from '@/lib/services/worker.service';
import { verifyToken } from '@/lib/services/auth.register.service';
import {
  createWorkerSchema,
  updateWorkerSchema,
} from '@/lib/validators/worker.validator';

export async function POST(req: Request, context: { params: { id: string } }) {
  try {
    const { id } = await context.params;
    const userId = Number(id);
    if (isNaN(userId)) {
      return NextResponse.json(
        { success: false, message: 'Invalid user id' },
        { status: 400 }
      );
    }

    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);

    if (!payload) {
      return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
    }

    const body = createWorkerSchema.parse(await req.json());

    const worker = await createWorker(userId, {
      ...body,
      user: {
        connect: { id: payload.userId },
      },
    });

    return NextResponse.json({ success: true, data: worker }, { status: 201 });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 500 }
      );
    }
  }
}

export async function GET(req: Request, context: { params: { id: string } }) {
  try {
    const { id } = await context.params;
    const userId = Number(id);
    if (isNaN(userId)) {
      return NextResponse.json(
        { success: false, message: 'Invalid worker id' },
        { status: 400 }
      );
    }

    const worker = await findWorkerById(userId);

    if (!worker) {
      return NextResponse.json(
        { success: false, message: 'Worker not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: worker });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      );
    }
  }
}

export async function PUT(req: Request, context: { params: { id: string } }) {
  try {
    const { id } = await context.params;
    const userId = Number(id);

    if (isNaN(userId)) {
      return NextResponse.json(
        { success: false, message: 'Invalid user id' },
        { status: 401 }
      );
    }

    const authHeader = req.headers.get('authorization');

    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);
    if (!payload || payload.userId !== userId) {
      return NextResponse.json(
        { success: false, message: 'Forbidden' },
        { status: 403 }
      );
    }

    const body = updateWorkerSchema.parse(await req.json());
    const updated = await updateWorker(userId, body);

    return NextResponse.json({ success: true, data: updated });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 500 }
      );
    }
  }
}

export async function DELETE(
  req: Request,
  context: { params: { id: string } }
) {
  try {
    const { id } = await context.params;
    const userId = Number(id);

    if (isNaN(userId)) {
      return NextResponse.json(
        { success: false, message: 'Invalid user id' },
        { status: 401 }
      );
    }

    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json(
        { success: false, message: 'Unauthorized' },
        { status: 401 }
      );
    }

    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);

    if (!payload || payload.userId !== userId) {
      return NextResponse.json(
        { success: false, message: 'Forbidden' },
        { status: 403 }
      );
    }

    await softDeleteWorker(userId);

    return NextResponse.json({
      success: true,
      message: 'Worker account deactivated',
    });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, message: error.message },
        { status: 500 }
      );
    }
  }
}
