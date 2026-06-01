import { runSeed } from '@/scripts/reset-cron';
import { NextRequest, NextResponse } from 'next/server';

const CRON_SECRET = process.env.CRON_SECRET;

export async function GET(req: NextRequest) {
  const isCron = req.headers.get('x-vercel-cron') === '1';

  const authHeader = req.headers.get('authorization');

  if (!isCron && authHeader !== `Bearer ${CRON_SECRET}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await runSeed();
    return NextResponse.json({ ok: true, message: 'Seed completed' });
  } catch (err) {
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}
