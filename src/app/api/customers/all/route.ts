import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/services/auth.register.service';
import { getAllActiveCustomers } from '@/lib/services/customer.service';

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get('authorization');

    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(authHeader.split(' ')[1]);

    if (!payload) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const customers = await getAllActiveCustomers();

    if (customers.length === 0) {
      return NextResponse.json(
        { message: 'No customers found' },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { success: true, data: customers },
      { status: 200 }
    );
  } catch (error: unknown) {
    if (error instanceof Error) {
      return NextResponse.json(
        { success: false, message: 'Failed to fetch customers' },
        { status: 500 }
      );
    }
  }
}
