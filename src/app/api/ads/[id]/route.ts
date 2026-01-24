export { NextResponse } from 'next/server';
import { AdService } from '@/lib/services/ad.service';
import { verifyToken } from '@/lib/services/auth.register.service';
import { updateAdSchema } from '@/lib/validators/ad.validator';
import { NextResponse } from 'next/dist/server/web/spec-extension/response';

export async function PUT(req: Request, context: { params: { id: string } }) {
  try {
    const { id } = await context.params;
    const adId = Number(id);
    if (isNaN(adId)) {
      return NextResponse.json(
        { success: false, error: 'Invalid ad ID' },
        { status: 400 },
      );
    }

    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { message: 'Invalid or expired token' },
        { status: 401 },
      );
    }
    const workerId = payload.userId;
    const body = await req.json();
    const parsedData = updateAdSchema.parse(body);
    const result = await AdService.update(adId, workerId, parsedData);

    return NextResponse.json({ success: true, result }, { status: 200 });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 },
      );
    }
  }
}

export async function DELETE(
  req: Request,
  context: { params: { id: string } },
) {
  try {
    const { id } = await context.params;
    const adId = Number(id);
    if (isNaN(adId)) {
      return NextResponse.json(
        { success: false, error: 'Invalid ad ID' },
        { status: 400 },
      );
    }

    const authHeader = req.headers.get('Authorization');
    if (!authHeader) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];
    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { message: 'Invalid or expired token' },
        { status: 401 },
      );
    }
    const workerId = payload.userId;
    const result = await AdService.softDelete(adId, workerId);

    return NextResponse.json({ success: true, result }, { status: 200 });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 },
      );
    }
  }
}
