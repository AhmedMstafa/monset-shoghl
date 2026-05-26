import { NextResponse } from 'next/server';
import { updateWorkerExternalDetailsSchema } from '@/lib/validations/external-profile.validator';
import { updateWorkerExternalProfile } from '@/lib/services/external-profile.service';
import { verifyToken } from '@/lib/services/auth.register.service';
export async function PUT(req: Request, context: { params: { id: string } }) {
  try {
    const { id } = await context.params;
    const externalProfileId = Number(id);
    const authHeader = req.headers.get('authorization');

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Authorization header missing or malformed' },
        { status: 401 },
      );
    }
    const token = authHeader.split(' ')[1];

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json(
        { error: 'Invalid or expired token' },
        { status: 401 },
      );
    }
    const data = updateWorkerExternalDetailsSchema.parse(await req.json());
    const profile = await updateWorkerExternalProfile(externalProfileId, data);
    return NextResponse.json(profile, { status: 201 });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
