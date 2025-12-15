import { NextResponse } from 'next/server';
import { getAllActiveWorkers } from '@/lib/services/worker.service';

export async function GET() {
  try {
    const workers = await getAllActiveWorkers();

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
