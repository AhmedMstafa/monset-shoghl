import { NextResponse } from 'next/server';
import { AdService } from '@/lib/services/ad.service';
import { verifyToken } from '@/lib/services/auth.register.service';
import { createAttachmentSchema } from '@/lib/validators/ad.validator';

export async function POST(req: Request, context: { params: { id: string } }) {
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
    const parsedData = createAttachmentSchema.parse(body);
    const attachment = await AdService.addAttachment(
      adId,
      workerId,
      parsedData,
    );
    return NextResponse.json({ success: true, attachment }, { status: 201 });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 },
      );
    }
  }
}

export async function GET(req: Request, context: { params: { id: string } }) {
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
    const attachments = await AdService.getAttachments(adId);
    return NextResponse.json({ success: true, attachments }, { status: 200 });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 },
      );
    }
  }
}
