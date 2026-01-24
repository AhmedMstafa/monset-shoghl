import { NextResponse } from 'next/server';
import { AdService } from '@/lib/services/ad.service';
import { verifyToken } from '@/lib/services/auth.register.service';
import { updateAttachmentSchema } from '@/lib/validators/ad.validator';

export async function PUT(
  req: Request,
  context: { params: { id: string; attachmentId: string } },
) {
  try {
    const { id, attachmentId } = await context.params;
    const adId = Number(id);
    const attachId = Number(attachmentId);
    if (isNaN(adId) || isNaN(attachId)) {
      return NextResponse.json(
        { success: false, error: 'Invalid ad ID or attachment ID' },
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
    const parsedData = updateAttachmentSchema.parse(body);
    const result = await AdService.updateAttachment(
      attachId,
      workerId,
      parsedData,
    );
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
  context: { params: { id: string; attachmentId: string } },
) {
  try {
    const { attachmentId } = await context.params;
    const attachId = Number(attachmentId);
    if ( isNaN(attachId)) {
      return NextResponse.json(
        { success: false, error: 'Invalid ad ID or attachment ID' },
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
    const result = await AdService.softDeleteAttachment(attachId, workerId);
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
