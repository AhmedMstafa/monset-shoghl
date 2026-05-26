// app/api/worker-external-profile/route.ts
import { NextResponse } from 'next/server';
import {
  createWorkerExternalDetailsSchema,
  updateWorkerExternalDetailsSchema,
} from '@/lib/validations/external-profile.validator';
import {
  createWorkerExternalProfile,
  getWorkerExternalProfiles,
  updateWorkerExternalProfile,
} from '@/lib/services/external-profile.service';
import { verifyToken } from '@/lib/services/auth.register.service';

export async function GET(req: Request) {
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
    const profiles = await getWorkerExternalProfiles(workerId);
    return NextResponse.json({ success: true, profiles }, { status: 200 });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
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

    const data = createWorkerExternalDetailsSchema.parse(await req.json());
    const profile = await createWorkerExternalProfile(workerId, data);
    return NextResponse.json({ success: true, profile }, { status: 201 });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function PUT(req: Request) {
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
    const data = updateWorkerExternalDetailsSchema.parse(await req.json());

    const profile = await updateWorkerExternalProfile(workerId, data);
    return NextResponse.json({ success: true, profile }, { status: 200 });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Internal server error';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
