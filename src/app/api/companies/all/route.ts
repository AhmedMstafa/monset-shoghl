import { NextResponse } from 'next/server';
import { getAllActiveCompanies } from '@/lib/services/company.service';
import { verifyToken } from '@/lib/services/auth.register.service';

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(authHeader.split(' ')[1]);
    if (!payload) {
      return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
    }
    const companies = await getAllActiveCompanies();

    console.log('Companies:', companies);
    if (companies.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No companies found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { success: true, message: companies },
      { status: 201 }
    );
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json({ success: false, message: error.message });
    }
  }
}
