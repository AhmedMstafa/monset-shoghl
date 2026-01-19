// app/api/worker-external-profile/route.ts
import { NextResponse } from 'next/server';
import {
  createWorkerProfileDetailSchema,
  updateWorkerProfileDetailSchema,
} from '@/lib/validators/worker-details-validator';
import {
  createWorkerProfileDetail,
  getWorkerProfileDetails,
  updateWorkerProfileDetail,
} from '@/lib/services/worker-details.service';
import { verifyToken } from '@/lib/services/auth.register.service';

export async function POST(req: Request) {
  try {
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

    const workerId = Number(payload.userId);
    console.log('Worker ID from token payload:', workerId);

    const data = createWorkerProfileDetailSchema.parse(await req.json());
    const profile = await createWorkerProfileDetail(workerId, data);
    return NextResponse.json(profile, { status: 201 });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Authorization header malformed' },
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

    const workerId = Number(payload.userId);

    const profiles = await getWorkerProfileDetails(workerId);
    return NextResponse.json(profiles);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
