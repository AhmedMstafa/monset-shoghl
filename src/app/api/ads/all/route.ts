import { NextResponse } from 'next/server';
import { AdService } from '@/lib/services/ad.service';
import { verifyToken } from '@/lib/services/auth.register.service';

export async function GET(req: Request) {
  try {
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
    const ads = await AdService.getAllAds();
    return NextResponse.json({ success: true, ads }, { status: 200 });
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 },
      );
    }
  }
}
