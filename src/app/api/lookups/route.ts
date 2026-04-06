import { NextResponse } from 'next/server';
import { getAllLookups } from '@/lib/services/lookup.service';

export async function GET() {
  try {
    const lookups = await getAllLookups();

    return NextResponse.json(
      {
        success: true,
        data: lookups,
      },
      { status: 200 },
    );
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : 'Internal server error';

    return NextResponse.json(
      { success: false, error: message },
      { status: 500 },
    );
  }
}
